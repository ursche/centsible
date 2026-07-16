import { useState } from 'react'
import type { CategoryId } from '../types'
import { currentMonthKey, monthLabel } from '../lib/dates'
import { useCategories } from '../hooks/useCategories'
import { useByCategoryReport } from '../hooks/useReports'
import { useBudgets, useDeleteBudget, useUpsertBudget } from '../hooks/useBudgets'
import { useSettings } from '../hooks/useSettings'
import BudgetBar from '../components/BudgetBar'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import { getErrorMessage } from '../lib/api/errors'

export default function Budgets() {
  const [editing, setEditing] = useState<CategoryId | null>(null)
  const [draft, setDraft] = useState('')

  const monthKey = currentMonthKey()

  const categoriesQuery = useCategories()
  const byCategoryQuery = useByCategoryReport(monthKey)
  const budgetsQuery = useBudgets()
  const settingsQuery = useSettings()
  const upsertBudget = useUpsertBudget()
  const deleteBudget = useDeleteBudget()

  const queries = [categoriesQuery, byCategoryQuery, budgetsQuery, settingsQuery]
  const isPending = queries.some((q) => q.isPending)
  const errorQuery = queries.find((q) => q.isError)

  if (isPending) {
    return <LoadingState />
  }

  if (errorQuery) {
    return (
      <ErrorState
        message={getErrorMessage(errorQuery.error)}
        onRetry={() => queries.forEach((q) => q.refetch())}
      />
    )
  }

  const expenseCategories = categoriesQuery.data!.filter((c) => c.type === 'expense')
  const spend = new Map(byCategoryQuery.data!.map((row) => [row.category, row.amount]))
  const budgets = budgetsQuery.data!
  const currency = settingsQuery.data!.currency

  function startEdit(category: CategoryId, current?: number) {
    setEditing(category)
    setDraft(current ? String(current) : '')
  }

  function saveEdit(category: CategoryId) {
    const limit = Number(draft)
    if (!draft.trim() || Number.isNaN(limit) || limit <= 0) {
      deleteBudget.mutate(category)
    } else {
      upsertBudget.mutate({ category, limit })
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
        {expenseCategories.map((cat) => {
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
                  <BudgetBar spent={spent} limit={budget.limit} currency={currency} />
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
