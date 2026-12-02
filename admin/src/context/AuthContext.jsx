import React, { createContext, useContext, useState, useEffect } from 'react'
import { authApi, getToken, setToken, removeToken } from '../api/apiClient.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setAuthToken] = useState(getToken())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function verifySession() {
      const savedToken = getToken()
      if (!savedToken) {
        setIsLoading(false)
        return
      }

      try {
        const res = await authApi.getMe()
        if (res.success && res.user) {
          setUser(res.user)
          setAuthToken(savedToken)
        } else {
          removeToken()
          setUser(null)
          setAuthToken(null)
        }
      } catch (err) {
        console.warn('[Auth Context]: Session verification failed:', err.message)
        removeToken()
        setUser(null)
        setAuthToken(null)
      } finally {
        setIsLoading(false)
      }
    }

    verifySession()

    // Listen for 401 unauthorized events from API client
    const handleUnauthorized = () => {
      setUser(null)
      setAuthToken(null)
      removeToken()
    }

    window.addEventListener('auth:unauthorized', handleUnauthorized)
    return () => {
      window.removeEventListener('auth:unauthorized', handleUnauthorized)
    }
  }, [])

  const login = async (email, password) => {
    const res = await authApi.login(email, password)
    if (res.success && res.token) {
      setToken(res.token)
      setAuthToken(res.token)
      setUser(res.user)
      return res
    }
    throw new Error(res.message || 'Login failed')
  }

  const logout = () => {
    removeToken()
    setAuthToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
