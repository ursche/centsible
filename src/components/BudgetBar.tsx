import { formatMoney } from '../lib/money'

interface BudgetBarProps {
  spent: number
  limit: number
  currency: string
}

export default function BudgetBar({ spent, limit, currency }: BudgetBarProps) {
  const ratio = limit > 0 ? spent / limit : 0
  const pct = Math.min(ratio * 100, 100)
  const over = ratio > 1
  const near = !over && ratio >= 0.8

  const barColor = over ? 'bg-rose-500' : near ? 'bg-amber-500' : 'bg-emerald-500'

  return (
    <div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs text-slate-500">
        {formatMoney(spent, currency)} of {formatMoney(limit, currency)}
        {over && <span className="ml-1 font-medium text-rose-600">over budget</span>}
        {near && <span className="ml-1 font-medium text-amber-600">almost there</span>}
      </p>
    </div>
  )
}
