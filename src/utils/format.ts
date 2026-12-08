const priceFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

/** 9.99 → "$9.99" */
export function formatPrice(value: number): string {
  return priceFormatter.format(value)
}

/** Prix avant remise, à partir du prix remisé et du pourcentage de remise */
export function originalPrice(price: number, discountPercentage: number): number {
  return price / (1 - discountPercentage / 100)
}

/** "home-decoration" → "home decoration" */
export function formatCategory(category: string): string {
  return category.replace(/-/g, ' ')
}
