import { apiClient } from './client'
import type { CategoryId } from '../../types'

export interface SummaryReport {
  income: number
  expenses: number
  net: number
  savingsRate: number | null
}

export interface ByCategoryRow {
  category: CategoryId
  amount: number
}

export interface MonthlyTrendRow {
  month: string
  total: number
}

export function getSummary(month?: string) {
  return apiClient
    .get<SummaryReport>('/reports/summary', { params: month ? { month } : {} })
    .then((res) => res.data)
}

export function getByCategoryReport(month?: string) {
  return apiClient
    .get<ByCategoryRow[]>('/reports/by-category', { params: month ? { month } : {} })
    .then((res) => res.data)
}

export function getMonthlyTrend(months?: number) {
  return apiClient
    .get<MonthlyTrendRow[]>('/reports/monthly-trend', { params: months ? { months } : {} })
    .then((res) => res.data)
}
