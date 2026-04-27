import type { CategoryId, Transaction } from '../types'
import { monthKey } from './dates'

export function inMonth(transactions: Transaction[], key: string): Transaction[] {
  return transactions.filter((t) => monthKey(t.date) === key)
}

export function totalByType(transactions: Transaction[], type: Transaction['type']): number {
  return transactions.filter((t) => t.type === type).reduce((sum, t) => sum + t.amount, 0)
}

export function spendByCategory(transactions: Transaction[]): Map<CategoryId, number> {
  const map = new Map<CategoryId, number>()
  for (const t of transactions) {
    if (t.type !== 'expense') continue
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount)
  }
  return map
}

export function topCategory(transactions: Transaction[]): { category: CategoryId; amount: number } | null {
  let best: { category: CategoryId; amount: number } | null = null
  for (const [category, amount] of spendByCategory(transactions)) {
    if (!best || amount > best.amount) best = { category, amount }
  }
  return best
}
