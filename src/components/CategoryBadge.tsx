import type { CategoryId } from '../types'
import { getCategory } from '../types'

export default function CategoryBadge({ category }: { category: CategoryId }) {
  const cat = getCategory(category)
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
      {cat.label}
    </span>
  )
}
