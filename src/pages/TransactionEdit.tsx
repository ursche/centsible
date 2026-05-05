import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import TransactionForm from '../components/TransactionForm'
import type { TransactionFormValues } from '../components/TransactionForm'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'

export default function TransactionEdit() {
  const { id } = useParams()
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)

  const transaction = state.transactions.find((t) => t.id === id)

  if (!transaction) {
    return (
      <EmptyState title="Transaction not found">
        It may have been deleted. Go back to the transactions list.
      </EmptyState>
    )
  }

  function handleSubmit(values: TransactionFormValues) {
    dispatch({
      type: 'UPDATE_TRANSACTION',
      transaction: { ...transaction!, ...values },
    })
    navigate('/transactions')
  }

  function handleDelete() {
    dispatch({ type: 'DELETE_TRANSACTION', id: transaction!.id })
    navigate('/transactions')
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
      <div className="mt-6">
        <TransactionForm
          initial={transaction}
          submitLabel="Save changes"
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
        />
      </div>
      <ConfirmDialog
        open={confirming}
        title="Delete transaction"
        message={`Delete "${transaction.description}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setConfirming(false)}
      />
    </div>
  )
}
