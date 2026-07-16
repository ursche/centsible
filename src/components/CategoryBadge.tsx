import type { CategoryId } from '../types'
import { useCategories } from '../hooks/useCategories'
import { getCategoryFromList } from '../lib/categories'

export default function CategoryBadge({ category }: { category: CategoryId }) {
  const categoriesQuery = useCategories()
  const cat = categoriesQuery.data ? getCategoryFromList(categoriesQuery.data, category) : undefined

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
      {cat && <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />}
      {cat ? cat.label : category}
    </span>
  )
}
