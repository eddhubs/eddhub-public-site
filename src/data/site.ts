export const site = {
  name: "EDD Hub",
  longName: "Emergency Delivery Driver Hub",
  legalName: "EDD HUB LTD",
  companyNumber: "SC891642",
  domain: "https://eddhub.co.uk",
  appUrl: "https://eddhub.app",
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

export const slipNote = "With Document reading and Automatic driver pay enabled in Account, AI reads the slip and EDD suggests pay from your saved rates.";

export const seo = {
  home: {
    title: "Keep more. Make more. | EDD Hub",
    description:
      "Takeaways could save on deliveries. Drivers get a say in their pay. Join the Perth pilot or register interest and invite EDD Hub to your town.",
    path: "/"
  },
  takeaways: {
    title: "Takeaways | EDD Hub delivery support",
    description:
      "Keep delivery costs under your control with Snap and Send. Check each run before sending. EDD handles weekly payments automatically.",
    path: "/for-takeaways"
  },
  drivers: {
    title: "Drive with EDD Hub | Local delivery opportunities",
    description:
      "Don’t just reject. Have a say! Check the pay and route first. Accept, pass or bid for more on eligible runs. See how to qualify for the £50 driver bonus.",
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
      "Compare EDD Hub run fees and the 2% weekly service fee for both plans. See the cost of adding £1 to driver pay.",
    path: "/pricing"
  },
  locations: {
    title: "Bring EDD Hub to your town | Keep more. Make more.",
    description:
      "Register as a takeaway or driver and invite someone nearby. When enough local takeaways and drivers join the list, we’ll invest in launching EDD Hub in your area.",
    path: "/locations"
  },
  perth: {
    title: "Perth pilot for takeaways and drivers | EDD Hub",
    description:
      "Join the EDD Hub pilot in Perth. Register a takeaway or apply as a driver. Outside Perth? Invite EDD Hub to your town.",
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
  driverLaunchBonus: {
    title: "£50 Driver Launch Bonus | EDD Hub",
    description:
      "The first 20 drivers to qualify in each city earn £50 on top of run pay. Complete 10 eligible runs in one city. One bonus per driver. Terms apply.",
    path: "/driver-launch-bonus"
  },
  driverLaunchBonusTerms: {
    title: "Driver Launch Bonus Terms | EDD Hub",
    description:
      "£50 for the first 20 qualifying drivers in each city. Check eligible runs, the one-bonus limit and when EDD Hub pays.",
    path: "/driver-launch-bonus/terms"
  },
  faqs: {
    title: "FAQs | EDD Hub",
    description:
      "How EDD Hub calculates driver pay, collects weekly payments, pays drivers and charges takeaways per run.",
    path: "/faqs"
  },
  contact: {
    title: "Contact EDD Hub",
    description:
      "Send a question to the EDD Hub team in Perth about driving, your takeaway, a partnership or a press enquiry.",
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
