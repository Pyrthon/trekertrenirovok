import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import SectionPage from '../components/SectionPage'
import { WORKOUT_CATEGORIES, WORKOUT_STATUSES } from '../types/workout'
import { STATUS_LABELS } from '../utils/workoutStats'
import type { WorkoutCategory, WorkoutStatus } from '../types/workout'
import { useWorkoutData } from '../context/WorkoutDataContext'
import type { Workout } from '../types/workout'

const EMPTY = {
  title: '',
  description: '',
  category: 'Силовая' as WorkoutCategory,
  status: 'planned' as WorkoutStatus,
  durationMinutes: 45,
  calories: 300,
  difficulty: 3,
  location: '',
}

export default function WorkoutFormPage({ mode }: { mode: 'create' | 'edit' }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { workouts, addWorkout, updateWorkout } = useWorkoutData()
  const existing = mode === 'edit' ? workouts.find((w) => w.id === id) : undefined
  const [form, setForm] = useState(() =>
    existing
      ? {
          title: existing.title,
          description: existing.description,
          category: existing.category,
          status: existing.status,
          durationMinutes: existing.durationMinutes,
          calories: existing.calories,
          difficulty: existing.difficulty,
          location: existing.location,
        }
      : EMPTY,
  )

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.title.trim()) return
    if (mode === 'edit' && existing) {
      updateWorkout(existing.id, {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        status: form.status,
        durationMinutes: form.durationMinutes,
        calories: form.calories,
        difficulty: Number(form.difficulty) as Workout['difficulty'],
        location: form.location.trim(),
      })
      navigate(`/workouts/${existing.id}`)
      return
    }
    addWorkout({
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      status: form.status,
      durationMinutes: form.durationMinutes,
      calories: form.calories,
      difficulty: Number(form.difficulty) as Workout['difficulty'],
      date: new Date().toISOString().slice(0, 10),
      isFavorite: false,
      location: form.location.trim(),
    })
    navigate('/workouts')
  }

  return (
    <SectionPage
      eyebrow={mode === 'create' ? 'Новая запись' : 'Редактирование'}
      title={mode === 'create' ? 'Создание тренировки' : 'Изменение тренировки'}
      lead={
        mode === 'create'
          ? 'Заполните форму, чтобы добавить тренировку в журнал.'
          : 'Измените данные тренировки и сохраните изменения.'
      }
    >
      <form className="form" onSubmit={handleSubmit}>
        <label className="form__field">
          <span className="form__label">Название</span>
          <input
            className="form__input"
            value={form.title}
            onChange={(e) => set('title', e.target.value)}
            placeholder="Например, жим лёжа"
          />
        </label>

        <label className="form__field">
          <span className="form__label">Описание</span>
          <textarea
            className="form__textarea"
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            placeholder="Кратко о тренировке"
          />
        </label>

        <div className="form__row">
          <label className="form__field">
            <span className="form__label">Категория</span>
            <select
              className="form__select"
              value={form.category}
              onChange={(e) => set('category', e.target.value as WorkoutCategory)}
            >
              {WORKOUT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="form__field">
            <span className="form__label">Статус</span>
            <select
              className="form__select"
              value={form.status}
              onChange={(e) => set('status', e.target.value as WorkoutStatus)}
            >
              {WORKOUT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {STATUS_LABELS[s]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="form__row">
          <label className="form__field">
            <span className="form__label">Длительность, мин</span>
            <input
              className="form__input"
              type="number"
              min={1}
              value={form.durationMinutes}
              onChange={(e) => set('durationMinutes', Number(e.target.value))}
            />
          </label>

          <label className="form__field">
            <span className="form__label">Калории</span>
            <input
              className="form__input"
              type="number"
              min={0}
              value={form.calories}
              onChange={(e) => set('calories', Number(e.target.value))}
            />
          </label>

          <label className="form__field">
            <span className="form__label">Сложность</span>
            <input
              className="form__input"
              type="number"
              min={1}
              max={5}
              value={form.difficulty}
              onChange={(e) => set('difficulty', Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
            />
          </label>
        </div>

        <label className="form__field">
          <span className="form__label">Место</span>
          <input
            className="form__input"
            value={form.location}
            onChange={(e) => set('location', e.target.value)}
            placeholder="Зал, стадион, бассейн"
          />
        </label>

        <div className="form__actions">
          <button className="button button--primary" type="submit">
            {mode === 'create' ? 'Добавить тренировку' : 'Сохранить изменения'}
          </button>
          <Link className="button" to="/workouts">
            Отмена
          </Link>
        </div>
      </form>
    </SectionPage>
  )
}

