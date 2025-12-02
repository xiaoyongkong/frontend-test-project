import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import AppLayout from '@components/layout/AppLayout'
import Dashboard from '@pages/dashboard/Dashboard'
import Missions from '@pages/missions/Missions'
import Collections from '@pages/collections/Collections'
import Labs from '@pages/labs/Labs'
import Login from '@pages/auth/Login'
import { useAuth } from '@state/AuthContext'
import './App.css'

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  return <>{children}</>
}

const App = () => (
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route
      element={
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      }
    >
      <Route path="/" element={<Dashboard />} />
      <Route path="/missions" element={<Missions />} />
      <Route path="/collections" element={<Collections />} />
      <Route path="/labs" element={<Labs />} />
    </Route>
  </Routes>
)

export default App
