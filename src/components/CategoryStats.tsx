import type { CategoryStat } from '../utils/workoutStats'

interface CategoryStatsProps {
  stats: CategoryStat[]
  maxMinutes: number
}

export default function CategoryStats({ stats, maxMinutes }: CategoryStatsProps) {
  if (stats.length === 0) {
    return (
      <section className="panel">
        <h2 className="panel__title">По категориям</h2>
        <p className="empty__hint">Нет данных для разбивки по категориям.</p>
      </section>
    )
  }

  return (
    <section className="panel">
      <h2 className="panel__title">По категориям</h2>
      <ul className="stats-list">
        {stats.map((stat) => {
          const percent = maxMinutes > 0 ? (stat.minutes / maxMinutes) * 100 : 0

          return (
            <li className="stats-row" key={stat.category}>
              <div className="stats-row__head">
                <span className="stats-row__label">{stat.category}</span>
                <span className="stats-row__value">
                  {stat.count} · {stat.minutes} мин
                </span>
              </div>
              <div className="stats-row__track">
                <div className="stats-row__bar" style={{ width: `${percent}%` }} />
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
