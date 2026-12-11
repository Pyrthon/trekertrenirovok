import { useEffect, useMemo, useState } from 'react'
import Header from '../components/Header'
import PageHeading from '../components/PageHeading'
import SummaryCards from '../components/SummaryCards'
import CategoryFilter from '../components/CategoryFilter'
import SearchField from '../components/SearchField'
import WorkoutList from '../components/WorkoutList'
import CategoryStats from '../components/CategoryStats'
import UpcomingPanel from '../components/UpcomingPanel'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import EmptyState from '../components/EmptyState'
import { getWorkoutsMock } from '../mocks/workoutsMock'
import { WORKOUT_CATEGORIES } from '../types/workout'
import type { Workout, WorkoutCategory } from '../types/workout'
import {
  averageDifficulty,
  daysUntil,
  isCompleted,
  pluralize,
  statsByCategory,
  totalCalories,
  totalMinutes,
} from '../utils/workoutStats'

const TODAY = '2026-09-01'
const UPCOMING_LIMIT_DAYS = 7

export default function OverviewPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [category, setCategory] = useState<WorkoutCategory | 'all'>('all')
  const [search, setSearch] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let isActive = true

    getWorkoutsMock()
      .then((data) => {
        if (!isActive) {
          return
        }

        setWorkouts(data)
        setIsLoading(false)
      })
      .catch((reason: unknown) => {
        if (!isActive) {
          return
        }

        setError(
          reason instanceof Error
            ? reason.message
            : 'Не удалось загрузить данные тренировок',
        )
        setIsLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [attempt])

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

  const summary = useMemo(() => {
    const completed = workouts.filter(isCompleted)

    return {
      total: workouts.length,
      completed: completed.length,
      minutes: totalMinutes(workouts),
      calories: totalCalories(workouts),
      difficulty: averageDifficulty(workouts),
    }
  }, [workouts])

  const categoryStats = useMemo(() => statsByCategory(workouts), [workouts])
  const maxCategoryMinutes = useMemo(
    () => Math.max(...categoryStats.map((stat) => stat.minutes), 1),
    [categoryStats],
  )

  const upcoming = useMemo(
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
        .filter((item) => item.days >= 0 && item.days <= UPCOMING_LIMIT_DAYS)
        .sort((a, b) => a.days - b.days),
    [workouts],
  )

  return (
    <div className="app">
      <Header
        appName="Трекер тренировок"
        items={[
          { label: 'Главная', active: true },
          { label: 'Тренировки' },
          { label: 'Статистика' },
        ]}
      />

      <PageHeading
        eyebrow="Учебный React-проект · лабораторная работа №2"
        title="Главная страница трекера тренировок"
        lead="Дневник тренировок: категории, длительность, расход калорий и прогресс. Страница получает данные из mock-источника и показывает состояние загрузки."
      />

      {isLoading && <Loading message="Загрузка..." />}

      {error !== null && !isLoading && (
        <ErrorMessage
          message={error}
          onRetry={() => {
            setError(null)
            setIsLoading(true)
            setAttempt((value) => value + 1)
          }}
        />
      )}

      {!isLoading && error === null && (
        <>
          <SummaryCards
            totalCount={summary.total}
            completedCount={summary.completed}
            totalMinutes={summary.minutes}
            totalCalories={summary.calories}
            averageDifficulty={summary.difficulty}
          />

          <div className="layout">
            <main className="panel panel--main">
              <div className="section-head">
                <h2 className="panel__title">Журнал тренировок</h2>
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
                placeholder="Например, жим или плавание"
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
            </main>

            <aside className="side">
              <CategoryStats
                stats={categoryStats}
                maxMinutes={maxCategoryMinutes}
              />

              <UpcomingPanel items={upcoming} />
            </aside>
          </div>
        </>
      )}
    </div>
  )
}
