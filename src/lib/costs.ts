import { pricing } from "../data/pricing.ts";

const feePence = (price: string) => Math.round(Number(price.slice(1)) * 100);
export const monthly = Math.round(pricing.monthlySubscription.amount * 100);
export const subscribedFee = feePence(pricing.subscribedPlatformFees[0].fee);
export const standardFee = feePence(pricing.noSubscriptionPlatformFees[0].fee);
export const pound = (pence: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(pence / 100);

// Each order here is one separate single-drop run. A delivery charge from the
// customer offsets the driver's base fee. Only the shop's top-up is extra.
export function compareCosts(orders: number, basketPence: number, rateBps = 1500) {
  if (
    !Number.isInteger(orders) ||
    orders < 1 ||
    orders > 100000 ||
    !Number.isInteger(basketPence) ||
    basketPence < 1 ||
    basketPence > 1000000 ||
    !Number.isInteger(rateBps) ||
    rateBps < 0 ||
    rateBps > 10000
  )
    return null;
  const sales = orders * basketPence;
  const alternative = Math.round((sales * rateBps) / 10000);
  const topUp = 100 * orders;
  const launch = orders * subscribedFee;
  const subscribed = launch + monthly;
  const standard = orders * standardFee;
  return { sales, alternative, topUp, launch, subscribed, standard };
}
