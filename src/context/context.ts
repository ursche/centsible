import { createContext } from 'react'
import type { Budget, Settings, Transaction } from '../types'

export interface AppState {
  transactions: Transaction[]
  budgets: Budget[]
  settings: Settings
}

export type Action =
  | { type: 'ADD_TRANSACTION'; transaction: Transaction }
  | { type: 'UPDATE_TRANSACTION'; transaction: Transaction }
  | { type: 'DELETE_TRANSACTION'; id: string }
  | { type: 'SET_BUDGET'; budget: Budget }
  | { type: 'REMOVE_BUDGET'; category: Budget['category'] }
  | { type: 'SET_SETTINGS'; settings: Settings }
  | { type: 'IMPORT_DATA'; state: AppState }
  | { type: 'CLEAR_ALL' }

export interface AppContextValue {
  state: AppState
  dispatch: React.Dispatch<Action>
}

export const AppContext = createContext<AppContextValue | null>(null)
