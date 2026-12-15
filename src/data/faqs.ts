import { pricing } from "./pricing";

export const faqs = [
  {
    question: "Do I need to pay the driver at the counter?",
    answer:
      "No. Save a card after approval. EDD collects the agreed driver pay and fees automatically each week and pays the driver. You don’t need cash or a separate transfer.",
  },
  {
    question: "When will I get paid as a driver?",
    answer:
      "Add your payout bank account after approval. The earnings week closes at 6am on Monday, UK time. EDD automatically submits your payout the following Friday. Your bank may take longer to credit it.",
  },
  {
    question: "How does automatic driver pay work?",
    answer:
      "In Account, save your area prices or a rate per mile and a minimum. When you create a run, EDD suggests the total driver pay. You can change it before sending. If there’s no match, enter the amount yourself.",
  },
  {
    question: "What does a takeaway pay per run?",
    answer:
      "For one drop, add " +
      pricing.subscribedPlatformFees[0].fee +
      " with a subscription or " +
      pricing.noSubscriptionPlatformFees[0].fee +
      " without one to the agreed driver pay. The fee depends on the number of drops, so a larger food bill doesn’t increase it.",
  },
  {
    question: "When does a subscription make sense?",
    answer:
      "The first 30 days have no subscription charge and you get the lower run fees. After that, " +
      pricing.monthlySubscription.amountLabel +
      " saves £1 on each qualifying run. At 25 runs a month you cover the subscription. A bundle counts once. Contact Support before renewal to change plans.",
  },
  {
    question: "When is my card charged?",
    answer:
      "On Mondays, after the week closes at 6am UK time. The collection includes driver pay, run fees, adjustments and any subscription due. Review your invoice in Billing. Contact Support there if anything looks wrong.",
  },
  {
    question: "How do I compare EDD with Just Eat delivery?",
    answer:
      "Use the extra commission you pay to have orders delivered. Exclude any ordering fees you’d still pay. The calculator uses 15% as an example and compares both plans with and without an extra £1 for the driver.",
  },
  {
    question: "Do drivers pay EDD’s run fee?",
    answer:
      "No. The takeaway covers the platform fee. Drivers see the pay for the whole run up front, including all the drops in a bundle.",
  },
  {
    question: "Can I ask for more than the posted pay?",
    answer:
      "Yes. Where Counter-offer is available, send your price and pickup time privately. Another driver can still take the posted price. If your bid is chosen, confirm in the app before time runs out.",
  },
  {
    question: "What if the takeaway cancels after the driver arrives?",
    answer:
      "If the takeaway cancels after the driver arrives and before pickup, the driver normally gets £3 once. EDD handles it in the weekly payments. The normal completed-run fee doesn’t apply.",
  },
  {
    question: "Who can get the £50 Perth bonus?",
    answer:
      "The first 20 approved Perth drivers to complete 10 eligible runs and meet the promotion terms. A bundle counts once. The bonus is on top of run pay. Signing up alone doesn’t reserve a place.",
  },
  {
    question: "Can I create a run from a photo?",
    answer:
      "Yes. Turn on Document reading and photograph the slip. Check the suggested address, postcode and driver pay, then send the run. You can correct the details or type them yourself.",
  },
  {
    question: "Who takes the food order?",
    answer:
      "Customers order from and pay the takeaway. EDD Hub connects the takeaway with independent drivers when it needs help with deliveries.",
  },
  {
    question: "Are jobs or drivers guaranteed?",
    answer:
      "No. Independent drivers choose when to go online and which runs to accept. Availability, delivery times and earnings vary.",
  },
  {
    question: "Where can I use EDD Hub?",
    answer:
      "We’re starting in Perth, Scotland. Takeaways and drivers in Dundee and Fife can join the waiting lists.",
  },
  {
    question: "Where do I send my driver documents?",
    answer:
      "Use the secure driver application. We review drivers before they can take jobs. Keep private documents out of website chat and general enquiries.",
  },
];
