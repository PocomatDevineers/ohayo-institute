import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

/**
 * PublicRoute - Wrapper component for public routes (like login)
 * Redirects authenticated users to /dashboard
 */
export default function PublicRoute({ children }) {
  const { user, isLoading } = useAuth()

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

  // If already authenticated, redirect to dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  // User is not authenticated, render the public content
  return children
}