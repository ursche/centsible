import type { Budget, Settings, Transaction } from '../types'

const KEYS = {
  transactions: 'centsible:transactions',
  budgets: 'centsible:budgets',
  settings: 'centsible:settings',
  seeded: 'centsible:seeded',
} as const

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export const storage = {
  loadTransactions: () => read<Transaction[]>(KEYS.transactions, []),
  saveTransactions: (t: Transaction[]) => write(KEYS.transactions, t),
  loadBudgets: () => read<Budget[]>(KEYS.budgets, []),
  saveBudgets: (b: Budget[]) => write(KEYS.budgets, b),
  loadSettings: () => read<Settings>(KEYS.settings, { currency: 'USD' }),
  saveSettings: (s: Settings) => write(KEYS.settings, s),
  isSeeded: () => read<boolean>(KEYS.seeded, false),
  markSeeded: () => write(KEYS.seeded, true),
  clearAll: () => {
    Object.values(KEYS).forEach((key) => localStorage.removeItem(key))
  },
}
