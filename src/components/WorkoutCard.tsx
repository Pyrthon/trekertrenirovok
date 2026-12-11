import type { Workout } from '../types/workout'
import { formatDate } from '../utils/workoutStats'
import CategoryBadge from './CategoryBadge'
import Difficulty from './Difficulty'
import StatusBadge from './StatusBadge'

interface WorkoutCardProps {
  workout: Workout
}

export default function WorkoutCard({ workout }: WorkoutCardProps) {
  return (
    <article className="workout">
      <header className="workout__head">
        <h3 className="workout__title">
          {workout.title}
          {workout.isFavorite && (
            <span className="workout__star" title="Избранная тренировка">
              ★
            </span>
          )}
        </h3>
        <div className="workout__badges">
          <StatusBadge status={workout.status} />
          <CategoryBadge category={workout.category} />
        </div>
      </header>

      <p className="workout__description">{workout.description}</p>

      <dl className="workout-numbers">
        <div className="workout-numbers__item">
          <dt>Дата</dt>
          <dd>{formatDate(workout.date)}</dd>
        </div>
        <div className="workout-numbers__item">
          <dt>Длительность</dt>
          <dd>{workout.durationMinutes} мин</dd>
        </div>
        <div className="workout-numbers__item">
          <dt>Калории</dt>
          <dd>{workout.calories} ккал</dd>
        </div>
        <div className="workout-numbers__item">
          <dt>Сложность</dt>
          <dd>
            <Difficulty value={workout.difficulty} />
          </dd>
        </div>
      </dl>

      <p className="workout__location">{workout.location}</p>
    </article>
  )
}
