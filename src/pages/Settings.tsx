import { useRef, useState } from 'react'
import { CURRENCIES } from '../lib/money'
import { useSettings, useUpdateSettings } from '../hooks/useSettings'
import { useClearData, useExportData, useImportData } from '../hooks/useDataActions'
import type { DataExport } from '../lib/api/data'
import ConfirmDialog from '../components/ConfirmDialog'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import { getErrorMessage } from '../lib/api/errors'

export default function Settings() {
  const fileInput = useRef<HTMLInputElement>(null)
  const [confirmingClear, setConfirmingClear] = useState(false)
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null)

  const settingsQuery = useSettings()
  const updateSettings = useUpdateSettings()
  const exportData = useExportData()
  const importData = useImportData()
  const clearData = useClearData()

  function handleExport() {
    exportData.mutate(undefined, {
      onSuccess: (data) => {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `centsible-export-${new Date().toISOString().slice(0, 10)}.json`
        a.click()
        URL.revokeObjectURL(url)
        setMessage({ text: 'Data exported' })
      },
      onError: (error) => setMessage({ text: getErrorMessage(error), error: true }),
    })
  }

  async function handleImport(file: File) {
    let parsed: DataExport
    try {
      const raw = JSON.parse(await file.text())
      if (!Array.isArray(raw.transactions) || !Array.isArray(raw.budgets)) {
        throw new Error('bad shape')
      }
      parsed = raw
    } catch {
      setMessage({ text: 'Import failed: not a valid Centsible export file', error: true })
      return
    }

    importData.mutate(parsed, {
      onSuccess: (data) => setMessage({ text: `Imported ${data.transactions.length} transactions` }),
      onError: (error) => setMessage({ text: getErrorMessage(error), error: true }),
    })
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
          {settingsQuery.isPending ? (
            <div className="mt-3">
              <LoadingState />
            </div>
          ) : settingsQuery.isError ? (
            <div className="mt-3">
              <ErrorState
                message={getErrorMessage(settingsQuery.error)}
                onRetry={() => settingsQuery.refetch()}
              />
            </div>
          ) : (
            <select
              value={settingsQuery.data.currency}
              onChange={(e) => updateSettings.mutate({ currency: e.target.value })}
              className="mt-3 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          )}
        </section>

        <section className={cardClass}>
          <h2 className="font-semibold">Backup</h2>
          <p className="mt-1 text-sm text-slate-500">
            Export everything to a JSON file, or restore from a previous export.
          </p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleExport}
              disabled={exportData.isPending}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Export JSON
            </button>
            <button
              onClick={() => fileInput.current?.click()}
              disabled={importData.isPending}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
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
                if (file) handleImport(file)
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
          clearData.mutate(undefined, {
            onSuccess: () => setMessage({ text: 'All data cleared' }),
            onError: (error) => setMessage({ text: getErrorMessage(error), error: true }),
          })
          setConfirmingClear(false)
        }}
        onCancel={() => setConfirmingClear(false)}
      />
    </div>
  )
}
