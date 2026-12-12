import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import SearchField from '../components/SearchField'
import CategoryFilter from '../components/CategoryFilter'
import WorkoutList from '../components/WorkoutList'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'
import { WORKOUT_CATEGORIES } from '../types/workout'
import type { WorkoutCategory } from '../types/workout'
import { useWorkoutData } from '../context/WorkoutDataContext'
import { pluralize } from '../utils/workoutStats'

export default function WorkoutsPage() {
  const { workouts, isLoading, error, reload } = useWorkoutData()
  const [category, setCategory] = useState<WorkoutCategory | 'all'>('all')
  const [search, setSearch] = useState('')

  const visibleWorkouts = useMemo(() => {
    const query = search.trim().toLowerCase()

    return workouts.filter((workout) => {
      const matchesCategory =
        category === 'all' || workout.category === category
      const matchesSearch =
        query.length === 0 ||
        workout.title.toLowerCase().includes(query) ||
        workout.description.toLowerCase().includes(query) ||
        workout.location.toLowerCase().includes(query)

      return matchesCategory && matchesSearch
    })
  }, [workouts, category, search])

  if (isLoading) {
    return (
      <>
        <PageHeading
          eyebrow="Раздел приложения"
          title="Тренировки"
          lead="Полный журнал тренировок: все записи с описанием, длительностью, расходом калорий и оценкой сложности."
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
          title="Тренировки"
          lead="Полный журнал тренировок: все записи с описанием, длительностью, расходом калорий и оценкой сложности."
        />
        <ErrorMessage message={error} onRetry={reload} />
      </>
    )
  }

  return (
    <>
      <PageHeading
        eyebrow="Раздел приложения"
        title="Тренировки"
        lead="Полный журнал тренировок: все записи с описанием, длительностью, расходом калорий и оценкой сложности. Выберите категорию или найдите тренировку по названию."
      />

      <main className="panel">
        <div className="section-head">
          <h2 className="panel__title">Все тренировки</h2>
          <span className="muted">
            Показано {visibleWorkouts.length}{' '}
            {pluralize(visibleWorkouts.length, [
              'запись',
              'записи',
              'записей',
            ])}{' '}
            из {workouts.length}
          </span>
        </div>

        <SearchField
          value={search}
          onChange={setSearch}
          placeholder="Найти тренировку"
        />

        <CategoryFilter
          active={category}
          onChange={setCategory}
          categories={WORKOUT_CATEGORIES}
        />

        {visibleWorkouts.length === 0 ? (
          <EmptyState
            title="Ничего не найдено"
            hint="Измените запрос или выберите другую категорию."
          />
        ) : (
          <WorkoutList workouts={visibleWorkouts} />
        )}

        <p className="page-note">
          Добавить новую запись можно на странице{' '}
          <Link to="/workouts/new">«Новая тренировка»</Link>.
        </p>
      </main>
    </>
  )
}
