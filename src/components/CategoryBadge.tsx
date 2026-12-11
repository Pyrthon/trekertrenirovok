import type { WorkoutCategory } from '../types/workout'

export default function CategoryBadge({ category }: { category: WorkoutCategory }) {
  return <span className="badge badge--category">{category}</span>
}
