import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import TransactionForm from '../components/TransactionForm'
import type { TransactionFormValues } from '../components/TransactionForm'

export default function TransactionNew() {
  const { dispatch } = useApp()
  const navigate = useNavigate()

  function handleSubmit(values: TransactionFormValues) {
    dispatch({
      type: 'ADD_TRANSACTION',
      transaction: {
        ...values,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      },
    })
    navigate('/transactions')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Add transaction</h1>
      <div className="mt-6">
        <TransactionForm
          submitLabel="Add transaction"
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
        />
      </div>
    </div>
  )
}
