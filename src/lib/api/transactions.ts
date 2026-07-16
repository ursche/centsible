import { apiClient } from './client'
import type { CategoryId, Transaction, TransactionType } from '../../types'

export interface TransactionFilters {
  category?: CategoryId
  type?: TransactionType
  month?: string
  search?: string
  sort?: 'date' | 'amount'
  order?: 'asc' | 'desc'
}

export interface TransactionPayload {
  type: TransactionType
  amount: number
  category: CategoryId
  date: string
  description: string
  note?: string
}

export function getTransactions(filters: TransactionFilters = {}) {
  return apiClient
    .get<Transaction[]>('/transactions', { params: filters })
    .then((res) => res.data)
}

export function getTransaction(id: string) {
  return apiClient.get<Transaction>(`/transactions/${id}`).then((res) => res.data)
}

export function createTransaction(payload: TransactionPayload) {
  return apiClient.post<Transaction>('/transactions', payload).then((res) => res.data)
}

export function updateTransaction(id: string, payload: Partial<TransactionPayload>) {
  return apiClient.put<Transaction>(`/transactions/${id}`, payload).then((res) => res.data)
}

export function deleteTransaction(id: string) {
  return apiClient.delete(`/transactions/${id}`)
}
