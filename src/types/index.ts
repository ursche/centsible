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
