import { apiClient } from './client'
import type { Budget, CategoryId } from '../../types'

export function getBudgets() {
  return apiClient.get<Budget[]>('/budgets').then((res) => res.data)
}

export function upsertBudget(category: CategoryId, limit: number) {
  return apiClient.put<Budget>(`/budgets/${category}`, { limit }).then((res) => res.data)
}

export function deleteBudget(category: CategoryId) {
  return apiClient.delete(`/budgets/${category}`)
}
