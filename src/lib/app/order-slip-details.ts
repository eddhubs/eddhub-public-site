export type OrderSlipDetails = {
  streetAddress: string;
  postcode: string;
  customerPhone: string;
  orderReference: string;
  notes: string;
};

export type OrderSlipField = keyof OrderSlipDetails;

export const orderSlipFields: readonly OrderSlipField[] = [
  "streetAddress", "postcode", "customerPhone", "orderReference", "notes"
];

const postcodePattern = /\b(?:GIR\s*0AA|[A-Z]{1,2}\d[A-Z0-9]?\s*\d[A-Z]{2})\b/i;
const deliveryHeading = /^(?:delivery (?:address|to)|deliver to|drop[ -]?off(?: address)?|ship(?:ping address| to)|customer address)\b\s*[:–-]?\s*/i;
const genericAddressHeading = /^address\s*(?:[:–-]\s*|$)/i;
const postcodeHeading = /^post\s*code\s*[:–-]?\s*/i;
const phoneHeading = /^(?:(customer|recipient|delivery)\s+)?(?:phone(?: number)?|tel(?:ephone)?\.?|mobile(?: number)?|contact (?:number|phone))\b\s*[:–-]?\s*/i;
const referenceHeading = /^(?:order\s*(?:(?:ref(?:erence)?|number|no|id)\b\.?|#)|(?:order|ticket)\s*[:#]|ref(?:erence)?\s*:)\s*[:#–-]?\s*/i;
const nonAddressLine = /^(?:customer|recipient|name|order|ticket|phone|tel|mobile|contact|date|time|vat|payment|paid|items?|total|subtotal|notes?|instructions|collection|pickup|restaurant|store|shop|merchant|thank you)\b|(?:[£€$]\s*\d|\d+[.,]\d\d\s*$)/i;
const addressStart = /^(?:\d+[A-Z]?(?:[/-][A-Z0-9]+)*\b|flat\b|unit\b|apartments?\b|apt\b|suite\b|(?:ground|top|first|second|third) floor\b)|\b(?:house|farm|cottage|lodge|street|st\.?|road|rd\.?|avenue|ave\.?|lane|drive|way|place|terrace|court|close|crescent|grove|gardens|square|mews|wynd|quay|hill)\b/i;

export function normalizeCustomerPhone(value: string) {
  if (!/^[+\d()\s.-]+$/.test(value)) return null;
  const compact = value.trim().replace(/^(?:\+44|0044)\s*\(0\)/, "+44").replace(/[()\s.-]/g, "");
  const phone = compact.startsWith("00") ? "+" + compact.slice(2) : compact;
  return /^\+?\d{7,15}$/.test(phone) ? phone : null;
}

function ukPhone(value: string) {
  const phone = normalizeCustomerPhone(value);
  return phone && /^(?:0|\+44)[1-9]\d{8,9}$/.test(phone) ? phone : undefined;
}

function uniqueValue(values: ReadonlyArray<string | undefined>) {
  const distinct = [...new Set(values.filter((value): value is string => Boolean(value)))];
  return distinct.length === 1 ? distinct[0] : undefined;
}

function splitPostcode(line: string) {
  const match = postcodePattern.exec(line);
  if (!match) return null;
  const compact = match[0].replace(/\s/g, "").toUpperCase();
  return {
    addressPart: line.slice(0, match.index).replace(/[\s,:-]*\bpost\s*code[:\s-]*$/i, ""),
    postcode: compact.slice(0, -3) + " " + compact.slice(-3)
  };
}

function squeezeAddress(parts: string[], explicit: boolean) {
  const useful = parts.map((part) => part.replace(/^[\s,:;-]+|[\s,:;-]+$/g, "")).filter(Boolean);
  const firstAddress = useful.findIndex((part) => addressStart.test(part));
  const address = (firstAddress >= 0 ? useful.slice(firstAddress) : explicit ? useful : [])
    .join(", ").slice(0, 240);
  return /[A-Za-z]/.test(address) ? address : undefined;
}

function addressAfterHeading(lines: string[], index: number, heading: RegExp, explicit: boolean) {
  const parts: string[] = [];
  const firstLine = lines[index].replace(heading, "");
  for (const line of [firstLine, ...lines.slice(index + 1, index + 8)]) {
    if (!line) continue;
    const match = splitPostcode(line);
    const addressPart = match ? match.addressPart : line;
    if (deliveryHeading.test(addressPart) || genericAddressHeading.test(addressPart)) break;
    if (addressPart && (nonAddressLine.test(addressPart) || referenceHeading.test(addressPart) || phoneHeading.test(addressPart))) {
      if (parts.length === 0 && !match) continue;
      break;
    }
    parts.push(addressPart);
    if (match) return { streetAddress: squeezeAddress(parts, explicit), postcode: match.postcode };
  }
  return { streetAddress: squeezeAddress(parts, explicit), postcode: undefined };
}

function addressBeforePostcode(lines: string[]) {
  const postalLines = lines.flatMap((line, index) => {
    const match = splitPostcode(line);
    return match ? [{ ...match, index }] : [];
  });
  if (postalLines.length !== 1) return {};
  const [{ addressPart, postcode, index }] = postalLines;
  const preceding = lines.slice(Math.max(0, index - 4), index);
  const firstAddressLine = preceding.reduce(
    (start, line, lineIndex) => nonAddressLine.test(line) || line.includes(":") ? lineIndex + 1 : start,
    0
  );
  const parts = [...preceding.slice(firstAddressLine), addressPart];
  const streetAddress = squeezeAddress(parts, false);
  return streetAddress || postcodeHeading.test(lines[index]) ? { streetAddress, postcode } : {};
}

export function parseOrderSlipDetails(text: string): Partial<OrderSlipDetails> {
  const lines = text
    .slice(0, 20_000)
    .replace(/(^|[ \t]+)((?:(?:customer |recipient |delivery )?(?:phone(?: number)?|tel(?:ephone)?\.?|mobile|contact number)|order (?:number|no\.?|id|ref(?:erence)?))[ \t]*[:#])/gim, "$1\n$2")
    .split(/[\r\n]+/)
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  const deliveryIndexes = lines.flatMap((line, index) => deliveryHeading.test(line) ? [index] : []);
  const genericIndexes = lines.flatMap((line, index) => genericAddressHeading.test(line) ? [index] : []);
  const collectionOnly = deliveryIndexes.length === 0 && lines.some((line) =>
    /^(?:(?:order )?(?:type|method)\s*:\s*)?(?:collection|pick[ -]?up|takeaway)\s*(?:order|only)?$/i.test(line)
  );
  const addresses = deliveryIndexes.length > 0
    ? deliveryIndexes.map((index) => addressAfterHeading(lines, index, deliveryHeading, /address\b/i.test(lines[index])))
    : genericIndexes.length === 1
      ? genericIndexes.map((index) => addressAfterHeading(lines, index, genericAddressHeading, true))
      : [addressBeforePostcode(lines)];
  const streetAddress = collectionOnly ? undefined : uniqueValue(addresses.map((address) => address.streetAddress));
  const postcode = collectionOnly ? undefined : uniqueValue(addresses.map((address) => address.postcode));

  const phones = lines.flatMap((line, index) => {
    const heading = phoneHeading.exec(line);
    if (!heading) return [];
    const printedPhone = line.slice(heading[0].length) || lines[index + 1] || "";
    // On a labelled number, a printed leading zero can scan as O or ©.
    const phone = ukPhone(printedPhone.replace(/^(\(?)[O©](?=[ \d])/i, (_, bracket) => bracket + "0"));
    return phone ? [{ phone, index, recipient: Boolean(heading[1]) }] : [];
  });
  const recipientPhones = phones.filter((entry) => entry.recipient);
  const deliveryIndex = deliveryIndexes.length === 1 ? deliveryIndexes[0] : -1;
  const nearby = deliveryIndex >= 0 ? lines.slice(deliveryIndex + 1, deliveryIndex + 9) : [];
  const orderIndex = lines.findIndex((line) => referenceHeading.test(line));
  const genericPhones = deliveryIndex >= 0
    ? phones.filter((entry) => entry.index >= deliveryIndex && entry.index <= deliveryIndex + 8)
    : phones.filter((entry) => streetAddress && postcode && orderIndex >= 0 && entry.index > orderIndex);
  const customerPhone = collectionOnly ? undefined : recipientPhones.length > 0
    ? uniqueValue(recipientPhones.map((entry) => entry.phone))
    : genericPhones.length > 0
      ? uniqueValue(genericPhones.map((entry) => entry.phone))
      : uniqueValue(nearby.map(ukPhone));

  const orderReference = uniqueValue(lines.map((line, index) => {
    const heading = referenceHeading.exec(line);
    if (!heading) return undefined;
    const value = line.slice(heading[0].length) || lines[index + 1] || "";
    return /^(?=.{1,32}$)(?=.*\d)[A-Z0-9]+(?:[-/][A-Z0-9]+)*$/i.test(value) ? value : undefined;
  }));

  return Object.fromEntries(Object.entries({ streetAddress, postcode, customerPhone, orderReference })
    .filter(([, value]) => value !== undefined));
}
