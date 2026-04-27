import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { currentMonthKey, monthLabel } from '../lib/dates'
import { formatMoney } from '../lib/money'
import { inMonth, totalByType, topCategory } from '../lib/stats'
import { getCategory } from '../types'
import StatTile from '../components/StatTile'
import TransactionRow from '../components/TransactionRow'
import EmptyState from '../components/EmptyState'

export default function Dashboard() {
  const { state } = useApp()
  const { transactions, settings } = state
  const monthKey = currentMonthKey()
  const monthTx = inMonth(transactions, monthKey)

  const spent = totalByType(monthTx, 'expense')
  const income = totalByType(monthTx, 'income')
  const balance = income - spent
  const top = topCategory(monthTx)

  const recent = [...transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6)

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-slate-500">{monthLabel(monthKey)}</p>
        </div>
        <Link
          to="/transactions/new"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Add transaction
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Spent" value={formatMoney(spent, settings.currency)} tone="negative" />
        <StatTile label="Income" value={formatMoney(income, settings.currency)} tone="positive" />
        <StatTile
          label="Balance"
          value={formatMoney(balance, settings.currency)}
          tone={balance >= 0 ? 'positive' : 'negative'}
        />
        <StatTile
          label="Top category"
          value={top ? getCategory(top.category).label : 'None'}
          hint={top ? formatMoney(top.amount, settings.currency) : 'No spending yet'}
        />
      </div>

      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Recent transactions</h2>
          <Link to="/transactions" className="text-sm font-medium text-emerald-600 hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-2">
          {recent.length === 0 ? (
            <EmptyState title="No transactions yet">
              Add your first transaction to get started.
            </EmptyState>
          ) : (
            <div className="divide-y divide-slate-100">
              {recent.map((t) => (
                <TransactionRow key={t.id} transaction={t} currency={settings.currency} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
