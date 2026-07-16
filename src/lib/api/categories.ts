import { apiClient } from './client'
import type { Category } from '../../types'

export function getCategories() {
  return apiClient.get<Category[]>('/categories').then((res) => res.data)
}
