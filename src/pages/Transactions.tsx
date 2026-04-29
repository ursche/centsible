import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { CATEGORIES } from '../types'
import type { CategoryId, TransactionType } from '../types'
import TransactionRow from '../components/TransactionRow'
import EmptyState from '../components/EmptyState'

export default function Transactions() {
  const { state } = useApp()
  const { transactions, settings } = state

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const [type, setType] = useState<TransactionType | 'all'>('all')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return transactions
      .filter((t) => (q ? t.description.toLowerCase().includes(q) : true))
      .filter((t) => (category === 'all' ? true : t.category === category))
      .filter((t) => (type === 'all' ? true : t.type === type))
      .sort((a, b) => (a.date < b.date ? 1 : -1))
  }, [transactions, query, category, type])

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Transactions</h1>
        <Link
          to="/transactions/new"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Add transaction
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search descriptions"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm sm:w-56"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as CategoryId | 'all')}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as TransactionType | 'all')}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="all">All types</option>
          <option value="expense">Expenses</option>
          <option value="income">Income</option>
        </select>
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-2">
        {filtered.length === 0 ? (
          <EmptyState title="No matching transactions">
            Try adjusting your search or filters.
          </EmptyState>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((t) => (
              <TransactionRow key={t.id} transaction={t} currency={settings.currency} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
