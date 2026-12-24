export function truckMultiplier(voidFrac) {
  return 1 / Math.max(0.05, 1 - voidFrac);
}
export function trucksNeeded(productM3, voidFrac, truckCapM3 = 50) {
  return Math.ceil((productM3 * truckMultiplier(voidFrac)) / truckCapM3);
}
