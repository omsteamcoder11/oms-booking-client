import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Enquiries from './pages/Enquiries'
import Products from './pages/Products'
import Layout from './components/Layout'
import Bookings from './pages/Bookings'
import Users from './pages/Users'  // ← Add this import at top

import './index.css'

const ADMIN_PASSWORD = 'oms2024admin'

export default function App() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('oms_admin') === 'true')

  const login = (pass) => {
    if (pass === ADMIN_PASSWORD) {
      sessionStorage.setItem('oms_admin', 'true')
      setAuthed(true)
      return true
    }
    return false
  }

  const logout = () => {
    sessionStorage.removeItem('oms_admin')
    setAuthed(false)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={authed ? <Navigate to="/" replace /> : <Login onLogin={login} />} />
        <Route path="/" element={authed ? <Layout onLogout={logout}><Dashboard /></Layout> : <Navigate to="/login" replace />} />
        <Route path="/enquiries" element={authed ? <Layout onLogout={logout}><Enquiries /></Layout> : <Navigate to="/login" replace />} />
        <Route path="/products" element={authed ? <Layout onLogout={logout}><Products /></Layout> : <Navigate to="/login" replace />} />
        <Route path="/bookings" element={authed ? <Layout onLogout={logout}><Bookings /></Layout> : <Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/users" element={authed ? <Layout onLogout={logout}><Users /></Layout> : <Navigate to="/login" replace />} />
      </Routes>

    </BrowserRouter>
  )
}