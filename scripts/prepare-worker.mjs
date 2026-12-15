// Astro generates dist/server/wrangler.json on each build. Keep the website's
// bindings there so a later Worker upload cannot quietly drop inbox storage.
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";

const path = "dist/server/wrangler.json";
const config = JSON.parse(readFileSync(path, "utf8"));
assert.equal(config.name, "eddhub-public-site");
assert.equal(config.assets?.binding, "ASSETS");

const bindings = {
  d1_databases: [
    {
      binding: "EDD_CHAT_DB",
      database_name: "eddhub-public-chat",
      database_id: "4cd440b1-96f6-4520-a326-6ae5a60c320f",
      migrations_dir: "../../migrations",
    },
  ],
  ratelimits: [
    { name: "EDD_RATE", namespace_id: "612151", simple: { limit: 30, period: 60 } },
  ],
};
for (const [type, wanted] of Object.entries(bindings)) {
  if (config[type]?.length) assert.deepEqual(config[type], wanted, "Review changed " + type);
  config[type] = wanted;
}
config.keep_vars = true;
writeFileSync(path, JSON.stringify(config, null, 2) + "\n");
console.log("Prepared the public Worker with the chat database and rate limiter.");
