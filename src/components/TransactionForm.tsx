import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Category, CategoryId, Transaction, TransactionType } from '../types'
import { toISODate } from '../lib/dates'
import { useCategories } from '../hooks/useCategories'

export interface TransactionFormValues {
  type: TransactionType
  amount: number
  category: CategoryId
  date: string
  description: string
  note?: string
}

interface TransactionFormProps {
  initial?: Transaction
  submitLabel: string
  onSubmit: (values: TransactionFormValues) => void
  onCancel: () => void
  serverErrors?: Record<string, string>
  isSubmitting?: boolean
}

interface FieldErrors {
  amount?: string
  description?: string
  date?: string
}

function categoriesFor(categories: Category[], type: TransactionType) {
  return categories.filter((c) => c.type === type || c.id === 'other')
}

export default function TransactionForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
  serverErrors,
  isSubmitting = false,
}: TransactionFormProps) {
  const categoriesQuery = useCategories()
  const categories = categoriesQuery.data ?? []

  const [type, setType] = useState<TransactionType>(initial?.type ?? 'expense')
  const [amount, setAmount] = useState(initial ? String(initial.amount) : '')
  const [category, setCategory] = useState<CategoryId>(initial?.category ?? 'food')
  const [date, setDate] = useState(initial?.date ?? toISODate(new Date()))
  const [description, setDescription] = useState(initial?.description ?? '')
  const [note, setNote] = useState(initial?.note ?? '')
  const [errors, setErrors] = useState<FieldErrors>({})

  const displayedErrors: Record<string, string> = { ...serverErrors, ...errors }

  function switchType(next: TransactionType) {
    setType(next)
    const valid = categoriesFor(categories, next)
    if (!valid.some((c) => c.id === category)) {
      setCategory(next === 'income' ? 'salary' : 'food')
    }
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {}
    const parsed = Number(amount)
    if (!amount.trim() || Number.isNaN(parsed)) next.amount = 'Enter a valid amount'
    else if (parsed <= 0) next.amount = 'Amount must be greater than zero'
    if (!description.trim()) next.description = 'Description is required'
    if (!date) next.date = 'Date is required'
    return next
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    onSubmit({
      type,
      amount: Math.round(Number(amount) * 100) / 100,
      category,
      date,
      description: description.trim(),
      note: note.trim() || undefined,
    })
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none'

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-lg space-y-4">
      <div className="flex gap-2">
        {(['expense', 'income'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => switchType(t)}
            className={`rounded-lg px-4 py-2 text-sm font-medium capitalize ${
              type === t
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-300 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div>
        <label htmlFor="amount" className="text-sm font-medium">
          Amount
        </label>
        <input
          id="amount"
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          className={`mt-1 ${inputClass}`}
        />
        {displayedErrors.amount && <p className="mt-1 text-xs text-rose-600">{displayedErrors.amount}</p>}
      </div>

      <div>
        <label htmlFor="description" className="text-sm font-medium">
          Description
        </label>
        <input
          id="description"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Groceries"
          className={`mt-1 ${inputClass}`}
        />
        {displayedErrors.description && (
          <p className="mt-1 text-xs text-rose-600">{displayedErrors.description}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="category" className="text-sm font-medium">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryId)}
            className={`mt-1 ${inputClass}`}
          >
            {categoriesFor(categories, type).map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          {displayedErrors.category && (
            <p className="mt-1 text-xs text-rose-600">{displayedErrors.category}</p>
          )}
        </div>
        <div>
          <label htmlFor="date" className="text-sm font-medium">
            Date
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`mt-1 ${inputClass}`}
          />
          {displayedErrors.date && <p className="mt-1 text-xs text-rose-600">{displayedErrors.date}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="note" className="text-sm font-medium">
          Note <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <textarea
          id="note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          className={`mt-1 ${inputClass}`}
        />
        {displayedErrors.note && <p className="mt-1 text-xs text-rose-600">{displayedErrors.note}</p>}
      </div>

      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
