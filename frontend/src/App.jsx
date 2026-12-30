import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'
import Signup from './components/Signup'
import StandardUserPage from './components/StandardUserPage'
import GuestUserPage from './components/GuestUserPage'
import { rolesFor } from './config/roles'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route path="/signup" element={<Signup />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={rolesFor('/dashboard')}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/guest-info"
          element={
            <ProtectedRoute allowedRoles={rolesFor('/guest-info')}>
              <GuestUserPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/standard-info"
          element={
            <ProtectedRoute allowedRoles={rolesFor('/standard-info')}>
              <StandardUserPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App