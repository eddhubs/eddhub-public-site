export const site = {
  name: "EDD Hub",
  longName: "Emergency Delivery Driver Hub",
  legalName: "EDD HUB LTD",
  companyNumber: "SC891642",
  domain: "https://eddhub.co.uk",
  appUrl: "https://eddhub.app",
  loginUrl: "https://eddhub.app/login",
  email: "info@eddhub.co.uk",
  location: "Perth, Scotland",
  address: {
    street: "1D Cross Street",
    city: "Perth",
    postcode: "PH2 8JQ",
    singleLine: "1D Cross Street, Perth, PH2 8JQ"
  },
  description:
    "EDD Hub helps local takeaways access overflow delivery support from approved independent drivers."
};

export const seo = {
  home: {
    title: "EDD Hub | A fairer deal on wheels in Perth",
    description:
      "Perth takeaways set the driver fee. Independent drivers choose the runs that work for them. Compare your costs or apply to drive with EDD Hub.",
    path: "/"
  },
  takeaways: {
    title: "For takeaways | EDD Hub overflow delivery support",
    description:
      "Scan an order slip with AI, check the details and offer a run to local drivers. Compare EDD Hub fees with your current delivery costs.",
    path: "/for-takeaways"
  },
  drivers: {
    title: "Drive with EDD Hub | Local delivery opportunities",
    description:
      "See the pay and route first. Accept the posted price, pass, or bid for more on eligible runs. Find out how to qualify for the Perth driver launch bonus.",
    path: "/for-drivers"
  },
  howItWorks: {
    title: "How EDD Hub works | Takeaway delivery coordination",
    description:
      "See how EDD Hub helps takeaways send delivery runs to approved local drivers and follow progress clearly.",
    path: "/how-it-works"
  },
  pricing: {
    title: "Pricing | EDD Hub delivery support plans",
    description:
      "Compare EDD Hub launch pricing, subscribed platform fees and no-subscription pricing for takeaway overflow delivery support.",
    path: "/pricing"
  },
  locations: {
    title: "EDD Hub locations | Local overflow delivery rollout",
    description:
      "EDD Hub is starting locally and building waiting lists for future rollout areas. Register interest for your town or city.",
    path: "/locations"
  },
  perth: {
    title: "Perth takeaway delivery support | EDD Hub",
    description:
      "Overflow delivery support for Perth takeaways. Register interest as a takeaway or independent driver for the Perth rollout.",
    path: "/locations/perth"
  },
  dundee: {
    title: "Dundee delivery support waiting list | EDD Hub",
    description:
      "Join the Dundee waiting list for future EDD Hub overflow delivery support for takeaways and independent drivers.",
    path: "/locations/dundee"
  },
  fife: {
    title: "Fife delivery support waiting list | EDD Hub",
    description:
      "Join the Fife waiting list for future EDD Hub overflow delivery support for takeaways and independent drivers.",
    path: "/locations/fife"
  },
  about: {
    title: "About EDD Hub | Why EDD Hub exists",
    description:
      "EDD Hub was created to help local takeaway operations handle delivery pressure without becoming a customer marketplace.",
    path: "/about"
  },
  safety: {
    title: "Safety and trust | EDD Hub",
    description:
      "Learn how EDD Hub supports clearer delivery coordination with driver review, job references, status timelines, and issue reporting.",
    path: "/safety-and-trust"
  },
  perthDriverLaunchBonus: {
    title: "£50 Perth Driver Launch Bonus | EDD Hub",
    description:
      "Join the EDD Hub Perth driver pilot. Complete your first 10 eligible EDD Hub runs and qualify for a £50 launch bonus. Available to the first 20 qualifying drivers. T&Cs apply.",
    path: "/perth-driver-launch-bonus"
  },
  perthDriverLaunchBonusTerms: {
    title: "Perth Driver Launch Bonus Terms | EDD Hub",
    description:
      "The terms for the EDD Hub Perth Driver Launch Bonus promotion and qualifying eligible runs.",
    path: "/perth-driver-launch-bonus/terms"
  },
  faqs: {
    title: "FAQs | EDD Hub",
    description:
      "Answers for takeaways and independent drivers about EDD Hub, overflow delivery support, availability, driver approval, and pricing.",
    path: "/faqs"
  },
  contact: {
    title: "Contact EDD Hub",
    description:
      "Contact EDD Hub to register interest as a takeaway or independent driver, or ask about local rollout plans.",
    path: "/contact"
  },
  legal: {
    title: "Legal | EDD Hub",
    description: "Legal notices and terms for EDD Hub visitors, takeaways, and independent drivers.",
    path: "/legal"
  }
} as const;

export function canonicalUrl(path: string) {
  return new URL(path, site.domain).toString();
}
