import { pricing } from "../data/pricing.ts";

const feePence = (price: string) => Math.round(Number(price.slice(1)) * 100);
export const monthly = Math.round(pricing.monthlySubscription.amount * 100);
export const subscribedFee = feePence(pricing.subscribedPlatformFees[0].fee);
export const standardFee = feePence(pricing.noSubscriptionPlatformFees[0].fee);
export const pound = (pence: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100);

// All amounts are integer pence. The fee applies once per positive weekly
// delivery subtotal after credits. The subscription is outside its base.
export function weeklyServiceFee(subtotal: number) {
  return Math.floor((Math.max(0, subtotal) * pricing.weeklyServiceBps + 5000) / 10000);
}

// Estimate a month as four billing weeks, distributing whole runs as evenly
// as possible. Rounding each week matters for small, uneven order counts.
function estimateFees(orders: number, grossPerRun: number) {
  const smaller = Math.floor(orders / 4);
  const largerWeeks = orders % 4;
  return (4 - largerWeeks) * weeklyServiceFee(smaller * grossPerRun)
    + largerWeeks * weeklyServiceFee((smaller + 1) * grossPerRun);
}

// The customer delivery charge offsets base driver pay for the comparison.
// The takeaway still pays the service fee on that pay and any top-up.
export function compareCosts(orders: number, basketPence: number, rateBps = 1500, driverPence = 500) {
  if (
    !Number.isInteger(orders) ||
    orders < 1 ||
    orders > 100000 ||
    !Number.isInteger(basketPence) ||
    basketPence < 1 ||
    basketPence > 1000000 ||
    !Number.isInteger(rateBps) ||
    rateBps < 0 ||
    rateBps > 10000 ||
    !Number.isInteger(driverPence) ||
    driverPence < 1 ||
    driverPence > 1000000
  )
    return null;
  const sales = orders * basketPence;
  const alternative = Math.round((sales * rateBps) / 10000);
  const subscribedRunFees = orders * subscribedFee;
  const standardRunFees = orders * standardFee;
  const subscribedService = estimateFees(orders, driverPence + subscribedFee);
  const standardService = estimateFees(orders, driverPence + standardFee);
  const launch = subscribedRunFees + subscribedService;
  const subscribed = launch + monthly;
  const standard = standardRunFees + standardService;
  // £1 extra on a run always adds 2p at 2%, independent of weekly rounding.
  const topUp = orders * (100 + weeklyServiceFee(100));
  return { sales, alternative, topUp, launch, subscribed, standard,
    subscribedRunFees, standardRunFees, subscribedService, standardService };
}
