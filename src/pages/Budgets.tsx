import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { EXPENSE_CATEGORIES } from '../types'
import type { CategoryId } from '../types'
import { currentMonthKey, monthLabel } from '../lib/dates'
import { inMonth, spendByCategory } from '../lib/stats'
import BudgetBar from '../components/BudgetBar'

export default function Budgets() {
  const { state, dispatch } = useApp()
  const { transactions, budgets, settings } = state
  const [editing, setEditing] = useState<CategoryId | null>(null)
  const [draft, setDraft] = useState('')

  const monthKey = currentMonthKey()
  const spend = spendByCategory(inMonth(transactions, monthKey))

  function startEdit(category: CategoryId, current?: number) {
    setEditing(category)
    setDraft(current ? String(current) : '')
  }

  function saveEdit(category: CategoryId) {
    const limit = Number(draft)
    if (!draft.trim() || Number.isNaN(limit) || limit <= 0) {
      dispatch({ type: 'REMOVE_BUDGET', category })
    } else {
      dispatch({ type: 'SET_BUDGET', budget: { category, limit } })
    }
    setEditing(null)
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Budgets</h1>
      <p className="text-sm text-slate-500">
        Monthly limits per category for {monthLabel(monthKey)}. Leave a limit empty to remove it.
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {EXPENSE_CATEGORIES.map((cat) => {
          const budget = budgets.find((b) => b.category === cat.id)
          const spent = spend.get(cat.id) ?? 0
          const isEditing = editing === cat.id
          return (
            <div key={cat.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  {cat.label}
                </span>
                {isEditing ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      saveEdit(cat.id)
                    }}
                    className="flex items-center gap-1"
                  >
                    <input
                      autoFocus
                      type="number"
                      step="1"
                      min="0"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onBlur={() => saveEdit(cat.id)}
                      className="w-24 rounded-lg border border-slate-300 px-2 py-1 text-sm"
                    />
                  </form>
                ) : (
                  <button
                    onClick={() => startEdit(cat.id, budget?.limit)}
                    className="text-xs font-medium text-emerald-600 hover:underline"
                  >
                    {budget ? 'Edit limit' : 'Set limit'}
                  </button>
                )}
              </div>
              <div className="mt-3">
                {budget ? (
                  <BudgetBar spent={spent} limit={budget.limit} currency={settings.currency} />
                ) : (
                  <p className="text-xs text-slate-400">No limit set</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
