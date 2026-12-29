// Run after npm run build. Optionally supply a directory of unmodified
// public HTML captures to check a separate, newer production build as well.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { build } from "esbuild";
import { Miniflare } from "miniflare";
import { seo, site } from "../src/data/site.ts";
import { introductions, headings, localQuestions } from "../src/data/search.ts";

const config = JSON.parse(readFileSync("edge/wrangler.json", "utf8"));
const bundle = await build({
  entryPoints: ["edge/search.mjs"], bundle: true, format: "esm", write: false,
});
const sitemap = readFileSync("dist/client/sitemap.xml", "utf8");
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]);
assert.equal(new Set(urls).size, urls.length);
assert.ok(!urls.some(url => url.endsWith("/legal/cookie-notice/")));
assert.ok(urls.includes(site.domain + "/legal/privacy-notice/"));
const read = path => readFileSync("dist/client" + path + "index.html", "utf8");
for (const url of urls) {
  assert.ok(url.startsWith(site.domain + "/") && url.endsWith("/"), url);
  assert.ok(read(new URL(url).pathname).includes('rel="canonical" href="' + url + '"'), url);
}
const expected = {
  home: [introductions.home], drivers: [headings.driver, introductions.driver],
  takeaways: [headings.takeaway, introductions.takeaway], perth: [introductions.perth],
  howItWorks: [introductions.how], faqs: localQuestions.map(q => q.question),
  locations: [introductions.locations], dundee: [introductions.locations], fife: [introductions.locations],
};
const captures = process.argv[2];
let native = true;
function original(path) {
  if (native) return path === "/sitemap.xml" ? sitemap : read(path);
  const filename = path === "/" ? "home" : path.slice(1).replaceAll("/", "_");
  const file = captures + "/" + filename + ".body";
  assert.ok(existsSync(file), file);
  return readFileSync(file, "utf8");
}
const mf = new Miniflare({
  script: bundle.outputFiles[0].text, modules: true,
  compatibilityDate: config.compatibility_date, cf: false,
  serviceBindings: { SITE: async request => {
    const path = new URL(request.url).pathname;
    if (request.method === "POST" || path === "/unknown/") return new Response("passthrough", {status: 404});
    return new Response(request.method === "HEAD" ? null : original(path), {
      headers: { "Content-Type": path === "/sitemap.xml" ? "application/xml" : "text/html", etag: '"old"' },
    });
  }},
});
try {
  const slugs = ["driver-launch-bonus", "perth-driver-launch-bonus"];
  for (const slug of slugs) {
    for (const host of ["eddhub.co.uk", "www.eddhub.co.uk"]) {
      for (const suffix of ["", "/", "/terms/", ".html", "/index.html"]) {
        const url = "https://" + host + "/" + slug + suffix + "?ref=qr&next=https://example.net";
        const r = await mf.dispatchFetch(url, { redirect: "manual" });
        assert.equal(r.status, 301);
        assert.equal(r.headers.get("location"), site.domain + "/for-drivers/");
      }
    }
    assert.equal((await mf.dispatchFetch(site.domain + "/" + slug, {method:"POST"})).status, 410);
  }
  for (const pathname of ["/unknown/", "/for-drivers/"]) {
    const res = await mf.dispatchFetch(site.domain + pathname, {method: "POST"});
    assert.equal(await res.text(), "passthrough");
  }
  for (native of (captures ? [true, false] : [true])) {
    const titles = new Set();
    for (const [key, page] of Object.entries(seo)) {
      const path = page.path === "/" ? "/" : page.path + "/";
      const canonical = site.domain + path;
      assert.ok(urls.includes(canonical), canonical);
      assert.ok(config.routes.some(({pattern}) => pattern.endsWith("*") ?
        canonical.slice(8).startsWith(pattern.slice(0,-1)) : canonical.slice(8) === pattern), path);
      const response = await mf.dispatchFetch(canonical);
      const output = await response.text();
      assert.equal(response.status, 200, output.slice(0,350));
      assert.equal(response.headers.get("etag"), null);
      assert.ok(!titles.has(page.title));
      titles.add(page.title);
      for (const fragment of ['<title>'+page.title+'</title>', 'name="description" content="'+page.description+'"',
        'rel="canonical" href="'+canonical+'"', 'property="og:url" content="'+canonical+'"',
        'property="og:title" content="'+page.title+'"', 'name="twitter:title" content="'+page.title+'"',
        ...expected[key] ?? []]) assert.equal(output.split(fragment).length, 2, path + " " + fragment);
      if (key === "home") assert.equal(output.split('"@type":"WebSite"').length, 2);
      assert.equal(output.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0], original(path).match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0], path);
      assert.doesNotMatch(output, /driver-launch-bonus|£50\b|10 eligible runs/i);
    }
    const xml = await (await mf.dispatchFetch(site.domain + "/sitemap.xml")).text();
    assert.equal(xml.trim(), sitemap.trim());
    console.log("Verified", titles.size, "pages and", urls.length, "sitemap links against", native ? "Astro" : "live captures");
  }
} finally {
  await mf.dispose();
}
