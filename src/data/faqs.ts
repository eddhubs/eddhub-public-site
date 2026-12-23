import { pricing } from "./pricing.ts";

export const faqs = [
  {
    topic: "Weekly billing",
    question: "Do I need to pay the driver at the counter?",
    answer:
      "No. For weekly payments, authorise Bacs Direct Debit where available or give separate permission for card payments. EDD requests the agreed driver pay and fees each week and pays the driver automatically. A cash payment or separate transfer would pay the driver twice.",
  },
  {
    topic: "Driver pay",
    question: "When will I get paid as a driver?",
    answer:
      "Complete your payout checks through Stripe. The earnings week closes at 6am on Monday, UK time. EDD submits eligible payouts the following Friday even if a takeaway payment is delayed. Your bank may take longer to credit it.",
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
      "The week closes at 6am on Monday, UK time. EDD submits the weekly total on Monday. Check Billing and the advance notice for the amount and debit date. With an active mandate that’s usually Wednesday. First payments and bank holidays can take longer.",
  },
  {
    topic: "Backup card",
    question: "What happens to my saved card?",
    answer:
      "Your original arrangement continues until the new one takes effect. A stored card needs new, separate permission. EDD may use it if there is no active mandate when collection starts. After a Direct Debit fails for insufficient funds, EDD may try the card once, only when Stripe confirms the original payment has been cancelled. Other failures go to review. EDD never charges a card while the debit is pending.",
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
      "Use the extra commission you pay to have orders delivered. Exclude any ordering fees you’d still pay. The calculator uses 15% as an example and assumes the customer’s £5 delivery charge covers £5 driver pay. It compares both plans with and without an extra £1 from the takeaway to the driver. That adds £1.02 to the takeaway’s costs under the new terms.",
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
      "Yes. Tap Counter-offer to send your price and pickup time privately. Another driver can still take the posted price. If your bid is chosen, confirm in the app before time runs out.",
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
