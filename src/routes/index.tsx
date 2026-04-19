import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import PageWrapper from '../components/layout/PageWrapper'
import LoginPage from '../pages/auth/LoginPage'
import RegisterPage from '../pages/auth/RegisterPage'
import JobListPage from '../pages/jobs/JobListPage'
import JobDetailPage from '../pages/jobs/JobDetailPage'
import JobApplyPage from '../pages/jobs/JobApplyPage'
import SavedJobsPage from '../pages/jobs/SavedJobsPage'
import DashboardPage from '../pages/student/DashboardPage'
import ProfilePage from '../pages/student/ProfilePage'
import MyApplicationsPage from '../pages/student/MyApplicationsPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return null
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PageWrapper />}>
        <Route index element={<Navigate to="/jobs" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/jobs" element={<JobListPage />} />
        <Route path="/jobs/:id" element={<JobDetailPage />} />
        <Route path="/saved" element={<SavedJobsPage />} />
        <Route
          path="/jobs/:id/apply"
          element={<ProtectedRoute><JobApplyPage /></ProtectedRoute>}
        />
        <Route
          path="/dashboard"
          element={<ProtectedRoute><DashboardPage /></ProtectedRoute>}
        />
        <Route
          path="/profile"
          element={<ProtectedRoute><ProfilePage /></ProtectedRoute>}
        />
        <Route
          path="/applications"
          element={<ProtectedRoute><MyApplicationsPage /></ProtectedRoute>}
        />
        <Route path="*" element={<Navigate to="/jobs" replace />} />
      </Route>
    </Routes>
  )
}
