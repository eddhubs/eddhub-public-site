import astro from "@astrojs/cloudflare/entrypoints/server";
import { retiredDriverLink } from "./lib/retired-driver-links";

export default {
  fetch(...args: Parameters<typeof astro.fetch>) {
    const [request] = args;
    return retiredDriverLink(new URL(request.url), request.method) ?? astro.fetch(...args);
  },
};
