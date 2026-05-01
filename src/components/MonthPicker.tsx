import { monthLabel, shiftMonth } from '../lib/dates'

interface MonthPickerProps {
  value: string | 'all'
  onChange: (value: string | 'all') => void
  defaultMonth: string
}

export default function MonthPicker({ value, onChange, defaultMonth }: MonthPickerProps) {
  const month = value === 'all' ? defaultMonth : value
  return (
    <div className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white p-1">
      <button
        type="button"
        aria-label="Previous month"
        onClick={() => onChange(shiftMonth(month, -1))}
        className="rounded px-2 py-1 text-sm hover:bg-slate-100"
      >
        &#8592;
      </button>
      <button
        type="button"
        onClick={() => onChange(value === 'all' ? defaultMonth : 'all')}
        title="Toggle between one month and all time"
        className="min-w-32 px-1 text-center text-sm font-medium"
      >
        {value === 'all' ? 'All time' : monthLabel(value)}
      </button>
      <button
        type="button"
        aria-label="Next month"
        onClick={() => onChange(shiftMonth(month, 1))}
        className="rounded px-2 py-1 text-sm hover:bg-slate-100"
      >
        &#8594;
      </button>
    </div>
  )
}
