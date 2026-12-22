export const roleMotto = {
  driver: "Make more.",
  takeaway: "Keep more.",
} as const;

export const motto = roleMotto.driver + " " + roleMotto.takeaway;
