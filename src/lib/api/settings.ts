import { apiClient } from './client'
import type { Settings } from '../../types'

export function getSettings() {
  return apiClient.get<Settings>('/settings').then((res) => res.data)
}

export function updateSettings(payload: Settings) {
  return apiClient.put<Settings>('/settings', payload).then((res) => res.data)
}
