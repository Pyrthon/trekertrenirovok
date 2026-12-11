import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { mockWorkouts } from './data/mockWorkouts'
import { WORKOUT_CATEGORIES } from './types/workout'
import type { Workout, WorkoutCategory } from './types/workout'
import {
  STATUS_LABELS,
  averageDifficulty,
  completedPerWeek,
  daysUntil,
  formatDate,
  isCompleted,
  pluralize,
  statsByCategory,
  totalCalories,
  totalMinutes,
} from './utils/workoutStats'
import './App.css'

const TODAY = '2026-09-01'
const UPCOMING_LIMIT_DAYS = 7

const TREND = completedPerWeek(mockWorkouts, TODAY, 4)
const MAX_TREND_SESSIONS = Math.max(...TREND.map((week) => week.sessions), 1)

function App() {
  const [category, setCategory] = useState<WorkoutCategory | 'all'>('all')
  const [search, setSearch] = useState('')

  const visibleWorkouts = useMemo(
    () =>
      mockWorkouts.filter((workout) => {
        const matchesCategory =
          category === 'all' || workout.category === category
        const query = search.trim().toLowerCase()
        const matchesSearch =
          query.length === 0 ||
          workout.title.toLowerCase().includes(query) ||
          workout.description.toLowerCase().includes(query)
        return matchesCategory && matchesSearch
      }),
    [category, search],
  )

  const stats = useMemo(() => {
    const completed = visibleWorkouts.filter(isCompleted)
    const byCategory = statsByCategory(completed)
    const maxMinutes = Math.max(...byCategory.map((item) => item.minutes), 1)
    return {
      total: visibleWorkouts.length,
      completed: completed.length,
      minutes: totalMinutes(visibleWorkouts),
      calories: totalCalories(visibleWorkouts),
      difficulty: averageDifficulty(visibleWorkouts),
      byCategory,
      maxMinutes,
      favorite: visibleWorkouts.filter((workout) => workout.isFavorite).length,
    }
  }, [visibleWorkouts])

  const upcoming = useMemo(
    () =>
      mockWorkouts
        .filter((workout) => workout.status === 'planned')
        .map((workout) => ({ workout, days: daysUntil(workout.date, TODAY) }))
        .filter(({ days }) => days >= 0 && days <= UPCOMING_LIMIT_DAYS)
        .sort((a, b) => a.days - b.days),
    [],
  )

  const latestCompleted = useMemo(
    () =>
      [...mockWorkouts]
        .filter(isCompleted)
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 3),
    [],
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSearch('')
  }

  return (
    <div className="app">
      <header className="app-header">
        <p className="eyebrow">Учебный React-проект · лабораторная работа №1</p>
        <h1>Трекер тренировок</h1>
        <p className="subtitle">
          Дневник занятий: категории, длительность, расход калорий и прогресс по
          неделям. Этап 1 — стартовый экран на mock-данных.
        </p>
      </header>

      <section className="summary-grid" aria-label="Сводные показатели">
        <article className="card stat">
          <span className="stat-label">Тренировок в списке</span>
          <strong className="stat-value">{stats.total}</strong>
          <span className="stat-hint">
            {stats.completed}{' '}
            {pluralize(stats.completed, ['выполнена', 'выполнены', 'выполнено'])}
          </span>
        </article>
        <article className="card stat">
          <span className="stat-label">Время в зале</span>
          <strong className="stat-value">{stats.minutes}</strong>
          <span className="stat-hint">
            {pluralize(stats.minutes, ['минута', 'минуты', 'минут'])} суммарно
          </span>
        </article>
        <article className="card stat">
          <span className="stat-label">Калории</span>
          <strong className="stat-value">{stats.calories}</strong>
          <span className="stat-hint">сожжено на выполненных сессиях</span>
        </article>
        <article className="card stat">
          <span className="stat-label">Средняя сложность</span>
          <strong className="stat-value">{stats.difficulty.toFixed(1)}</strong>
          <span className="stat-hint">из 5 по выполненным тренировкам</span>
        </article>
      </section>

      <div className="layout">
        <main className="card workouts">
          <div className="section-head">
            <h2>Журнал тренировок</h2>
            <span className="muted">
              {stats.favorite}{' '}
              {pluralize(stats.favorite, [
                'в избранном',
                'в избранном',
                'в избранном',
              ])}
            </span>
          </div>

          <div className="filters">
            <form onSubmit={handleSubmit} className="search">
              <label htmlFor="search">Поиск по названию и описанию</label>
              <input
                id="search"
                type="search"
                value={search}
                placeholder="Например, жим или плавание"
                onChange={(event) => setSearch(event.target.value)}
              />
            </form>
            <div className="chips" role="group" aria-label="Фильтр по категории">
              <button
                type="button"
                className={category === 'all' ? 'chip active' : 'chip'}
                onClick={() => setCategory('all')}
              >
                Все
              </button>
              {WORKOUT_CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={category === item ? 'chip active' : 'chip'}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {visibleWorkouts.length === 0 ? (
            <p className="empty">
              Ничего не найдено. Измените запрос или выберите другую категорию.
            </p>
          ) : (
            <ul className="workout-list">
              {visibleWorkouts.map((workout) => (
                <WorkoutRow key={workout.id} workout={workout} />
              ))}
            </ul>
          )}
        </main>

        <aside className="side">
          <section className="card" aria-label="Тренировки по категориям">
            <h2>По категориям</h2>
            <ul className="bar-list">
              {stats.byCategory.map((item) => (
                <li key={item.category}>
                  <div className="bar-head">
                    <span>{item.category}</span>
                    <span className="muted">{item.minutes} мин</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${(item.minutes / stats.maxMinutes) * 100}%`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="card" aria-label="Ближайшие тренировки">
            <h2>Ближайшие 7 дней</h2>
            {upcoming.length === 0 ? (
              <p className="empty">Запланированных тренировок нет.</p>
            ) : (
              <ul className="plain-list">
                {upcoming.map(({ workout, days }) => (
                  <li key={workout.id}>
                    <span>{workout.title}</span>
                    <span className="badge">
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

          <section className="card" aria-label="Прогресс по неделям">
            <h2>Выполнено за 4 недели</h2>
          <ol className="trend">
            {TREND.map((week) => (
              <li key={week.week}>
                <span className="trend-value">{week.sessions}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{
                      width: `${(week.sessions / MAX_TREND_SESSIONS) * 100}%`,
                    }}
                  />
                </div>
                <span className="muted">{week.week}</span>
              </li>
            ))}
          </ol>
          </section>
        </aside>
      </div>

      <section className="card" aria-label="Последние выполненные тренировки">
        <h2>Последние выполненные</h2>
        <ul className="plain-list">
          {latestCompleted.map((workout) => (
            <li key={workout.id}>
              <span>
                {workout.title} · {formatDate(workout.date)}
              </span>
              <span className="muted">
                {workout.durationMinutes} мин · {workout.calories} ккал
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function WorkoutRow({ workout }: { workout: Workout }) {
  return (
    <li className="workout-row">
      <div className="workout-main">
        <div className="workout-title">
          <h3>{workout.title}</h3>
          {workout.isFavorite && <span className="star" title="В избранном">★</span>}
        </div>
        <p className="workout-description">{workout.description}</p>
        <div className="meta">
          <span className={`status status-${workout.status}`}>
            {STATUS_LABELS[workout.status]}
          </span>
          <span className="badge">{workout.category}</span>
          <span>{workout.location}</span>
        </div>
      </div>
      <dl className="workout-numbers">
        <div>
          <dt>Дата</dt>
          <dd>{formatDate(workout.date)}</dd>
        </div>
        <div>
          <dt>Длительность</dt>
          <dd>{workout.durationMinutes} мин</dd>
        </div>
        <div>
          <dt>Калории</dt>
          <dd>{workout.calories} ккал</dd>
        </div>
        <div>
          <dt>Сложность</dt>
          <dd>{'●'.repeat(workout.difficulty)}{'○'.repeat(5 - workout.difficulty)}</dd>
        </div>
      </dl>
    </li>
  )
}

export default App
