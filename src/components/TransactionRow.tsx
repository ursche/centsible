import { Link } from 'react-router-dom'
import type { Transaction } from '../types'
import { formatSigned } from '../lib/money'
import { formatDate } from '../lib/dates'
import CategoryBadge from './CategoryBadge'

interface TransactionRowProps {
  transaction: Transaction
  currency: string
}

export default function TransactionRow({ transaction: t, currency }: TransactionRowProps) {
  return (
    <Link
      to={`/transactions/${t.id}/edit`}
      className="flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-slate-50"
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{t.description}</p>
        <div className="mt-0.5 flex items-center gap-2">
          <CategoryBadge category={t.category} />
          <span className="text-xs text-slate-500">{formatDate(t.date)}</span>
        </div>
      </div>
      <span
        className={`text-sm font-semibold tabular-nums ${
          t.type === 'income' ? 'text-emerald-600' : 'text-slate-900'
        }`}
      >
        {formatSigned(t.amount, t.type, currency)}
      </span>
    </Link>
  )
}
