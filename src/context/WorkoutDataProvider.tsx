import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Workout } from '../types/workout'
import { getWorkoutsMock } from '../mocks/workoutsMock'
import { WorkoutDataContext } from './WorkoutDataContext'

interface WorkoutDataProviderProps {
  children: ReactNode
}

export function WorkoutDataProvider({ children }: WorkoutDataProviderProps) {
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {
    let isActive = true

    getWorkoutsMock()
      .then((data) => {
        if (!isActive) return
        setWorkouts(data)
        setError(null)
      })
      .catch(() => {
        if (!isActive) return
        setError('Не удалось загрузить данные тренировок.')
      })
      .finally(() => {
        if (isActive) setIsLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [])

  const reload = useCallback(() => {
    setIsLoading(true)
    setError(null)
    getWorkoutsMock()
      .then((data) => setWorkouts(data))
      .catch(() => setError('Не удалось загрузить данные тренировок.'))
      .finally(() => setIsLoading(false))
  }, [])

  const addWorkout = useCallback((workout: Omit<Workout, 'id'>) => {
    const created: Workout = {
      ...workout,
      id: `w-${Date.now().toString(36)}`,
    }
    setWorkouts((current) => [created, ...current])
    return created
  }, [])

  const updateWorkout = useCallback((id: string, changes: Partial<Workout>) => {
    setWorkouts((current) =>
      current.map((workout) =>
        workout.id === id ? { ...workout, ...changes } : workout,
      ),
    )
  }, [])

  const removeWorkout = useCallback((id: string) => {
    setWorkouts((current) => current.filter((workout) => workout.id !== id))
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setWorkouts((current) =>
      current.map((workout) =>
        workout.id === id
          ? { ...workout, isFavorite: !workout.isFavorite }
          : workout,
      ),
    )
  }, [])

  const setStatus = useCallback((id: string, status: Workout['status']) => {
    setWorkouts((current) =>
      current.map((workout) =>
        workout.id === id ? { ...workout, status } : workout,
      ),
    )
  }, [])

  const value = useMemo(
    () => ({
      workouts,
      isLoading,
      error,
      reload,
      addWorkout,
      updateWorkout,
      removeWorkout,
      toggleFavorite,
      setStatus,
    }),
    [
      workouts,
      isLoading,
      error,
      reload,
      addWorkout,
      updateWorkout,
      removeWorkout,
      toggleFavorite,
      setStatus,
    ],
  )

  return (
    <WorkoutDataContext.Provider value={value}>
      {children}
    </WorkoutDataContext.Provider>
  )
}
