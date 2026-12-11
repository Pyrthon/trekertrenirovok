import type { Workout } from '../types/workout'
import { mockWorkouts } from './workoutsData'

export const MOCK_DELAY_MS = 700

/**
 * Имитирует ответ сервера: возвращает Promise, который разрешается
 * списком тренировок через небольшую задержку setTimeout.
 */
export const getWorkoutsMock = (): Promise<Workout[]> =>
  new Promise((resolve) => {
    setTimeout(() => resolve(mockWorkouts), MOCK_DELAY_MS)
  })
