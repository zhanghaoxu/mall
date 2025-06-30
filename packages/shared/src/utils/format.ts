/**
 * Format a price as a currency string
 * @param price - The price to format
 * @param locale - The locale to use for formatting (default: 'en-US')
 * @param currency - The currency to use (default: 'USD')
 * @returns Formatted price string
 */
export const formatPrice = (
  price: number,
  locale = 'en-US',
  currency = 'USD'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(price);
};