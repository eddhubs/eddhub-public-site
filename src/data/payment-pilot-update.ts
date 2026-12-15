// Original edition files remain immutable. These changes describe how the current app works.
export const paymentUpdateSlugs = [
  "driver-declaration",
  "driver-terms",
  "takeaway-declaration",
  "takeaway-terms",
  "privacy-notice",
  "payment-billing",
];
export const paymentRevision = "15 December 2026";
export function currentPaymentText(text: string) {
  if (text.startsWith("Your business’s enrolment and the recorded run")) {
    return "EDD Hub automatically collects the agreed driver pay and platform fees from the takeaway’s authorised card and arranges the driver’s weekly payout. A separate cash payment or bank transfer would duplicate payment. Contact Support with the run reference if there is a problem. This update applies to new runs. Previously agreed amounts and issued invoices are unchanged.";
  }
  return text
    .replace(
      "matching, record keeping and, for enrolled runs, payment administration",
      "matching, record keeping and automatic weekly payment administration",
    )
    .replace("for the applicable payment arrangement", "for the weekly payment schedule")
    .replace(
      "For direct-payment runs the takeaway pays you the agreed amount. For eligible runs in weekly settlement, Stripe sends payment",
      "EDD Hub automatically submits your weekly payment",
    )
    .replace("for enrolled runs", "for each run")
    .replace(
      "Never collect cash for an amount already included in weekly settlement.",
      "Do not collect payment from the takeaway at pickup.",
    )
    .replace(
      "For a direct-payment run you remain liable to pay the driver as quoted. For a run enrolled in weekly settlement, follow its collection instruction and do not make a duplicate cash payment.",
      "EDD Hub collects the agreed driver pay and fees automatically from your authorised card each week and arranges the driver’s payout. Do not pay the driver separately.",
    )
    .replace("If I participate in weekly settlement, I will", "I will")
    .replace(
      "payable once under the run’s recorded settlement instruction",
      "included once in the automatic weekly payment",
    )
    .replace("Where activated, the billing week", "The billing week")
    .replace("a driver using weekly settlement opens", "a driver opens")
    .replaceAll("Profile → Payout bank account", "Account → Payout bank account")
    .replace(
      "submit my bank details directly through Stripe",
      "enter my name, sort code and account number in EDD Hub. EDD Hub’s server sends those details to Stripe for verification and payout setup",
    )
    .replace(
      "After Support approves and enrols the business in weekly settlement",
      "After the business is approved",
    )
    .replace("after approval and enrolment", "after approval")
    .replace("After approval and enrolment", "After approval")
    .replaceAll("Profile → Payment card", "Account → Payment card")
    .replace(
      "completes Stripe’s identity and bank checks",
      "enters their name, UK sort code and account number in EDD Hub for verification through Stripe",
    )
    .replace(
      "If the issuer requests further authentication, complete it using the secure link or account screen.",
      "If your bank asks for further authentication, open Billing and contact Support with the invoice reference. Do not send card details or bank codes to Support.",
    );
}
