import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

export default function ProtectedRoute({ session, children, adminRequired = false }) {
  const [role, setRole] = useState(null)

  useEffect(() => {
    if (session) {
      supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .single()
        .then(({ data }) => setRole(data?.role))
    }
  }, [session])

  if (!session) return <Navigate to="/login" replace />
  if (adminRequired) {
    if (role === null) return <div>Loading...</div>
    if (role !== 'admin') return <Navigate to="/" replace />
  }

  return children
}
