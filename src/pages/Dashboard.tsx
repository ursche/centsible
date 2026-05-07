import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { currentMonthKey, monthLabel } from '../lib/dates'
import { formatMoney } from '../lib/money'
import { inMonth, spendByCategory, totalByType, topCategory } from '../lib/stats'
import { getCategory } from '../types'
import StatTile from '../components/StatTile'
import TransactionRow from '../components/TransactionRow'
import EmptyState from '../components/EmptyState'

export default function Dashboard() {
  const { state } = useApp()
  const { transactions, budgets, settings } = state
  const monthKey = currentMonthKey()
  const monthTx = inMonth(transactions, monthKey)

  const spent = totalByType(monthTx, 'expense')
  const income = totalByType(monthTx, 'income')
  const balance = income - spent
  const top = topCategory(monthTx)

  const recent = [...transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6)

  const spend = spendByCategory(monthTx)
  const alerts = budgets
    .map((b) => ({ ...b, spent: spend.get(b.category) ?? 0 }))
    .filter((b) => b.limit > 0 && b.spent / b.limit >= 0.8)
    .sort((a, b) => b.spent / b.limit - a.spent / a.limit)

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

      {alerts.length > 0 && (
        <section className="mt-8">
          <h2 className="font-semibold">Budget alerts</h2>
          <div className="mt-3 space-y-2">
            {alerts.map((a) => {
              const over = a.spent > a.limit
              return (
                <Link
                  key={a.category}
                  to="/budgets"
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${
                    over
                      ? 'border-rose-200 bg-rose-50 text-rose-700'
                      : 'border-amber-200 bg-amber-50 text-amber-700'
                  }`}
                >
                  <span className="font-medium">
                    {getCategory(a.category).label} {over ? 'is over budget' : 'is nearly at its limit'}
                  </span>
                  <span className="tabular-nums">
                    {formatMoney(a.spent, settings.currency)} / {formatMoney(a.limit, settings.currency)}
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      )}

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
