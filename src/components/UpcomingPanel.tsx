import { pluralize } from '../utils/workoutStats'
import type { Workout } from '../types/workout'

interface Props {
  items: { workout: Workout; days: number }[]
}

export default function UpcomingPanel({ items }: Props) {
  return (
    <section className="panel">
      <h2 className="panel__title">Ближайшие 7 дней</h2>
      {items.length === 0 ? (
        <p className="empty__hint">Запланированных тренировок нет.</p>
      ) : (
        <ul className="plain-list">
          {items.map(({ workout, days }) => (
            <li key={workout.id}>
              <span>{workout.title}</span>
              <span className="badge badge--planned">
                {days === 0
                  ? 'сегодня'
                  : days === 1
                    ? 'завтра'
                    : `через ${days} ${pluralize(days, ['день', 'дня', 'дней'])}`}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
