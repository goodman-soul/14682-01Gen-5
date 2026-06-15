export function formatPrice(price: number): string {
  return `¥${(price / 10000).toFixed(1)}万`;
}

export function formatPriceRange(min: number, max: number): string {
  if (min === max) {
    return formatPrice(min);
  }
  return `${formatPrice(min)} - ${formatPrice(max)}`;
}

export function formatPhone(phone: string): string {
  return phone;
}
