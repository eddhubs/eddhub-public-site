import { answer, reviewQuestion } from "./edd.ts";

export interface Statement {
  bind(...values: (string | number)[]): Statement;
  run(): Promise<unknown>;
  all(): Promise<{ results: unknown[] }>;
}
export interface ChatBindings {
  EDD_CHAT_DB?: { prepare(query: string): Statement };
  EDD_REVIEW_TOKEN?: string;
  EDD_RATE?: { limit(config: { key: string }): Promise<{ success: boolean }> };
}
function json(payload: unknown, status = 200) {
  return Response.json(payload, {
    status,
    headers: {
      "Cache-Control": "no-store, private",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}
async function authorized(request: Request, token?: string) {
  const auth = request.headers.get("Authorization");
  if (!token || token.length < 32 || !auth || auth.length > 512) return false;
  const hash = async (s: string) =>
    new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  const [actual, required] = await Promise.all([hash(auth), hash("Bearer " + token)]);
  let mismatch = 0;
  for (let i = 0; i < actual.length; i++) mismatch |= actual[i] ^ required[i];
  return mismatch === 0;
}
async function readInput(request: Request) {
  const max = 2048;
  if (!request.body || Number(request.headers.get("content-length")) > max) return null;
  const reader = request.body.getReader();
  const buffer = new Uint8Array(max);
  let pos = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if (pos + value.length > max) {
      await reader.cancel();
      return null;
    }
    buffer.set(value, pos);
    pos += value.length;
  }
  try {
    return JSON.parse(new TextDecoder().decode(buffer.subarray(0, pos)));
  } catch {
    return null;
  }
}
export async function chatService(request: Request, bindings: ChatBindings, review = false) {
  if (request.method !== "POST") return json({}, 405);
  if (
    request.headers.get("origin") !== new URL(request.url).origin ||
    request.headers.get("content-type")?.split(";")[0] !== "application/json"
  )
    return json({}, 403);
  const { EDD_CHAT_DB: db, EDD_RATE: limiter, EDD_REVIEW_TOKEN: token } = bindings;
  const enabled = Boolean(db && limiter && token && token.length >= 32);
  if (limiter) {
    try {
      const { success } = await limiter.limit({
        key: (review ? "review:" : "chat:") + (request.headers.get("CF-Connecting-IP") || "local"),
      });
      if (!success) return json({}, 429);
    } catch {
      return json({}, 503);
    }
  }
  if (review && (!enabled || !(await authorized(request, token)))) return json({}, 401);
  const data = await readInput(request);
  if (!data || typeof data !== "object" || Array.isArray(data)) return json({}, 400);
  const now = Date.now(),
    cutoff = now - 30 * 86400000;
  if (review) {
    if (!db) return json({}, 503);
    const before = data.before ?? Number.MAX_SAFE_INTEGER;
    if (!Number.isSafeInteger(before) || before < 1) return json({}, 400);
    try {
      await db.prepare("DELETE FROM website_chat WHERE created_at < ?").bind(cutoff).run();
      const rows = await db
        .prepare(
          "SELECT id, created_at, thread, question, answer, topic, kind FROM website_chat WHERE created_at >= ? AND id < ? ORDER BY id DESC LIMIT 201",
        )
        .bind(cutoff, before)
        .all();
      return json({ entries: rows.results.slice(0, 200), more: rows.results.length > 200 });
    } catch {
      return json({}, 503);
    }
  }
  const { question, thread } = data;
  if (
    typeof question !== "string" ||
    !question.trim() ||
    question.length > 320 ||
    typeof thread !== "string" ||
    !/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(thread)
  )
    return json({}, 400);
  const reply = answer(question);
  if (enabled && db) {
    try {
      await db.prepare("DELETE FROM website_chat WHERE created_at < ?").bind(cutoff).run();
      await db
        .prepare(
          "INSERT INTO website_chat (created_at,thread,question,answer,topic,kind) VALUES (?,?,?,?,?,?)",
        )
        .bind(now, thread, reviewQuestion(question, reply), reply.text, reply.topic, reply.kind)
        .run();
    } catch {
      return json({ reply, recorded: false });
    }
  }
  return json({ reply, recorded: enabled });
}
