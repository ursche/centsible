import { useMemo, useState } from 'react'
import { currentMonthKey, monthLabel } from '../lib/dates'
import { formatMoney } from '../lib/money'
import { useByCategoryReport, useMonthlyTrend, useSummary } from '../hooks/useReports'
import { useCategories } from '../hooks/useCategories'
import { useSettings } from '../hooks/useSettings'
import DonutChart from '../components/DonutChart'
import type { DonutSlice } from '../components/DonutChart'
import BarChart from '../components/BarChart'
import MonthPicker from '../components/MonthPicker'
import StatTile from '../components/StatTile'
import EmptyState from '../components/EmptyState'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import { getErrorMessage } from '../lib/api/errors'

const MAX_SLICES = 5
const MONTHS_SHOWN = 6
const OTHER_COLOR = '#64748b'

export default function Reports() {
  const [month, setMonth] = useState<string | 'all'>(currentMonthKey())
  const scopedMonth = month === 'all' ? undefined : month

  const summaryQuery = useSummary(scopedMonth)
  const byCategoryQuery = useByCategoryReport(scopedMonth)
  const monthlyTrendQuery = useMonthlyTrend(MONTHS_SHOWN)
  const categoriesQuery = useCategories()
  const settingsQuery = useSettings()

  const queries = [summaryQuery, byCategoryQuery, monthlyTrendQuery, categoriesQuery, settingsQuery]
  const isPending = queries.some((q) => q.isPending)
  const errorQuery = queries.find((q) => q.isError)

  const money = (v: number) => formatMoney(v, settingsQuery.data?.currency ?? 'USD')

  const slices: DonutSlice[] = useMemo(() => {
    if (!byCategoryQuery.data || !categoriesQuery.data) return []
    const entries = byCategoryQuery.data.map((row) => ({
      category: categoriesQuery.data!.find((c) => c.id === row.category),
      value: row.amount,
      id: row.category,
    }))
    const top = entries.slice(0, MAX_SLICES)
    const rest = entries.slice(MAX_SLICES)
    const out = top.map((e) => ({
      label: e.category?.label ?? e.id,
      value: e.value,
      color: e.category?.color ?? OTHER_COLOR,
    }))
    const restTotal = rest.reduce((sum, e) => sum + e.value, 0)
    if (restTotal > 0) out.push({ label: 'Other', value: restTotal, color: OTHER_COLOR })
    return out
  }, [byCategoryQuery.data, categoriesQuery.data])

  const monthlySpend = useMemo(() => {
    if (!monthlyTrendQuery.data) return []
    return monthlyTrendQuery.data.map((row) => ({
      label: monthLabel(row.month).split(' ')[0].slice(0, 3),
      value: row.total,
    }))
  }, [monthlyTrendQuery.data])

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

  const summary = summaryQuery.data!

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Reports</h1>
        <MonthPicker value={month} onChange={setMonth} defaultMonth={currentMonthKey()} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Income" value={money(summary.income)} tone="positive" />
        <StatTile label="Expenses" value={money(summary.expenses)} tone="negative" />
        <StatTile label="Net" value={money(summary.net)} tone={summary.net >= 0 ? 'positive' : 'negative'} />
        <StatTile
          label="Savings rate"
          value={summary.savingsRate === null ? 'n/a' : `${summary.savingsRate}%`}
          hint={summary.savingsRate === null ? 'No income in this period' : 'Share of income kept'}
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
