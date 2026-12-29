import edition from "./legal-edition.json";

export const publicLegalResources = edition.documents.map(doc => ({
  ...doc,
  category: doc.slug === "privacy-notice" ? "privacy-data" : "core-terms",
  version: "Version " + edition.version,
  effectiveDate: edition.editionDate,
}));

// Keep historic app, email and search links usable without listing duplicate pages.
export const legalAliases: Record<string, string> = {
  "acceptable-use": "/legal/driver-terms/#conduct",
  "complaints-disputes": "/legal/payment-billing/#complaints",
  "cookie-notice": "/legal/privacy-notice/#cookies",
  "data-rights-deletion": "/legal/privacy-notice/#rights",
  "driver-declaration": "/legal/driver-terms/#declaration",
  "driver-safety": "/legal/driver-terms/#safety",
  "order-slips": "/legal/takeaway-terms/#order-slips",
  "takeaway-declaration": "/legal/takeaway-terms/#declaration"
};

export const legalGroups = [
  {
    id: "core-terms",
    title: "Agreements and payment",
    intro: "Terms for drivers, takeaways and restaurants using EDD Hub."
  },
  {
    id: "privacy-data",
    title: "Privacy and data",
    intro: "How we handle applications, deliveries, email preferences and your rights."
  }
] as const;

export type LegalDocument = (typeof publicLegalResources)[number];
