// Release adapter while production includes changes newer than the Git source.
// Read only the public pages from the existing service. Once the merged Astro
// site serves its own search metadata these transforms automatically stand down.
import { seo, site } from "../src/data/site.ts";
import { introductions, headings, localQuestions, website } from "../src/data/search.ts";
import { retiredDriverLink } from "../src/lib/retired-driver-links.ts";

const pages = new Map(Object.entries(seo).map(([key, page]) => [
  page.path === "/" ? "/" : page.path + "/", { key, ...page },
]));
const html = { html: true };
const replacements = {
  home: [[".home-hero .headline > p", introductions.home]],
  drivers: [["#driver-pay h2", headings.driver], ["#driver-pay p.summary", introductions.driver]],
  takeaways: [[".detail.butter h2", headings.takeaway], [".detail.butter p.summary", introductions.takeaway]],
  perth: [[".scene-hero .pitch .lead > p", introductions.perth]],
  howItWorks: [[".scene-hero .pitch .lead > p", introductions.how]],
};
for (const key of ["locations", "dundee", "fife"]) {
  replacements[key] = [[".explain-grid > div:nth-child(3) > p", introductions.locations]];
}

// Carry over the current Astro scoped CSS attribute without assuming its hash.
function addQuestions(list) {
  const scope = [...list.attributes].find(([name]) => /^data-astro-cid-[a-z0-9]+$/.test(name))?.[0];
  const attr = scope ? " " + scope : "";
  for (const { question, answer, link, label } of localQuestions) {
    list.append(`<details${attr}><summary${attr}>${question}<span aria-hidden="true"${attr}>+</span></summary><p${attr}>${answer}</p><a class="text-link" href="${link}"${attr}>${label}</a></details>`, html);
  }
}

function updatePage(response, page, canonical) {
  const rewriter = new HTMLRewriter();
  let native = false;
  rewriter.on('meta[name="edd-search"]', { element() { native = true; } });
  function change(selector, edit) {
    rewriter.on(selector, { element(element) { if (!native) edit(element); } });
  }
  change("head > title", element => element.setInnerContent(page.title));
  change('link[rel="canonical"]', element => element.setAttribute("href", canonical));
  for (const [selector, value] of [
    ['meta[property="og:url"]', canonical],
    ['meta[property="og:title"],meta[name="twitter:title"]', page.title],
    ['meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]', page.description],
  ]) {
    for (const part of selector.split(",")) change(part, el => el.setAttribute("content", value));
  }
  if (page.key === "home") {
    rewriter.on("head", { element(el) {
      el.onEndTag(end => {
        if (!native) end.before(`<script type="application/ld+json">${JSON.stringify(website)}</script>`, html);
      });
    }});
  }
  for (const [selector, content] of replacements[page.key] ?? []) {
    change(selector, element => element.setInnerContent(content, html));
  }
  if (page.key === "faqs") change("#answers .answer-list", addQuestions);
  return rewriter.transform(response);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const retired = retiredDriverLink(url, request.method);
    if (retired) return retired;
    const page = pages.get(url.pathname);
    const sitemap = url.pathname === "/sitemap.xml";
    if (url.hostname !== "eddhub.co.uk" || (!sitemap && !page) || !["GET", "HEAD"].includes(request.method)) {
      return env.SITE.fetch(request);
    }
    const headers = new Headers(request.headers);
    for (const name of ["if-none-match", "if-modified-since", "range", "if-range"]) headers.delete(name);
    const upstream = await env.SITE.fetch(new Request(request, { headers }));
    if (upstream.status !== 200 || !(upstream.headers.get("content-type") || "").includes(sitemap ? "xml" : "text/html")) {
      return upstream;
    }
    const result = new Response(upstream.body, upstream);
    for (const name of ["content-length", "etag", "last-modified", "accept-ranges", "content-md5"]) result.headers.delete(name);
    if (request.method === "HEAD") return new Response(null, { headers: result.headers });
    if (sitemap) {
      // Edition 3 folds these older paths into consolidated documents.
      // Keep aliases working without presenting them as independent URLs.
      const xml = (await result.text())
        .replace(/^ *<url><loc>https:\/\/eddhub\.co\.uk\/legal\/(?:cookie-notice|acceptable-use|complaints-disputes|data-rights-deletion|driver-declaration|takeaway-declaration|order-slips|driver-safety)\/?<\/loc><\/url>\r?\n?/gm, "")
        .replace(/(<loc>https:\/\/eddhub\.co\.uk\/[a-z0-9/-]*[a-z0-9-])<\/loc>/g, "$1/</loc>");
      result.headers.delete("content-encoding");
      return new Response(xml, { headers: result.headers });
    }
    return updatePage(result, page, site.domain + url.pathname);
  },
};
