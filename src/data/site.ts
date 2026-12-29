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
    title: "Takeaway delivery drivers in Perth, Scotland | EDD Hub",
    description:
      "Need a driver for a busy night or looking for local delivery work? EDD Hub connects Perth takeaways with independent drivers who can see the pay and bid.",
    path: "/"
  },
  takeaways: {
    title: "Find a backup delivery driver in Perth | EDD Hub",
    description:
      "Request a local delivery driver for your Perth takeaway or restaurant. Set the pay for one order or bundle up to four drops. Driver availability varies.",
    path: "/for-takeaways"
  },
  drivers: {
    title: "Self-employed food delivery work in Perth | EDD Hub",
    description:
      "Apply as a delivery driver in Perth, Scotland. Choose when to go online, see the route and pay, then accept, pass or bid for more. Work depends on demand.",
    path: "/for-drivers"
  },
  howItWorks: {
    title: "How takeaway delivery requests and driver bids work | EDD Hub",
    description:
      "Try a practice delivery. Send a takeaway order, check the driver’s offer and see how pickup, counter-offers and confirmation work in Perth.",
    path: "/how-it-works"
  },
  pricing: {
    title: "Takeaway delivery costs and run fees | EDD Hub",
    description:
      "Compare takeaway delivery costs with and without a subscription. Try the calculator with your orders, driver pay and delivery fees for single runs and bundles.",
    path: "/pricing"
  },
  locations: {
    title: "Delivery drivers and takeaways in Scotland | EDD Hub",
    description:
      "Apply for the Perth pilot or register interest in your town. See how independent food delivery drivers and takeaways can bring EDD Hub to more of Scotland.",
    path: "/locations"
  },
  perth: {
    title: "Perth delivery pilot for drivers and takeaways | EDD Hub",
    description:
      "Join the EDD Hub pilot in Perth, Scotland. Apply for self-employed takeaway delivery work or register your restaurant to request extra drivers at busy times.",
    path: "/locations/perth"
  },
  dundee: {
    title: "Dundee delivery driver and takeaway waiting list | EDD Hub",
    description:
      "Register interest in Dundee as an independent delivery driver or takeaway. EDD Hub is piloting in Perth. Dundee has no confirmed launch date.",
    path: "/locations/dundee"
  },
  fife: {
    title: "Fife delivery driver and takeaway waiting list | EDD Hub",
    description:
      "Join the interest list for your town in Fife as a delivery driver or takeaway. The current EDD Hub pilot is in Perth, Scotland.",
    path: "/locations/fife"
  },
  about: {
    title: "About EDD Hub | Takeaway delivery support in Perth",
    description:
      "Learn why we started Emergency Delivery Driver Hub in Perth and how local takeaways can find independent drivers when orders build up.",
    path: "/about"
  },
  safety: {
    title: "Delivery driver checks and safer pickups | EDD Hub",
    description:
      "See how EDD Hub reviews drivers and helps takeaways check the right driver, match orders and follow each delivery run.",
    path: "/safety-and-trust"
  },
  faqs: {
    title: "Delivery driver pay and takeaway questions | EDD Hub",
    description:
      "Find answers about evening delivery work in Perth, vehicle checks, getting paid, booking a driver for one order and the fees a takeaway pays.",
    path: "/faqs"
  },
  contact: {
    title: "Contact EDD Hub in Perth | Drivers and takeaways",
    description:
      "Ask EDD Hub about applying to drive, registering a takeaway or bringing delivery support to your town. For active runs, use support in the app.",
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
