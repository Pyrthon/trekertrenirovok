import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import HomePage from './pages/HomePage'
import WorkoutsPage from './pages/WorkoutsPage'
import WorkoutDetailsPage from './pages/WorkoutDetailsPage'
import WorkoutFormPage from './pages/WorkoutFormPage'
import StatisticsPage from './pages/StatisticsPage'
import PlanPage from './pages/PlanPage'
import NotFoundPage from './pages/NotFoundPage'
import { WorkoutDataProvider } from './context/WorkoutDataProvider'
import './App.css'

// GitHub Pages отдаёт 404.html для любого вложенного маршрута.
// Путь сохраняется в query-параметре и восстанавливается до инициализации
// BrowserRouter, иначе роутер успевает прочитать неверный адрес.
const savedPath = new URLSearchParams(window.location.search).get('__path')
if (savedPath) {
  window.history.replaceState(null, '', savedPath)
}

function App() {
  return (
    <BrowserRouter basename="/trekertrenirovok">
      <WorkoutDataProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/workouts" element={<WorkoutsPage />} />
            <Route path="/workouts/new" element={<WorkoutFormPage mode="create" />} />
            <Route path="/workouts/:id/edit" element={<WorkoutFormPage mode="edit" />} />
            <Route path="/workouts/:id" element={<WorkoutDetailsPage />} />
            <Route path="/stats" element={<StatisticsPage />} />
            <Route path="/plan" element={<PlanPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </WorkoutDataProvider>
    </BrowserRouter>
  )
}

export default App
