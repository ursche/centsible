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

export interface User {
  id: number
  name: string
  email: string
}

export const CATEGORIES: Category[] = [
  { id: 'food', label: 'Food and Dining', color: '#eda100', type: 'expense' },
  { id: 'transport', label: 'Transport', color: '#2a78d6', type: 'expense' },
  { id: 'housing', label: 'Housing', color: '#4a3aa7', type: 'expense' },
  { id: 'utilities', label: 'Utilities', color: '#1baf7a', type: 'expense' },
  { id: 'entertainment', label: 'Entertainment', color: '#e87ba4', type: 'expense' },
  { id: 'health', label: 'Health', color: '#e34948', type: 'expense' },
  { id: 'shopping', label: 'Shopping', color: '#eb6834', type: 'expense' },
  { id: 'education', label: 'Education', color: '#008300', type: 'expense' },
  { id: 'salary', label: 'Salary', color: '#059669', type: 'income' },
  { id: 'other', label: 'Other', color: '#64748b', type: 'expense' },
]

export const EXPENSE_CATEGORIES = CATEGORIES.filter((c) => c.type === 'expense')

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1]
}
