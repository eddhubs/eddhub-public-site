// Match both generations of printed links before Astro normalises the URL.
// Check only the path. A query on an ordinary page must not disable that page.
const page = /^\/(?:perth-)?driver-launch-bonus(?:\.html?\/?$|\/|$)/i;
const artwork = /^\/media\/campaigns\/(?:perth-)?driver-launch-bonus\.jpg\/?$/i;

export function retiredDriverLink(url: URL, method: string): Response | undefined {
  const path = url.pathname.replace(/\/{2,}/g, "/");
  if (!page.test(path) && !artwork.test(path)) return;
  return new Response(method === "HEAD" ? null : "Gone", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
