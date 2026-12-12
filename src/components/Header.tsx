import { NavLink } from 'react-router-dom'

interface HeaderItem {
  label: string
  to: string
}

const ITEMS: HeaderItem[] = [
  { label: 'Главная', to: '/' },
  { label: 'Тренировки', to: '/workouts' },
  { label: 'План', to: '/plan' },
  { label: 'Статистика', to: '/stats' },
]

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <NavLink className="header__brand" to="/">
          <span className="header__mark" aria-hidden="true">
            ТР
          </span>
          <span className="header__name">Трекер тренировок</span>
        </NavLink>
        <nav className="header__nav" aria-label="Основная навигация">
          {ITEMS.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                isActive ? 'header__link header__link--active' : 'header__link'
              }
              to={item.to}
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
