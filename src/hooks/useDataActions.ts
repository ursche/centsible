import { useMutation, useQueryClient } from '@tanstack/react-query'
import { clearData, exportData, importData } from '../lib/api/data'
import type { DataExport } from '../lib/api/data'

export function useExportData() {
  return useMutation({
    mutationFn: () => exportData(),
  })
}

export function useImportData() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: DataExport) => importData(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      queryClient.invalidateQueries({ queryKey: ['budgets'] })
      queryClient.invalidateQueries({ queryKey: ['settings'] })
      queryClient.invalidateQueries({ queryKey: ['reports'] })
    },
  })
}

export function useClearData() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => clearData(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      queryClient.invalidateQueries({ queryKey: ['budgets'] })
      queryClient.invalidateQueries({ queryKey: ['settings'] })
      queryClient.invalidateQueries({ queryKey: ['reports'] })
    },
  })
}
