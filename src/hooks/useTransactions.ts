import { useQuery } from '@tanstack/react-query'
import { getTransaction, getTransactions } from '../lib/api/transactions'
import type { TransactionFilters } from '../lib/api/transactions'

export function useTransactions(filters: TransactionFilters = {}) {
  return useQuery({
    queryKey: ['transactions', filters],
    queryFn: () => getTransactions(filters),
  })
}

export function useTransaction(id: string | undefined) {
  return useQuery({
    queryKey: ['transactions', id],
    queryFn: () => getTransaction(id!),
    enabled: !!id,
  })
}
