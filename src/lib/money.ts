export const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'NPR', 'JPY', 'AUD', 'CAD'] as const

export function formatMoney(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(amount)
  } catch {
    return `${currency} ${amount.toFixed(2)}`
  }
}

export function formatSigned(amount: number, type: 'expense' | 'income', currency: string): string {
  const sign = type === 'expense' ? '-' : '+'
  return `${sign}${formatMoney(Math.abs(amount), currency)}`
}
