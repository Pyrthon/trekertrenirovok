import { Outlet } from 'react-router-dom'
import Header from '../components/Header'

export default function AppLayout() {
  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <Outlet />
      </main>
      <footer className="app__footer">
        <p className="app__footer-text">
          Учебный React-проект · трекер тренировок · данные из mock-источника
        </p>
      </footer>
    </div>
  )
}
