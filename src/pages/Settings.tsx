import { useRef, useState } from 'react'
import { useApp } from '../context/AppContext'
import { CURRENCIES } from '../lib/money'
import ConfirmDialog from '../components/ConfirmDialog'

export default function Settings() {
  const { state, dispatch } = useApp()
  const fileInput = useRef<HTMLInputElement>(null)
  const [confirmingClear, setConfirmingClear] = useState(false)
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null)

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `centsible-export-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMessage({ text: 'Data exported' })
  }

  async function importData(file: File) {
    try {
      const parsed = JSON.parse(await file.text())
      if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.budgets)) {
        throw new Error('bad shape')
      }
      dispatch({
        type: 'IMPORT_DATA',
        state: {
          transactions: parsed.transactions,
          budgets: parsed.budgets,
          settings: parsed.settings ?? state.settings,
        },
      })
      setMessage({ text: `Imported ${parsed.transactions.length} transactions` })
    } catch {
      setMessage({ text: 'Import failed: not a valid Centsible export file', error: true })
    }
  }

  const cardClass = 'rounded-xl border border-slate-200 bg-white p-5'

  return (
    <div>
      <h1 className="text-2xl font-bold">Settings</h1>

      {message && (
        <p
          className={`mt-4 rounded-lg px-4 py-2 text-sm ${
            message.error ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'
          }`}
        >
          {message.text}
        </p>
      )}

      <div className="mt-6 space-y-4">
        <section className={cardClass}>
          <h2 className="font-semibold">Currency</h2>
          <p className="mt-1 text-sm text-slate-500">
            Used for display only. Existing amounts are not converted.
          </p>
          <select
            value={state.settings.currency}
            onChange={(e) => dispatch({ type: 'SET_SETTINGS', settings: { currency: e.target.value } })}
            className="mt-3 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </section>

        <section className={cardClass}>
          <h2 className="font-semibold">Backup</h2>
          <p className="mt-1 text-sm text-slate-500">
            Export everything to a JSON file, or restore from a previous export.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={exportData}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
            >
              Export JSON
            </button>
            <button
              onClick={() => fileInput.current?.click()}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
            >
              Import JSON
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) importData(file)
                e.target.value = ''
              }}
            />
          </div>
        </section>

        <section className={cardClass}>
          <h2 className="font-semibold text-rose-700">Danger zone</h2>
          <p className="mt-1 text-sm text-slate-500">
            Remove all transactions and budgets. This cannot be undone.
          </p>
          <button
            onClick={() => setConfirmingClear(true)}
            className="mt-3 rounded-lg border border-rose-200 px-4 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50"
          >
            Clear all data
          </button>
        </section>
      </div>

      <ConfirmDialog
        open={confirmingClear}
        title="Clear all data"
        message="All transactions and budgets will be permanently deleted."
        confirmLabel="Clear everything"
        onConfirm={() => {
          dispatch({ type: 'CLEAR_ALL' })
          setConfirmingClear(false)
          setMessage({ text: 'All data cleared' })
        }}
        onCancel={() => setConfirmingClear(false)}
      />
    </div>
  )
}
