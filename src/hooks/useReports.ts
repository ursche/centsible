import { useQuery } from '@tanstack/react-query'
import { getByCategoryReport, getMonthlyTrend, getSummary } from '../lib/api/reports'

export function useSummary(month?: string) {
  return useQuery({
    queryKey: ['reports', 'summary', month],
    queryFn: () => getSummary(month),
  })
}

export function useByCategoryReport(month?: string) {
  return useQuery({
    queryKey: ['reports', 'by-category', month],
    queryFn: () => getByCategoryReport(month),
  })
}

export function useMonthlyTrend(months?: number) {
  return useQuery({
    queryKey: ['reports', 'monthly-trend', months],
    queryFn: () => getMonthlyTrend(months),
  })
}
