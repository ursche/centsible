import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { CategoryId, TransactionType } from '../types'
import { currentMonthKey } from '../lib/dates'
import { useTransactions } from '../hooks/useTransactions'
import { useCategories } from '../hooks/useCategories'
import { useSettings } from '../hooks/useSettings'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import TransactionRow from '../components/TransactionRow'
import EmptyState from '../components/EmptyState'
import MonthPicker from '../components/MonthPicker'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import { getErrorMessage } from '../lib/api/errors'

type SortKey = 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'

const sortMap: Record<SortKey, { sort: 'date' | 'amount'; order: 'asc' | 'desc' }> = {
  'date-desc': { sort: 'date', order: 'desc' },
  'date-asc': { sort: 'date', order: 'asc' },
  'amount-desc': { sort: 'amount', order: 'desc' },
  'amount-asc': { sort: 'amount', order: 'asc' },
}

export default function Transactions() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const [type, setType] = useState<TransactionType | 'all'>('all')
  const [sort, setSort] = useState<SortKey>('date-desc')
  const [month, setMonth] = useState<string | 'all'>('all')

  const debouncedQuery = useDebouncedValue(query, 300)

  const filters = useMemo(() => {
    const { sort: sortField, order } = sortMap[sort]
    return {
      ...(category !== 'all' ? { category } : {}),
      ...(type !== 'all' ? { type } : {}),
      ...(month !== 'all' ? { month } : {}),
      ...(debouncedQuery.trim() ? { search: debouncedQuery.trim() } : {}),
      sort: sortField,
      order,
    }
  }, [category, type, month, debouncedQuery, sort])

  const transactionsQuery = useTransactions(filters)
  const categoriesQuery = useCategories()
  const settingsQuery = useSettings()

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
          {categoriesQuery.data?.map((c) => (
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
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Highest amount</option>
          <option value="amount-asc">Lowest amount</option>
        </select>
        <MonthPicker value={month} onChange={setMonth} defaultMonth={currentMonthKey()} />
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-2">
        {transactionsQuery.isPending || settingsQuery.isPending ? (
          <LoadingState />
        ) : transactionsQuery.isError ? (
          <ErrorState
            message={getErrorMessage(transactionsQuery.error)}
            onRetry={() => transactionsQuery.refetch()}
          />
        ) : settingsQuery.isError ? (
          <ErrorState
            message={getErrorMessage(settingsQuery.error)}
            onRetry={() => settingsQuery.refetch()}
          />
        ) : transactionsQuery.data.length === 0 ? (
          <EmptyState title="No matching transactions">
            Try adjusting your search or filters.
          </EmptyState>
        ) : (
          <div className="divide-y divide-slate-100">
            {transactionsQuery.data.map((t) => (
              <TransactionRow key={t.id} transaction={t} currency={settingsQuery.data.currency} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
