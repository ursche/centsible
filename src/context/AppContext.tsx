import { useEffect, useReducer } from 'react'
import type { ReactNode } from 'react'
import { AppContext } from './context'
import type { Action, AppState } from './context'
import { storage } from '../lib/storage'
import { buildSeedTransactions } from '../lib/seed'

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.transaction, ...state.transactions] }
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.transaction.id ? action.transaction : t,
        ),
      }
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter((t) => t.id !== action.id) }
    case 'SET_BUDGET': {
      const exists = state.budgets.some((b) => b.category === action.budget.category)
      return {
        ...state,
        budgets: exists
          ? state.budgets.map((b) => (b.category === action.budget.category ? action.budget : b))
          : [...state.budgets, action.budget],
      }
    }
    case 'REMOVE_BUDGET':
      return { ...state, budgets: state.budgets.filter((b) => b.category !== action.category) }
    case 'SET_SETTINGS':
      return { ...state, settings: action.settings }
    case 'IMPORT_DATA':
      return action.state
    case 'CLEAR_ALL':
      return { transactions: [], budgets: [], settings: state.settings }
    default:
      return state
  }
}

function loadInitialState(): AppState {
  if (!storage.isSeeded() && storage.loadTransactions().length === 0) {
    storage.saveTransactions(buildSeedTransactions())
    storage.markSeeded()
  }
  return {
    transactions: storage.loadTransactions(),
    budgets: storage.loadBudgets(),
    settings: storage.loadSettings(),
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState)

  useEffect(() => {
    storage.saveTransactions(state.transactions)
    storage.saveBudgets(state.budgets)
    storage.saveSettings(state.settings)
  }, [state])

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}
