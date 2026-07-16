import { apiClient } from './client'
import type { Budget, Settings, Transaction } from '../../types'

export interface DataExport {
  transactions: Transaction[]
  budgets: Budget[]
  settings: Settings
}

export function exportData() {
  return apiClient.get<DataExport>('/data/export').then((res) => res.data)
}

export function importData(payload: DataExport) {
  return apiClient.post<DataExport>('/data/import', payload).then((res) => res.data)
}

export function clearData() {
  return apiClient.delete('/data/clear')
}
