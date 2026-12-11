import type { WorkoutStatus } from '../types/workout'
import { STATUS_LABELS } from '../utils/workoutStats'

export default function StatusBadge({ status }: { status: WorkoutStatus }) {
  return <span className={`badge badge--${status}`}>{STATUS_LABELS[status]}</span>
}
