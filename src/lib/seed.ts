import type { CategoryId, Transaction, TransactionType } from '../types'
import { toISODate } from './dates'

interface SeedRow {
  daysAgo: number
  type: TransactionType
  amount: number
  category: CategoryId
  description: string
}

const ROWS: SeedRow[] = [
  { daysAgo: 1, type: 'expense', amount: 14.5, category: 'food', description: 'Lunch at cafe' },
  { daysAgo: 2, type: 'expense', amount: 42.3, category: 'shopping', description: 'Household supplies' },
  { daysAgo: 3, type: 'expense', amount: 9.99, category: 'entertainment', description: 'Streaming subscription' },
  { daysAgo: 4, type: 'expense', amount: 25, category: 'transport', description: 'Fuel top up' },
  { daysAgo: 5, type: 'income', amount: 2400, category: 'salary', description: 'Monthly salary' },
  { daysAgo: 6, type: 'expense', amount: 60, category: 'utilities', description: 'Electricity bill' },
  { daysAgo: 8, type: 'expense', amount: 18.75, category: 'food', description: 'Dinner out' },
  { daysAgo: 10, type: 'expense', amount: 120, category: 'health', description: 'Dentist visit' },
  { daysAgo: 12, type: 'expense', amount: 35, category: 'education', description: 'Online course' },
  { daysAgo: 14, type: 'expense', amount: 800, category: 'housing', description: 'Rent' },
  { daysAgo: 17, type: 'expense', amount: 22.4, category: 'food', description: 'Groceries' },
  { daysAgo: 20, type: 'expense', amount: 15, category: 'entertainment', description: 'Cinema ticket' },
  { daysAgo: 24, type: 'expense', amount: 30, category: 'transport', description: 'Monthly bus pass' },
  { daysAgo: 28, type: 'expense', amount: 55.2, category: 'shopping', description: 'New shoes' },
  { daysAgo: 33, type: 'income', amount: 150, category: 'other', description: 'Freelance gig' },
  { daysAgo: 36, type: 'expense', amount: 62, category: 'utilities', description: 'Internet bill' },
  { daysAgo: 38, type: 'income', amount: 2400, category: 'salary', description: 'Monthly salary' },
  { daysAgo: 41, type: 'expense', amount: 800, category: 'housing', description: 'Rent' },
  { daysAgo: 45, type: 'expense', amount: 27.8, category: 'food', description: 'Groceries' },
  { daysAgo: 50, type: 'expense', amount: 44, category: 'health', description: 'Pharmacy' },
]

export function buildSeedTransactions(): Transaction[] {
  const now = new Date()
  return ROWS.map((row, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() - row.daysAgo)
    return {
      id: `seed-${i}`,
      type: row.type,
      amount: row.amount,
      category: row.category,
      date: toISODate(d),
      description: row.description,
      createdAt: d.toISOString(),
    }
  })
}
