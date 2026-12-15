// Hit the actual compiled Worker and a fresh, local-only D1 instance.
import { Miniflare } from "miniflare";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { randomBytes, randomUUID } from "node:crypto";
import assert from "node:assert/strict";

const build = JSON.parse(readFileSync("dist/server/wrangler.json", "utf8"));
assert.equal(build.d1_databases[0]?.binding, "EDD_CHAT_DB");
assert.equal(build.ratelimits[0]?.name, "EDD_RATE");
assert.deepEqual(build.ratelimits[0]?.simple, { limit: 30, period: 60 });
assert.equal(build.keep_vars, true);
const root = resolve("dist/server");
const token = randomBytes(36).toString("hex");
const modules = [
  build.main,
  ...readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".mjs") && f !== build.main),
];
const mf = new Miniflare({
  modulesRoot: root,
  modules: modules.map((f) => ({ type: "ESModule", path: resolve(root, f) })),
  compatibilityDate: build.compatibility_date,
  compatibilityFlags: build.compatibility_flags,
  bindings: { EDD_REVIEW_TOKEN: token },
  d1Databases: ["EDD_CHAT_DB"],
  ratelimits: { EDD_RATE: { simple: build.ratelimits[0].simple } },
  outboundService: () => {
    throw Error("Unexpected external request");
  },
});
const origin = "https://example.test";
const send = (path, data, key = "") =>
  mf.dispatchFetch(origin + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", origin, Authorization: "Bearer " + key },
    body: JSON.stringify(data),
  });
try {
  const db = await mf.getD1Database("EDD_CHAT_DB");
  const sql = readFileSync("migrations/0001_website_chat.sql", "utf8").replace(/^--.*$/gm, "");
  for (const stmt of sql.split(";")) if (stmt.trim()) await db.prepare(stmt.trim()).run();
  const thread = randomUUID();
  for (const [question, kind] of [
    ["How does bidding work?", "answered"],
    ["Carbonara recipe", "off-topic"],
    ["Does EDD supply uniforms?", "enquiry"],
  ]) {
    const res = await send("/api/edd", { thread, question });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.reply.kind, kind);
    assert.equal(data.recorded, true);
  }
  const denied = await send("/api/edd-review", {});
  assert.equal(denied.status, 401);
  const read = await send("/api/edd-review", {}, token);
  assert.equal(read.status, 200);
  const conversations = await read.json();
  assert.equal(conversations.entries.length, 3);
  assert.ok(conversations.entries.every((m) => m.thread === thread));
  console.log(
    "Built Worker passed local D1 writes, company-only replies, unauthorised denial and private conversation review.",
  );
} finally {
  await mf.dispose();
}
