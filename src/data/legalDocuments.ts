import edition from "./legal-edition.json";

const privacyIds = new Set(["03","04","07","10"]);
export const legalDocuments = edition.documents.map(doc => ({
  title: doc.title, slug: doc.slug, category: privacyIds.has(doc.id) ? "privacy-data" : "core-terms",
  summary: doc.summary,
  version: "Version " + edition.version,
  effectiveDate: edition.editionDate,
  contactEmail: privacyIds.has(doc.id) ? "privacy@eddhub.co.uk" : doc.id === "11" ? "billing@eddhub.co.uk" : "support@eddhub.co.uk",
  classification: "PUBLIC"
}));
export const accountDeletionResource = {
  title: "Account deletion",
  slug: "account-deletion",
  category: "privacy-data",
  summary:
    "How to request deletion in Account, check completion and get help if you cannot use the app.",
  version: "Request procedure",
  effectiveDate: edition.editionDate,
  contactEmail: "privacy@eddhub.co.uk",
  classification: "PUBLIC"
} as const;

export const publicLegalResources = [
  ...legalDocuments,
  accountDeletionResource
] as const;

export const legalGroups = [
  {
    id: "core-terms",
    title: "Core terms",
    intro: "Terms for drivers, takeaways and restaurants using EDD Hub."
  },
  {
    id: "privacy-data",
    title: "Privacy and data",
    intro: "Privacy and cookie documents for website visitors and EDD Hub users."
  }
] as const;

export const coreLegalSlugs = [
  "privacy-notice",
  "cookie-notice",
  "driver-terms",
  "takeaway-terms"
] as const;

export type LegalDocument = (typeof legalDocuments)[number];
export type LegalSlug = LegalDocument["slug"];

export function getLegalDocument(slug: LegalSlug) {
  return legalDocuments.find((document) => document.slug === slug)!;
}
