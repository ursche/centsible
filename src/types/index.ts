export type TransactionType = 'expense' | 'income'

export type CategoryId =
  | 'food'
  | 'transport'
  | 'housing'
  | 'utilities'
  | 'entertainment'
  | 'health'
  | 'shopping'
  | 'education'
  | 'salary'
  | 'other'

export interface Category {
  id: CategoryId
  label: string
  color: string
  type: TransactionType
}

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  category: CategoryId
  date: string
  description: string
  note?: string
  createdAt: string
}

export interface Budget {
  category: CategoryId
  limit: number
}

export interface Settings {
  currency: string
}

export const CATEGORIES: Category[] = [
  { id: 'food', label: 'Food and Dining', color: '#f59e0b', type: 'expense' },
  { id: 'transport', label: 'Transport', color: '#3b82f6', type: 'expense' },
  { id: 'housing', label: 'Housing', color: '#8b5cf6', type: 'expense' },
  { id: 'utilities', label: 'Utilities', color: '#06b6d4', type: 'expense' },
  { id: 'entertainment', label: 'Entertainment', color: '#ec4899', type: 'expense' },
  { id: 'health', label: 'Health', color: '#ef4444', type: 'expense' },
  { id: 'shopping', label: 'Shopping', color: '#f97316', type: 'expense' },
  { id: 'education', label: 'Education', color: '#14b8a6', type: 'expense' },
  { id: 'salary', label: 'Salary', color: '#22c55e', type: 'income' },
  { id: 'other', label: 'Other', color: '#64748b', type: 'expense' },
]

export const EXPENSE_CATEGORIES = CATEGORIES.filter((c) => c.type === 'expense')

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1]
}
