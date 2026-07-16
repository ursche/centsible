import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { deleteBudget, getBudgets, upsertBudget } from '../lib/api/budgets'
import type { CategoryId } from '../types'

export function useBudgets() {
  return useQuery({
    queryKey: ['budgets'],
    queryFn: getBudgets,
  })
}

export function useUpsertBudget() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ category, limit }: { category: CategoryId; limit: number }) =>
      upsertBudget(category, limit),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budgets'] })
    },
  })
}

export function useDeleteBudget() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (category: CategoryId) => deleteBudget(category),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budgets'] })
    },
  })
}
