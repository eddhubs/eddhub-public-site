import { bundleBenefit, pricing } from "./pricing.ts";

export const faqs = [
  {
    "topic": "Choosing a bid",
    "question": "What if the driver I choose declines my request?",
    "answer": "A selected driver has up to 60 seconds to confirm. If they decline or time out, the remaining eligible bids reappear. You can choose another within the original ten minutes after the posted offer expired. If no bids remain, you can send the run out again. No driver is assigned automatically."
  },
  {
    "topic": "Queued runs",
    "question": "Can I queue a second run?",
    "answer": "On your final drop, look for New run available on any Driver screen or in your run alerts. We check the route, handover time, vehicle, food readiness and your minimum rate. When safely stopped, accept a suitable pickup time, decline or make a counter-offer. If the takeaway chooses your bid, confirm in time to book it. Finish the current run before starting the next."
  },
  {
    "topic": "Substitutes",
    "question": "How do I use a substitute driver?",
    "answer": "Go to Account, then Substitutes. Invite another eligible driver, agree their fee and both confirm. All drops must still be pending. After pickup, meet in person for the handover check. Wait for confirmation. You receive the original pay and pay the substitute separately."
  },
  {
    topic: "Weekly billing",
    question: "Do I need to pay the driver at the counter?",
    answer:
      "No. The takeaway authorises a weekly card collection through Stripe. EDD Hub arranges driver pay. Paying again at pickup would pay the driver twice.",
  },
  {
    topic: "Driver pay",
    question: "When will I get paid as a driver?",
    answer:
      "Complete your payout checks through Stripe. The earnings week closes at 6am on Monday, UK time. EDD submits eligible payouts the following Friday and covers eligible shortfalls on the takeaway’s behalf. Your bank may take longer to credit it.",
  },
  {
    topic: "Weekly billing",
    question: "How does automatic driver pay work?",
    answer:
      "In Account, save your area prices or a rate per mile and a minimum. When you create a run, EDD suggests the total driver pay. You can change it before sending. If there’s no match, enter the amount yourself.",
  },
  {
    topic: "Costs",
    question: "What does a takeaway pay per run?",
    answer:
      "For one drop, add " +
      pricing.subscribedPlatformFees[0].fee +
      " with a subscription or " +
      pricing.noSubscriptionPlatformFees[0].fee +
      " without one to the agreed driver pay. Under the new terms there’s also a 2% weekly service fee. Your food prices don’t affect either fee.",
  },
  {
    topic: "Trial",
    question: "What happens after the 30-day trial?",
    answer:
      "You get the lower run fees without the subscription charge for 30 days from your first successful live request. Unless you opt out during the trial, it automatically converts to " +
      pricing.monthlySubscription.amountLabel +
      ". The plan saves £1 on each qualifying run fee, plus 2p on the service fee under the new terms. At 25 runs a month you cover the subscription. A bundle counts once. Contact Support before renewal to change plans.",
  },
  {
    topic: "Service fee",
    question: "When does the 2% service fee apply?",
    answer:
      "From the first full billing week after accepting the new terms. Add driver pay, run fees and relevant cancellation or return charges, then subtract delivery credits. The fee is 2% of the positive weekly subtotal before VAT, rounded once to the nearest penny. The subscription is excluded. The rate is the same for all payment methods. Earlier invoices stay unchanged.",
  },
  {
    topic: "Run charges",
    question: "When do run charges start?",
    answer:
      "The run fee applies once at recorded pickup. Driver pay is due on completion of the run. An agreed return fee applies separately when the return is completed.",
  },
  {
    topic: "Direct Debit",
    question: "When will my Direct Debit leave the bank?",
    answer:
      "The new weekly arrangement uses an authorised card. If you have an existing Direct Debit, check its advance notice for the amount and date. Do not pay again while it is pending.",
  },
  {
    topic: "Backup card",
    question: "What happens to my saved card?",
    answer:
      "Accept the weekly terms in Billing and authorise your card separately through Stripe. A saved card alone gives no authority to charge. We request the outstanding balance after the Monday 6am UK close.",
  },
  {
    topic: "Billing queries",
    question: "What if a collection looks wrong?",
    answer:
      "If there is a Direct Debit error, you can contact your bank immediately under the Direct Debit Guarantee. You can also cancel the mandate with your bank. Valid unpaid charges remain due. Contact Support with the invoice reference, keeping bank and card details out of messages.",
  },
  {
    topic: "Cost comparison",
    question: "How do I compare EDD with my current delivery costs?",
    answer:
      "Enter your monthly orders, average food order value and extra commission for delivery. Leave out fees you’d pay anyway. We use 15% as an example and assume one run per order, with a £5 delivery charge covering £5 driver pay. Both plans include the 2% weekly service fee. Adding £1 for the driver costs the takeaway £1.02. " + bundleBenefit,
  },
  {
    topic: "Driver pay",
    question: "Do drivers pay EDD’s run fee?",
    answer:
      "No. The takeaway pays the run and service fees. EDD deducts no payout fee from driver earnings. Drivers see the pay for the whole run up front, including every drop in a bundle.",
  },
  {
    topic: "Bidding",
    question: "Can I ask for more than the posted pay?",
    answer:
      "Yes. Tap Counter-offer, raise the price, then tap a pickup time to send a private bid. At the original price, you’ll be asked to confirm immediate acceptance. Another driver can still take the posted price. If your bid is chosen, confirm in the app before time runs out.",
  },
  {
    topic: "Cancellations",
    question: "What if the takeaway cancels after the driver arrives?",
    answer:
      "If the takeaway cancels after arrival and before pickup, a £3 payment to the driver may apply after review. There is no pickup fee. Under the new terms the £3 counts towards the takeaway’s weekly service fee.",
  },
  {
    topic: "Slip scanning",
    question: "Can I create a run from a photo?",
    answer:
      "Yes. Use Snap and Send to photograph the slip. Check the suggested address, postcode and driver pay before you send. You can correct the details or type them yourself.",
  },
  {
    topic: "Customer orders",
    question: "Who takes the food order?",
    answer:
      "Customers order from and pay the takeaway. EDD Hub connects the takeaway with independent drivers when it needs help with deliveries.",
  },
  {
    topic: "Availability",
    question: "Are jobs or drivers guaranteed?",
    answer:
      "No. Independent drivers choose when to go online and which runs to accept. Availability, delivery times and earnings vary.",
  },
  {
    topic: "Areas",
    question: "Where can I use EDD Hub?",
    answer:
      "We’re starting in Perth, Scotland. Anywhere else? Choose Your town and register as a takeaway or driver. When enough of both sign up in the same area, we’ll invest in launching there.",
  },
  {
    topic: "Areas",
    question: "How can I help bring EDD Hub to my town?",
    answer:
      "Choose Your town, enter your town or city and email, then pass the invite to a local takeaway or driver. They can register for the same area. Joining is free and we’ll email you about local launch news. There’s no fixed launch date.",
  },
  {
    topic: "Driver checks",
    question: "Where do I send my driver documents?",
    answer:
      "Use the secure driver application. We review drivers before they can take jobs. Keep private documents out of website chat and general enquiries.",
  },
];
