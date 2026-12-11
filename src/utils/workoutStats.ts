import type { Workout, WorkoutStatus } from '../types/workout'

export const STATUS_LABELS: Record<WorkoutStatus, string> = {
  planned: 'Запланирована',
  'in-progress': 'В процессе',
  completed: 'Выполнена',
  skipped: 'Пропущена',
}

const DAY_IN_MS = 1000 * 60 * 60 * 24

const toTimestamp = (date: string) => new Date(`${date}T00:00:00`).getTime()

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00`)
    .toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
    .replace(/\s*г\.$/, '')

export const pluralize = (count: number, forms: [string, string, string]) => {
  const mod100 = count % 100
  const mod10 = count % 10
  if (mod100 >= 11 && mod100 <= 14) return forms[2]
  if (mod10 === 1) return forms[0]
  if (mod10 >= 2 && mod10 <= 4) return forms[1]
  return forms[2]
}

export const isCompleted = (workout: Workout) => workout.status === 'completed'

export const totalMinutes = (workouts: Workout[]) =>
  workouts.filter(isCompleted).reduce((sum, item) => sum + item.durationMinutes, 0)

export const totalCalories = (workouts: Workout[]) =>
  workouts.filter(isCompleted).reduce((sum, item) => sum + item.calories, 0)

export const averageDifficulty = (workouts: Workout[]) => {
  const completed = workouts.filter(isCompleted)
  if (completed.length === 0) return 0
  const sum = completed.reduce((acc, item) => acc + item.difficulty, 0)
  return sum / completed.length
}

export interface CategoryStat {
  category: string
  count: number
  minutes: number
}

export const statsByCategory = (workouts: Workout[]): CategoryStat[] => {
  const map = new Map<string, CategoryStat>()
  for (const workout of workouts) {
    const current = map.get(workout.category) ?? {
      category: workout.category,
      count: 0,
      minutes: 0,
    }
    const next: CategoryStat = {
      category: current.category,
      count: current.count + 1,
      minutes: current.minutes + workout.durationMinutes,
    }
    map.set(workout.category, next)
  }
  return [...map.values()].sort((a, b) => b.count - a.count)
}

export interface WeekSummary {
  week: string
  sessions: number
  minutes: number
}

export const completedPerWeek = (
  workouts: Workout[],
  referenceDate: string,
  weeks: number,
): WeekSummary[] => {
  const reference = toTimestamp(referenceDate)
  const result: WeekSummary[] = []
  for (let index = weeks - 1; index >= 0; index -= 1) {
    const weekEnd = reference - index * 7 * DAY_IN_MS
    const weekStart = weekEnd - 6 * DAY_IN_MS
    const inWeek = workouts.filter((workout) => {
      const time = toTimestamp(workout.date)
      return isCompleted(workout) && time >= weekStart && time <= weekEnd
    })
    result.push({
      week: formatShortRange(weekStart, weekEnd),
      sessions: inWeek.length,
      minutes: inWeek.reduce((sum, item) => sum + item.durationMinutes, 0),
    })
  }
  return result
}

const formatShortRange = (start: number, end: number) => {
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }
  const formatShort = (time: number) =>
    new Date(time)
      .toLocaleDateString('ru-RU', { ...options, year: '2-digit' })
      .replace(/\s*г\.$/, '')
  return `${formatShort(start)} – ${formatShort(end)}`
}

export const daysUntil = (date: string, referenceDate: string) =>
  Math.round((toTimestamp(date) - toTimestamp(referenceDate)) / DAY_IN_MS)
