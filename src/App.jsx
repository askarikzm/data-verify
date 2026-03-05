import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'
import ProjectsPage from './pages/ProjectsPage'
import ProjectCreatePage from './pages/ProjectCreatePage'
import TaskInterfacePage from './pages/TaskInterfacePage'
import LeaderboardPage from './pages/LeaderboardPage'
import AuditQueuePage from './pages/AuditQueuePage'
import AnalyticsPage from './pages/AnalyticsPage'
import ProfilePage from './pages/ProfilePage'
import ProjectStatsPage from './pages/ProjectStatsPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/create" element={<ProjectCreatePage />} />
          <Route path="projects/:id/stats" element={<ProjectStatsPage />} />
          <Route path="tasks" element={<TaskInterfacePage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="audit" element={<AuditQueuePage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
