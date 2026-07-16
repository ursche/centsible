import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCreateTransaction } from '../hooks/useTransactionMutations'
import TransactionForm from '../components/TransactionForm'
import type { TransactionFormValues } from '../components/TransactionForm'
import { getErrorMessage, getFieldErrors } from '../lib/api/errors'

export default function TransactionNew() {
  const navigate = useNavigate()
  const createTransaction = useCreateTransaction()
  const [generalError, setGeneralError] = useState<string | null>(null)

  function handleSubmit(values: TransactionFormValues) {
    setGeneralError(null)
    createTransaction.mutate(values, {
      onSuccess: () => navigate('/transactions'),
      onError: (error) => {
        const fieldErrors = getFieldErrors(error)
        if (!fieldErrors) setGeneralError(getErrorMessage(error))
      },
    })
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Add transaction</h1>
      {generalError && (
        <p className="mt-4 rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-700">{generalError}</p>
      )}
      <div className="mt-6">
        <TransactionForm
          submitLabel="Add transaction"
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
          serverErrors={getFieldErrors(createTransaction.error)}
          isSubmitting={createTransaction.isPending}
        />
      </div>
    </div>
  )
}
