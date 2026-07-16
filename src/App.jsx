import React from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import PatientCreatePage from './pages/PatientCreatePage'
import PatientDetailPage from './pages/PatientDetailPage'
import PatientListPage from './pages/PatientListPage'
import RegisterPage from './pages/RegisterPage'
import AdmissionsPage from './pages/AdmissionsPage'
import BedsPage from './pages/BedsPage'

const PrivateRoute = ({ children }) =>
  localStorage.getItem('token') ? children : <Navigate to="/login" replace />

function AppRoutes() {
  const navigate = useNavigate()
  const [dark, setDark] = React.useState(() => localStorage.getItem('theme') === 'dark')

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  const onLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  const pageProps = { dark, setDark, onLogout }

  return (
    <Routes>
      <Route path="/landing" element={<LandingPage {...pageProps} />} />
      <Route path="/login" element={<LoginPage {...pageProps} />} />
      <Route path="/register" element={<RegisterPage {...pageProps} />} />
      <Route path="/dashboard" element={<PrivateRoute><DashboardPage {...pageProps} /></PrivateRoute>} />
      <Route path="/patient-create" element={<PrivateRoute><PatientCreatePage {...pageProps} /></PrivateRoute>} />
      <Route path="/patient-detail" element={<PrivateRoute><PatientDetailPage {...pageProps} /></PrivateRoute>} />
      <Route path="/patient-list" element={<PrivateRoute><PatientListPage {...pageProps} /></PrivateRoute>} />
      <Route path="/" element={<LandingPage {...pageProps} />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
