// Match both generations of printed links before Astro normalises the URL.
// Check only the path. A query on an ordinary page must not disable that page.
const page = /^\/(?:perth-)?driver-launch-bonus(?:\.html?\/?$|\/|$)/i;
const artwork = /^\/media\/campaigns\/(?:perth-)?driver-launch-bonus\.jpg\/?$/i;

export function retiredDriverLink(url: URL, method: string): Response | undefined {
  const path = url.pathname.replace(/\/{2,}/g, "/");
  if (!page.test(path) && !artwork.test(path)) return;
  // Keep old paper and QR links useful without reviving the offer. Never
  // forward a form body, query string or tracking token to the new page.
  if (page.test(path) && (method === "GET" || method === "HEAD")) {
    return new Response(null, {
      status: 301,
      headers: { Location: "https://eddhub.co.uk/for-drivers/", "Cache-Control": "public, max-age=3600" },
    });
  }
  return new Response(method === "HEAD" ? null : "Gone", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
