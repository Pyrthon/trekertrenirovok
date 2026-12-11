import type { WorkoutCategory } from '../types/workout'
import { WORKOUT_CATEGORIES } from '../types/workout'

interface CategoryFilterProps {
  active: WorkoutCategory | 'all'
  onChange: (value: WorkoutCategory | 'all') => void
  categories?: readonly WorkoutCategory[]
}

export default function CategoryFilter({
  active,
  onChange,
  categories = WORKOUT_CATEGORIES,
}: CategoryFilterProps) {
  return (
    <div className="chips" role="group" aria-label="Фильтр по категории">
      <button
        type="button"
        className={active === 'all' ? 'chip chip--active' : 'chip'}
        onClick={() => onChange('all')}
      >
        Все
      </button>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={active === category ? 'chip chip--active' : 'chip'}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
