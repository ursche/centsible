import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useTransaction } from '../hooks/useTransactions'
import { useDeleteTransaction, useUpdateTransaction } from '../hooks/useTransactionMutations'
import TransactionForm from '../components/TransactionForm'
import type { TransactionFormValues } from '../components/TransactionForm'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import LoadingState from '../components/LoadingState'
import ErrorState from '../components/ErrorState'
import { getErrorMessage, getFieldErrors } from '../lib/api/errors'

export default function TransactionEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)
  const [generalError, setGeneralError] = useState<string | null>(null)

  const transactionQuery = useTransaction(id)
  const updateTransaction = useUpdateTransaction()
  const deleteTransaction = useDeleteTransaction()

  if (transactionQuery.isPending) {
    return <LoadingState />
  }

  if (transactionQuery.isError) {
    const status = (transactionQuery.error as { response?: { status?: number } })?.response?.status
    if (status === 404) {
      return (
        <EmptyState title="Transaction not found">
          It may have been deleted. Go back to the transactions list.
        </EmptyState>
      )
    }
    return (
      <ErrorState
        message={getErrorMessage(transactionQuery.error)}
        onRetry={() => transactionQuery.refetch()}
      />
    )
  }

  const transaction = transactionQuery.data

  function handleSubmit(values: TransactionFormValues) {
    if (!transaction) return
    setGeneralError(null)
    updateTransaction.mutate(
      { id: transaction.id, payload: values },
      {
        onSuccess: () => navigate('/transactions'),
        onError: (error) => {
          const fieldErrors = getFieldErrors(error)
          if (!fieldErrors) setGeneralError(getErrorMessage(error))
        },
      },
    )
  }

  function handleDelete() {
    if (!transaction) return
    deleteTransaction.mutate(transaction.id, {
      onSuccess: () => navigate('/transactions'),
      onError: (error) => setGeneralError(getErrorMessage(error)),
    })
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Edit transaction</h1>
        <button
          onClick={() => setConfirming(true)}
          className="rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-medium text-rose-600 hover:bg-rose-50"
        >
          Delete
        </button>
      </div>
      {generalError && (
        <p className="mt-4 rounded-lg bg-rose-50 px-4 py-2 text-sm text-rose-700">{generalError}</p>
      )}
      <div className="mt-6">
        <TransactionForm
          initial={transaction}
          submitLabel="Save changes"
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
          serverErrors={getFieldErrors(updateTransaction.error)}
          isSubmitting={updateTransaction.isPending}
        />
      </div>
      <ConfirmDialog
        open={confirming}
        title="Delete transaction"
        message={`Delete "${transaction?.description}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setConfirming(false)}
      />
    </div>
  )
}
