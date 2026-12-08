import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

/**
 * ProtectedRoute - Wrapper component that protects routes requiring authentication
 * Redirects unauthenticated users to /login with the intended destination preserved
 */
export default function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuth()
  const location = useLocation()

  // Show loading state while auth is initializing
  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0f172a',
        color: 'white'
      }}>
        <p style={{ fontSize: '16px', fontWeight: '600' }}>Loading Ohayo Institute Admin...</p>
      </div>
    )
  }

  // If not authenticated, redirect to login with the current location as state
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // User is authenticated, render the protected content
  return children
}