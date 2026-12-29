import astro from "@astrojs/cloudflare/entrypoints/server";
import { retiredDriverLink } from "./lib/retired-driver-links";

export default {
  fetch(...args: Parameters<typeof astro.fetch>) {
    const [request] = args;
    const url = new URL(request.url);
    // A legacy PDF still appears in search. The terms page links to the
    // current download as well as the register of previous editions.
    if (
      (request.method === "GET" || request.method === "HEAD") &&
      url.pathname === "/legal/02_EDD_Hub_Takeaway_Restaurant_Terms_and_Conditions.pdf"
    ) {
      return Response.redirect("https://eddhub.co.uk/legal/takeaway-terms/", 301);
    }
    return retiredDriverLink(url, request.method) ?? astro.fetch(...args);
  },
};
