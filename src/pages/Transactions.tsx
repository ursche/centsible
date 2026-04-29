import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import TransactionRow from '../components/TransactionRow'
import EmptyState from '../components/EmptyState'

export default function Transactions() {
  const { state } = useApp()
  const { transactions, settings } = state

  const sorted = [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1))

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

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-2">
        {sorted.length === 0 ? (
          <EmptyState title="No transactions">
            Nothing recorded yet. Add your first transaction.
          </EmptyState>
        ) : (
          <div className="divide-y divide-slate-100">
            {sorted.map((t) => (
              <TransactionRow key={t.id} transaction={t} currency={settings.currency} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
