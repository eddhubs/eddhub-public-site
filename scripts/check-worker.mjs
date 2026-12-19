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
const enquiryRows = [];
const store = "https://enquiry-storage.example.test";
const mf = new Miniflare({
  modulesRoot: root,
  modules: modules.map((f) => ({ type: "ESModule", path: resolve(root, f) })),
  compatibilityDate: build.compatibility_date,
  compatibilityFlags: build.compatibility_flags,
  bindings: { EDD_REVIEW_TOKEN: token, SUPABASE_URL: store, SUPABASE_SERVICE_ROLE_KEY: "fixture-only" },
  d1Databases: ["EDD_CHAT_DB"],
  ratelimits: { EDD_RATE: { simple: build.ratelimits[0].simple } },
  outboundService: async (request) => {
    assert.equal(request.url, store + "/rest/v1/website_enquiries");
    assert.equal(request.method, "POST");
    enquiryRows.push(await request.json());
    return new Response(null, { status: 201 });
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
  for (const [old, current] of [
    ["/perth-driver-launch-bonus/", "/driver-launch-bonus/"],
    ["/perth-driver-launch-bonus", "/driver-launch-bonus/"],
    ["/perth-driver-launch-bonus/terms/", "/driver-launch-bonus/terms/"],
    ["/perth-driver-launch-bonus/terms", "/driver-launch-bonus/terms/"],
    ["/media/campaigns/perth-driver-launch-bonus.jpg", "/media/campaigns/driver-launch-bonus.jpg"],
  ]) {
    const response = await mf.dispatchFetch(origin + old + "?source=flyer", { redirect: "manual" });
    assert.equal(response.status, 301, old);
    assert.equal(new URL(response.headers.get("location"), origin).href, origin + current + "?source=flyer");
  }
  console.log("Old flyer, terms and artwork links point to the all-city offer.");
  const fixture = {
    name: "Website Example", email: "demo@example.test", message: "Fictional enquiry", website: "",
    startedAt: String(Date.now() - 5000),
  };
  for (const enquiryType of ["general", "driver", "takeaway", "partnership"]) {
    const res = await send("/api/website-enquiry", { ...fixture, enquiryType });
    assert.equal(res.status, 201);
    assert.equal((await res.json()).ok, true);
    const row = enquiryRows.at(-1);
    assert.equal(row.enquiry_type, enquiryType);
    assert.equal(row.email, fixture.email);
    assert.equal(row.message, fixture.message);
    assert.ok(!("userAgent" in row.metadata || "referrer" in row.metadata));
  }
  const invalid = await send("/api/website-enquiry", { ...fixture, enquiryType: "general", message: " " });
  assert.equal(invalid.status, 400);
  assert.equal(enquiryRows.length, 4);
  console.log("All four enquiry types passed through the Worker to a local stand-in for storage.");
  const townSignup = {
    campaign: "keep-more-make-more", city: "  St.   Andrews ", email: "Demo@Example.test",
    website: "", startedAt: fixture.startedAt, enquiryType: "driver",
  };
  for (const enquiryType of ["driver", "takeaway"]) {
    const extras = enquiryType === "driver" ? {} : { name: "Ignore", message: "Ignore", phone: "Ignore", source: "Ignore" };
    const res = await send("/api/website-enquiry", { ...townSignup, enquiryType, ...extras });
    assert.equal(res.status, 201);
    assert.equal((await res.json()).ok, true);
    const row = enquiryRows.at(-1);
    assert.equal(row.name, null);
    assert.equal(row.phone, null);
    assert.equal(row.city, "St. Andrews");
    assert.equal(row.email, "demo@example.test");
    assert.equal(row.enquiry_type, enquiryType);
    assert.equal(row.source, "eddhub-public-site-area-interest");
    assert.ok(row.subject.startsWith("Keep more. Make more.") && row.subject.includes("St. Andrews"));
    assert.match(row.message, /email me about EDD Hub launching/);
    assert.deepEqual(row.metadata, {
      campaign: townSignup.campaign, areaKey: "st andrews", submittedPath: "/locations/", request: "local-launch-updates",
    });
  }
  for (const extra of [
    { city: "" }, { city: "Perth" }, { city: "person@example.test" }, { enquiryType: "partnership" },
    { email: "missing" }, { website: "bot" }, { campaign: "other" }, { startedAt: String(Date.now()) },
  ]) {
    const res = await send("/api/website-enquiry", { ...townSignup, ...extra });
    assert.equal(res.status, 400);
  }
  assert.equal(enquiryRows.length, 6);
  console.log("Both local interest roles, record fields, labels, pilot routing and invalid signups verified.");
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
