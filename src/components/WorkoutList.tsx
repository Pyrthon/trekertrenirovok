import type { Workout } from '../types/workout'
import WorkoutCard from './WorkoutCard'

interface WorkoutListProps {
  workouts: Workout[]
}

export default function WorkoutList({ workouts }: WorkoutListProps) {
  return (
    <ul className="workout-list">
      {workouts.map((workout) => (
        <li key={workout.id} className="workout-list__item">
          <WorkoutCard workout={workout} />
        </li>
      ))}
    </ul>
  )
}
