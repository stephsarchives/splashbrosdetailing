import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Given a current sale price like "$140" and a discount percent, returns the
 * "regular" (pre-sale) price to show struck through, e.g. "$175" for 20% off.
 * Rounds up to the nearest $5 so the number looks natural.
 */
export function regularPrice(price: string, percentOff: number): string {
  const n = Number(price.replace(/[^0-9.]/g, ""))
  if (!n || percentOff <= 0) return price
  const regular = Math.ceil(n / (1 - percentOff / 100) / 5) * 5
  return `$${regular}`
}
