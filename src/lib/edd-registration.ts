import { isPerth, townName } from "./area-interest.ts";
import type { Reply } from "./edd.ts";

const here = "/locations/";

// Match the registration flow before the example classifier: a new town should
// not behave like a new product or a green light to start accepting jobs.
export function registrationAnswer(question: string): Reply | undefined {
  const q = question.replace(/\s+/g, " ").trim().replace(/[?!.]+$/, "")
    .replace(/^(?:hi|hey|hello|hiya)(?: edd(?: hub)?)?[, ]+/i, "")
    .replace(/\s+(?:right now|now|yet|please|today|already|at the moment)$/i, "");
  const apply = /\b(?:register(?:ing)?|registration|sign(?:ing)?[ -]?up|join(?:ing)?|apply(?:ing)?|become (?:a |an )?(?:driver|courier)|start driving|drive (?:for|with) edd)\b/i;
  const availability = /\b(?:drive|deliver|work|be a driver|find (?:jobs|runs)|are there (?:any )?(?:jobs|runs|drivers)|do you have (?:jobs|runs|drivers)|drivers available|take (?:jobs|runs)|do you operate|edd (?:hub )?available)\b/i.test(q);
  if ((!apply.test(q) && !availability) || /\b(?:car|vehicle|wedding|marriage|vote|school|voting|scheme|passport|tax|medical|doctor|domain|company|council|amazon|just eat|deliveroo|uber|charity|sim|event|ticket|birth|university|exam|insurance|cost|fees?|vat|licence|license|documents?|age|ageing|years? old|password|bank|refund|withdraw|eligibility)\b/i.test(q)) return;
  const role = /\b(?:takeaway|shop|business|restaurant|kitchen)\b/i.test(q) ? "takeaway"
    : /\b(?:driver|courier|drive|driving|rider)\b/i.test(q) ? "driver" : "";
  const suffix = q.replace(/\s+(?:as (?:an? )?(?:driver|courier|takeaway|restaurant|rider)|(?:for|with|on) edd(?: hub)?)$/i, "");
  const location = q.match(/\b(?:in|from|near)\s+([\p{L}][\p{L}\p{M} ’'-]{1,69}?)[.?!, ]+(?:(?:and|so) )?(?:can|could|how|where|do|am|is|are|want|would|i want|i would)\b/iu)
    ?? suffix.match(/\b(?:in|near|from|around|within|based in|living in)\s+([\p{L}][\p{L}\p{M} .’',&-]{1,69})$/iu)
    ?? suffix.match(/\b(?:register (?:my |our )?(?:interest )?for|sign up for|register my town of)\s+([\p{L}][\p{L}\p{M} .’'-]{1,69})$/iu);
  if (!location) return;
  const raw = townName(location[1]);
  if (!raw || raw.split(" ").length > 6 || /\b(?:and i|but|can i|should|online|contact|someone|email|phone|home|work|my|your|their|the app|driver|drivers|takeaway|edd|anywhere|advance|now|when|what|here|there|interested|to|other|towns|cities|delivery|jobs|pilot|it|you|want|with|sign|register|free|waitlist)\b/i.test(raw)) return;
  if (isPerth(raw)) {
    return { kind: "answered", topic: "Areas", text: "Yes. Perth is our pilot area. Apply as a driver or register your takeaway. Both need approval before taking or sending runs. Availability depends on local demand.", link: "/locations/perth/", label: "Join the Perth pilot" };
  }
  const town = raw.toLocaleLowerCase("en-GB").replace(/(^|[ ’'-])(\p{L})/gu, m => m.toUpperCase())
    .replace(/\bUk\b/g, "UK").replace(/\b(And|Of|Upon|On|The)\b/g, m => m.toLowerCase());
  const params = new URLSearchParams({ town });
  if (role) params.set("as", role);
  const action = role ? "Check the town and enter your email" : "Choose driver or takeaway and enter your email";
  return {
    kind: "answered", topic: "Areas",
    text: (apply.test(q) ? "Yes, you can register your interest in " + town + " for free. Perth is our pilot area. "
      : "Perth is our pilot area. You can register your interest in " + town + " for free. ") +
      "There’s no confirmed launch date for " + town + " yet. " + action + " to get local launch news. Joining the list doesn’t activate an account.",
    link: here + "?" + params + "#register-interest",
    label: "Register interest in " + town,
  };
}
