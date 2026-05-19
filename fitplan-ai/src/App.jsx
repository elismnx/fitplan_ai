import { Routes, Route } from 'react-router-dom'
import ProfilePage from './pages/ProfilePage'
import HomePage from './pages/HomePage'
import ResultsPage from './pages/ResultsPage'
import DashboardPage from './pages/DashboardPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ProfilePage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/results" element={<ResultsPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
    </Routes>
  )
}
