// Trusted editorial copy shared by the Astro pages and the standalone release
// adapter. No request parameters or other user input belong in these strings.
export const introductions = {
  home: 'EDD Hub connects takeaways with independent delivery drivers in <a class="font-bold underline" href="/locations/perth/">Perth, Scotland</a>. <strong>Takeaways set the pay.</strong> Drivers can accept, pass or bid for more.',
  driver: 'Looking for flexible food delivery work in <a class="font-bold underline" href="/locations/perth/">Perth, Scotland</a>? As a self-employed delivery driver, you choose when to go online. Check the pickup, drops and pay first. Work and earnings vary.',
  takeaway: 'Need a backup delivery driver in <a class="font-bold underline" href="/locations/perth/">Perth</a>? Keep your regular drivers and offer just the orders you need help with. Set the pay for one drop or bundle up to four.',
  perth: 'Run a takeaway in Perth, Scotland? <a class="font-bold underline" href="/for-takeaways/">Find a delivery driver</a> for the dinner rush. Behind the wheel? <a class="font-bold underline" href="/for-drivers/">See how delivery work pays</a> before you apply.',
  how: '<strong>One order. Two sides.</strong> Try sending a takeaway delivery request, then see how a driver can check the route, accept the offer or bid for more.',
  locations: 'Perth is our first pilot in Scotland. We look for local takeaways and delivery drivers who want to work together. Elsewhere, you can join the interest list. Launch dates, work and earnings aren’t guaranteed.',
};

export const headings = {
  driver: 'Food delivery work in Perth',
  takeaway: 'Backup drivers for <em>Perth takeaways</em>',
};

export const localQuestions = [
  {
    question: 'Are these employed delivery driver jobs in Perth?',
    answer: 'No. You work independently with local takeaways. You can see the pickup, destinations and total pay before deciding. Accept the offer, pass or suggest a different price. A bid does not reserve a run.',
    link: '/for-drivers/#driver-pay', label: 'How driver offers work',
  },
  {
    question: 'Can I do evening deliveries in Perth with my own car?',
    answer: 'Yes, once approved. You choose when to go online and can check the pay and route before accepting a run. For a car, you’ll need a driving licence and insurance that covers paid food delivery through EDD Hub. There are no guaranteed shifts or earnings.',
    link: '/for-drivers/', label: 'See how to apply as a delivery driver',
  },
  {
    question: 'Can I get a driver for just one takeaway order?',
    answer: 'Yes. If your regular drivers are out, you can request cover for a single delivery. Enter the drop and offer a price. A driver may accept or suggest a different price. Check the run is confirmed before promising a delivery time.',
    link: '/for-takeaways/', label: 'Try a takeaway delivery request',
  },
  {
    question: 'Can a restaurant use EDD Hub for phone or website orders?',
    answer: 'Yes. Your customer orders from you and pays you directly. You can request a driver for that order and group up to four drops from the same pickup into a run. Compare the driver pay and fees for the whole run before sending it.',
    link: '/pricing/#compare', label: 'Compare delivery costs',
  },
  {
    question: 'Is EDD Hub available across Scotland?',
    answer: 'The pilot is in Perth. Takeaways and independent drivers can apply there. For Dundee, Fife and other areas, register interest in your town so we can see where both drivers and takeaways are ready.',
    link: '/locations/', label: 'Check your area',
  },
];

export const website = {
  "@context": "https://schema.org", "@type": "WebSite",
  name: "EDD Hub", alternateName: "Emergency Delivery Driver Hub",
  url: "https://eddhub.co.uk/", inLanguage: "en-GB",
};
