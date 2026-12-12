import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import CategoryBadge from '../components/CategoryBadge'
import StatusBadge from '../components/StatusBadge'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'
import { useWorkoutData } from '../context/WorkoutDataContext'
import { daysUntil, formatDate, pluralize } from '../utils/workoutStats'

const TODAY = '2026-09-01'
const PLAN_LIMIT_DAYS = 21

export default function PlanPage() {
  const { workouts, isLoading, error, reload } = useWorkoutData()

  const plan = useMemo(
    () =>
      workouts
        .filter(
          (workout) =>
            workout.status === 'planned' || workout.status === 'in-progress',
        )
        .map((workout) => ({
          workout,
          days: daysUntil(workout.date, TODAY),
        }))
        .filter((item) => item.days >= 0 && item.days <= PLAN_LIMIT_DAYS)
        .sort((a, b) => a.days - b.days),
    [workouts],
  )

  if (isLoading) {
    return (
      <>
        <PageHeading
          eyebrow="Раздел приложения"
          title="План тренировок"
          lead="Календарный список запланированных тренировок на ближайшие недели."
        />
        <Loading message="Загрузка..." />
      </>
    )
  }

  if (error !== null) {
    return (
      <>
        <PageHeading
          eyebrow="Раздел приложения"
          title="План тренировок"
          lead="Календарный список запланированных тренировок на ближайшие недели."
        />
        <ErrorMessage message={error} onRetry={reload} />
      </>
    )
  }

  return (
    <>
      <PageHeading
        eyebrow="Раздел приложения"
        title="План тренировок"
        lead="Календарный список запланированных тренировок на ближайшие три недели. Здесь видно, что запланировано, а что уже выполнено."
      />

      <main className="panel">
        <div className="section-head">
          <h2 className="panel__title">Ближайшие недели</h2>
          <span className="muted">
            Запланировано {plan.length}{' '}
            {pluralize(plan.length, ['тренировка', 'тренировки', 'тренировок'])}
          </span>
        </div>

        {plan.length === 0 ? (
          <EmptyState
            title="Плана пока нет"
            hint="Добавьте тренировку со статусом «Запланирована», чтобы она появилась в календаре."
          />
        ) : (
          <ul className="plan-list">
            {plan.map(({ workout, days }) => (
              <li className="plan-list__item" key={workout.id}>
                <div className="plan-list__date">
                  <span className="plan-list__day">{formatDate(workout.date)}</span>
                  <span className="plan-list__relative">
                    {days === 0
                      ? 'сегодня'
                      : days === 1
                        ? 'завтра'
                        : `через ${days} ${pluralize(days, ['день', 'дня', 'дней'])}`}
                  </span>
                </div>

                <div className="plan-list__body">
                  <Link
                    className="plan-list__title"
                    to={`/workouts/${workout.id}`}
                  >
                    {workout.title}
                  </Link>
                  <p className="plan-list__meta">
                    {workout.durationMinutes} мин · {workout.location}
                  </p>
                </div>

                <div className="plan-list__badges">
                  <CategoryBadge category={workout.category} />
                  <StatusBadge status={workout.status} />
                </div>
              </li>
            ))}
          </ul>
        )}

        <p className="page-note">
          Запланировать новую тренировку можно на странице{' '}
          <Link to="/workouts/new">«Новая тренировка»</Link>.
        </p>
      </main>
    </>
  )
}
