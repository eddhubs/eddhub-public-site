import type { APIRoute } from "astro";

// Preserve links already shared on flyers and in messages.
export const prerender = false;
export const GET: APIRoute = ({ redirect, url }) => redirect("/driver-launch-bonus/terms/" + url.search, 301);
