// Original edition files remain immutable. These changes describe how the current app works.
export const paymentUpdateSlugs = ["driver-declaration","driver-terms","takeaway-declaration","takeaway-terms","privacy-notice","payment-billing"];
export function currentPaymentText(text: string) {
  return text
    .replace("submit my bank details directly through Stripe", "enter my name, sort code and account number in EDD Hub. EDD Hub’s server sends those details to Stripe for verification and payout setup")
    .replace("After Support approves and enrols the business in weekly settlement", "After the business is approved")
    .replace("after approval and enrolment", "after approval")
    .replace("After approval and enrolment", "After approval")
    .replaceAll("Profile → Payment card","Account → Payment card")
    .replace("completes Stripe’s identity and bank checks", "enters their name, UK sort code and account number in EDD Hub for verification through Stripe")
    .replace("Stripe sends payment to your verified payout account", "EDD Hub arranges payment to your verified payout account")
    .replace("arranges the driver payout through Stripe", "arranges the driver payout under the route recorded for the run")
    .replace("If the issuer requests further authentication, complete it using the secure link or account screen.", "If your bank asks for further authentication, open Billing and contact Support with the invoice reference. Do not send card details or bank codes to Support.");
}
