import type { Category, CategoryId } from '../types'

export function getCategoryFromList(categories: Category[], id: CategoryId): Category | undefined {
  return categories.find((c) => c.id === id)
}
