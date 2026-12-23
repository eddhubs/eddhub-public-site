import { motto } from "../data/motto.ts";

export const campaign = "make-more-keep-more";
export const areaSource = "eddhub-public-site-area-interest";
export const townHint = "Enter a town or city, without a street address, postcode or contact details.";

// Only the public town name goes into a share link. Keep contact details out of URLs.
export function townName(input: unknown): string {
  if (typeof input !== "string" || input.length > 160) return "";
  const value = input.normalize("NFC").replace(/\s+/gu, " ").trim();
  if (value.length > 70 || !/^\p{L}[\p{L}\p{M} ’'().,&\-]*$/u.test(value)) return "";
  if (!/\p{L}.*\p{L}/u.test(value) || /\.(?! |$)|,{2}|[&,-]$/u.test(value)) return "";
  return value;
}

export function isPerth(town: string) {
  return /^perth(?:,? (?:scotland|uk|perthshire|perth (?:and|&) kinross))?$/i.test(town);
}

export function areaKey(town: string) {
  return town.toLocaleLowerCase("en-GB").replace(/[.’']/g, "").replace(/[- ]+/g, " ");
}

export function invitation(town: string) {
  const city = townName(town);
  const url = new URL("/locations/", "https://eddhub.co.uk");
  const local = city && !isPerth(city);
  if (local) url.searchParams.set("town", city);
  return {
    title: motto + " | EDD Hub",
    text: motto + "\nLet’s bring EDD Hub to " + (local ? city : "your town") +
      "!\nDrive locally? Don’t just reject. Have a say! Bid for more.\nRun a takeaway? Keep delivery costs under your control.\nRegister your interest and pass this on to a local driver or takeaway.",
    url: url.href,
  };
}

// Accept only the canonical town/role form URL, never a redirect or arbitrary query.
export function isInterestLink(link: string) {
  if (!link.startsWith("/locations/?town=") || !link.endsWith("#register-interest")) return false;
  const params = new URLSearchParams(link.slice("/locations/?".length, -"#register-interest".length));
  const town = townName(params.get("town"));
  if (!town || isPerth(town)) return false;
  const expected = new URLSearchParams({ town });
  const role = params.get("as");
  if (role === "takeaway" || role === "driver") expected.set("as", role);
  return link === "/locations/?" + expected + "#register-interest";
}
