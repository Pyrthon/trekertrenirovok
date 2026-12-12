import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import CategoryBadge from '../components/CategoryBadge'
import StatusBadge from '../components/StatusBadge'
import Difficulty from '../components/Difficulty'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'
import { useWorkoutData } from '../context/WorkoutDataContext'
import { formatDate } from '../utils/workoutStats'

export default function WorkoutDetailsPage() {
  const { id } = useParams()
  const { workouts, isLoading, error, reload } = useWorkoutData()

  const workout = useMemo(
    () => workouts.find((item) => item.id === id),
    [workouts, id],
  )

  if (isLoading) {
    return (
      <>
        <PageHeading
          eyebrow="Карточка записи"
          title="Тренировка"
          lead="Подробная информация о выбранной тренировке из дневника."
        />
        <Loading message="Загрузка..." />
      </>
    )
  }

  if (error !== null) {
    return (
      <>
        <PageHeading
          eyebrow="Карточка записи"
          title="Тренировка"
          lead="Подробная информация о выбранной тренировке из дневника."
        />
        <ErrorMessage message={error} onRetry={reload} />
      </>
    )
  }

  if (workout === undefined) {
    return (
      <>
        <PageHeading
          eyebrow="Карточка записи"
          title="Тренировка не найдена"
          lead="Запись с таким идентификатором отсутствует в дневнике."
        />
        <EmptyState
          title="Ничего не найдено"
          hint="Вернитесь в журнал и выберите существующую тренировку."
        />
        <p className="page-note">
          <Link to="/workouts">Вернуться к списку тренировок</Link>
        </p>
      </>
    )
  }

  const caloriesPerMinute = Math.round(workout.calories / workout.durationMinutes)

  return (
    <>
      <PageHeading
        eyebrow="Карточка записи"
        title={workout.title}
        lead={workout.description}
      />

      <main className="panel">
        <div className="detail-head">
          <div className="detail-head__badges">
            <StatusBadge status={workout.status} />
            <CategoryBadge category={workout.category} />
            {workout.isFavorite && (
              <span className="badge badge--favorite" title="В избранном">
                ★ Избранное
              </span>
            )}
          </div>
          <Difficulty value={workout.difficulty} />
        </div>

        <dl className="detail-grid">
          <div className="detail-grid__item">
            <dt>Дата</dt>
            <dd>{formatDate(workout.date)}</dd>
          </div>
          <div className="detail-grid__item">
            <dt>Длительность</dt>
            <dd>{workout.durationMinutes} мин</dd>
          </div>
          <div className="detail-grid__item">
            <dt>Калории</dt>
            <dd>{workout.calories} ккал</dd>
          </div>
          <div className="detail-grid__item">
            <dt>Темп</dt>
            <dd>{caloriesPerMinute} ккал/мин</dd>
          </div>
          <div className="detail-grid__item">
            <dt>Сложность</dt>
            <dd>{workout.difficulty} из 5</dd>
          </div>
          <div className="detail-grid__item">
            <dt>Место</dt>
            <dd>{workout.location}</dd>
          </div>
        </dl>

        <div className="detail-actions">
          <Link className="button" to={`/workouts/${workout.id}/edit`}>
            Изменить
          </Link>
          <Link className="button button--ghost" to="/workouts">
            К списку
          </Link>
        </div>
      </main>
    </>
  )
}
