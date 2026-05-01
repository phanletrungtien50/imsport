export function calcDiscountPercent(
  price: number,
  originalPrice?: number | null
): number {
  if (!originalPrice || originalPrice <= price) return 0
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}
