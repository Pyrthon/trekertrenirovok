export const WORKOUT_CATEGORIES = [
  'Силовая',
  'Кардио',
  'Растяжка',
  'Функциональная',
  'Плавание',
] as const

export type WorkoutCategory = (typeof WORKOUT_CATEGORIES)[number]

export const WORKOUT_STATUSES = [
  'planned',
  'in-progress',
  'completed',
  'skipped',
] as const

export type WorkoutStatus = (typeof WORKOUT_STATUSES)[number]

export type Intensity = 1 | 2 | 3 | 4 | 5

export interface Workout {
  id: string
  title: string
  description: string
  category: WorkoutCategory
  status: WorkoutStatus
  durationMinutes: number
  calories: number
  difficulty: Intensity
  date: string
  isFavorite: boolean
  location: string
}
