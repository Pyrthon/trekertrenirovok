import { createContext, useContext } from 'react'
import type { Workout } from '../types/workout'

export interface WorkoutDataValue {
  workouts: Workout[]
  isLoading: boolean
  error: string | null
  reload: () => void
  addWorkout: (workout: Omit<Workout, 'id'>) => Workout
  updateWorkout: (id: string, changes: Partial<Workout>) => void
  removeWorkout: (id: string) => void
  toggleFavorite: (id: string) => void
  setStatus: (id: string, status: Workout['status']) => void
}

export const WorkoutDataContext = createContext<WorkoutDataValue | null>(null)

export function useWorkoutData(): WorkoutDataValue {
  const value = useContext(WorkoutDataContext)

  if (value === null) {
    throw new Error('useWorkoutData используется вне WorkoutDataProvider')
  }

  return value
}
