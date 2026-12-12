import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading'
import CategoryStats from '../components/CategoryStats'
import Loading from '../components/Loading'
import ErrorMessage from '../components/ErrorMessage'
import { useWorkoutData } from '../context/WorkoutDataContext'
import {
  averageDifficulty,
  completedPerWeek,
  isCompleted,
  pluralize,
  statsByCategory,
  totalCalories,
  totalMinutes,
} from '../utils/workoutStats'

const TODAY = '2026-09-01'
const WEEKS = 4

export default function StatisticsPage() {
  const { workouts, isLoading, error, reload } = useWorkoutData()

  const summary = useMemo(() => {
    const completed = workouts.filter(isCompleted)

    return {
      total: workouts.length,
      completed: completed.length,
      minutes: totalMinutes(workouts),
      calories: totalCalories(workouts),
      difficulty: averageDifficulty(workouts),
      skipped: workouts.filter((w) => w.status === 'skipped').length,
    }
  }, [workouts])

  const categoryStats = useMemo(() => statsByCategory(workouts), [workouts])
  const maxCategoryMinutes = useMemo(
    () => Math.max(...categoryStats.map((stat) => stat.minutes), 1),
    [categoryStats],
  )

  const weeks = useMemo(
    () => completedPerWeek(workouts, TODAY, WEEKS),
    [workouts],
  )
  const maxWeekSessions = useMemo(
    () => Math.max(...weeks.map((week) => week.sessions), 1),
    [weeks],
  )

  const skippedShare =
    summary.total === 0
      ? 0
      : Math.round((summary.skipped / summary.total) * 100)

  if (isLoading) {
    return (
      <>
        <PageHeading
          eyebrow="Раздел приложения"
          title="Статистика"
          lead="Расчётные показатели по дневнику: время, калории, сложность и история прогресса по неделям."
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
          title="Статистика"
          lead="Расчётные показатели по дневнику: время, калории, сложность и история прогресса по неделям."
        />
        <ErrorMessage message={error} onRetry={reload} />
      </>
    )
  }

  return (
    <>
      <PageHeading
        eyebrow="Раздел приложения"
        title="Статистика"
        lead="Расчётные показатели по дневнику: суммарное время и калории, средняя сложность, распределение по категориям, выполненные тренировки по неделям и доля пропущенных занятий."
      />

      <div className="stats-grid">
        <article className="stat-card">
          <span className="stat-card__label">Суммарное время</span>
          <strong className="stat-card__value">{summary.minutes}</strong>
          <span className="stat-card__hint">
            {pluralize(summary.minutes, ['минута', 'минуты', 'минут'])} в зале
          </span>
        </article>
        <article className="stat-card">
          <span className="stat-card__label">Сожжённые калории</span>
          <strong className="stat-card__value">{summary.calories}</strong>
          <span className="stat-card__hint">по всем записям дневника</span>
        </article>
        <article className="stat-card">
          <span className="stat-card__label">Средняя сложность</span>
          <strong className="stat-card__value">
            {summary.difficulty.toFixed(1)}
          </strong>
          <span className="stat-card__hint">из 5 по выполненным тренировкам</span>
        </article>
        <article className="stat-card">
          <span className="stat-card__label">Выполнено тренировок</span>
          <strong className="stat-card__value">{summary.completed}</strong>
          <span className="stat-card__hint">
            из {summary.total}{' '}
            {pluralize(summary.total, ['записи', 'записей', 'записей'])}
          </span>
        </article>
        <article className="stat-card">
          <span className="stat-card__label">Доля пропущенных</span>
          <strong className="stat-card__value">{skippedShare}%</strong>
          <span className="stat-card__hint">
            пропущено {summary.skipped}{' '}
            {pluralize(summary.skipped, ['занятие', 'занятия', 'занятий'])}
          </span>
        </article>
      </div>

      <div className="layout">
        <main className="panel panel--main">
          <h2 className="panel__title">Выполнено по неделям</h2>
          <ul className="trend">
            {weeks.map((week) => (
              <li className="trend__item" key={week.week}>
                <span className="trend__label">{week.week}</span>
                <span className="trend__bar">
                  <span
                    className="bar-fill"
                    style={{ width: `${(week.sessions / maxWeekSessions) * 100}%` }}
                  />
                </span>
                <span className="trend__value">
                  {week.sessions}{' '}
                  {pluralize(week.sessions, [
                    'тренировка',
                    'тренировки',
                    'тренировок',
                  ])}
                </span>
              </li>
            ))}
          </ul>

          <p className="page-note">
            Вернуться к сводке можно на{' '}
            <Link to="/">главной странице</Link>.
          </p>
        </main>

        <aside className="side">
          <CategoryStats stats={categoryStats} maxMinutes={maxCategoryMinutes} />
        </aside>
      </div>
    </>
  )
}
