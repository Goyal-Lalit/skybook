import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import AddFlight from './pages/AddFlight'
import EditFlight from './pages/EditFlight'   // 👈 NEW
import Booking from './pages/Booking'
import Ticket from './pages/Ticket'
import NavBar from './components/NavBar'
import { supabase } from './supabaseClient'
import ProtectedRoute from './components/ProtectedRoute'

export default function App() {
  const [session, setSession] = useState(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  return (
    <div className="min-h-screen">
      <NavBar session={session} />
      <div className="container mx-auto p-4">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected user routes */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute session={session}>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/flights/:id/book"
            element={
              <ProtectedRoute session={session}>
                <Booking />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ticket/:id"
            element={
              <ProtectedRoute session={session}>
                <Ticket />
              </ProtectedRoute>
            }
          />

          {/* Admin routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute session={session} adminRequired={true}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-flight"
            element={
              <ProtectedRoute session={session} adminRequired={true}>
                <AddFlight />
              </ProtectedRoute>
            }
          />

          <Route
            path="/edit-flight/:id"  
            element={
              <ProtectedRoute session={session} adminRequired={true}>
                <EditFlight />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </div>
  )
}
