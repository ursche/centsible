import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { currentMonthKey, monthKey, monthLabel, shiftMonth } from '../lib/dates'
import { formatMoney } from '../lib/money'
import { inMonth, spendByCategory, totalByType } from '../lib/stats'
import { getCategory } from '../types'
import DonutChart from '../components/DonutChart'
import type { DonutSlice } from '../components/DonutChart'
import BarChart from '../components/BarChart'
import MonthPicker from '../components/MonthPicker'
import StatTile from '../components/StatTile'
import EmptyState from '../components/EmptyState'

const MAX_SLICES = 5
const MONTHS_SHOWN = 6

export default function Reports() {
  const { state } = useApp()
  const { transactions, settings } = state
  const [month, setMonth] = useState<string | 'all'>(currentMonthKey())

  const scoped = useMemo(
    () => (month === 'all' ? transactions : inMonth(transactions, month)),
    [transactions, month],
  )

  const money = (v: number) => formatMoney(v, settings.currency)

  const slices: DonutSlice[] = useMemo(() => {
    const entries = [...spendByCategory(scoped).entries()]
      .map(([id, value]) => ({ cat: getCategory(id), value }))
      .sort((a, b) => b.value - a.value)
    const top = entries.slice(0, MAX_SLICES)
    const rest = entries.slice(MAX_SLICES)
    const out = top.map((e) => ({ label: e.cat.label, value: e.value, color: e.cat.color }))
    const restTotal = rest.reduce((sum, e) => sum + e.value, 0)
    if (restTotal > 0) out.push({ label: 'Other', value: restTotal, color: '#64748b' })
    return out
  }, [scoped])

  const monthlySpend = useMemo(() => {
    const latest = currentMonthKey()
    const keys = Array.from({ length: MONTHS_SHOWN }, (_, i) =>
      shiftMonth(latest, i - (MONTHS_SHOWN - 1)),
    )
    return keys.map((key) => ({
      label: monthLabel(key).split(' ')[0].slice(0, 3),
      value: transactions
        .filter((t) => t.type === 'expense' && monthKey(t.date) === key)
        .reduce((sum, t) => sum + t.amount, 0),
    }))
  }, [transactions])

  const income = totalByType(scoped, 'income')
  const expenses = totalByType(scoped, 'expense')
  const net = income - expenses
  const savingsRate = income > 0 ? Math.round((net / income) * 100) : null

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Reports</h1>
        <MonthPicker value={month} onChange={setMonth} defaultMonth={currentMonthKey()} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Income" value={money(income)} tone="positive" />
        <StatTile label="Expenses" value={money(expenses)} tone="negative" />
        <StatTile label="Net" value={money(net)} tone={net >= 0 ? 'positive' : 'negative'} />
        <StatTile
          label="Savings rate"
          value={savingsRate === null ? 'n/a' : `${savingsRate}%`}
          hint={savingsRate === null ? 'No income in this period' : 'Share of income kept'}
        />
      </div>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold">Spending by category</h2>
        <p className="text-xs text-slate-500">
          {month === 'all' ? 'All time' : monthLabel(month)}
        </p>
        <div className="mt-4">
          {slices.length === 0 ? (
            <EmptyState title="No spending in this period" />
          ) : (
            <DonutChart slices={slices} centerLabel="Total spent" formatValue={money} />
          )}
        </div>
      </section>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-semibold">Spending per month</h2>
        <p className="text-xs text-slate-500">Last {MONTHS_SHOWN} months</p>
        <div className="mt-4">
          <BarChart bars={monthlySpend} formatValue={money} />
        </div>
      </section>
    </div>
  )
}
