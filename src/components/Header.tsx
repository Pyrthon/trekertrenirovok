interface HeaderItem {
  label: string
  active?: boolean
}

interface HeaderProps {
  appName: string
  items: HeaderItem[]
}

export default function Header({ appName, items }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__brand">
          <span className="header__logo" aria-hidden="true">
            ТР
          </span>
          <span className="header__name">{appName}</span>
        </div>

        <nav className="header__nav" aria-label="Основная навигация">
          {items.map((item) => (
            <a
              key={item.label}
              href={`#${item.label.toLowerCase()}`}
              className={item.active ? 'header__link header__link--active' : 'header__link'}
              aria-current={item.active ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
