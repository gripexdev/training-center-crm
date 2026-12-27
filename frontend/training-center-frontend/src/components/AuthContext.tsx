import React, { createContext, useContext, useState, useEffect } from 'react'

type UserRole = 'ADMIN' | 'TRAINER' | 'TRAINEE' | 'MANAGER' | 'RECEPTIONIST' | 'ACCOUNTANT' | 'STUDENT' | 'LEAD'

interface AuthContextType {
  token: string | null
  isAuthenticated: boolean
  userRole: UserRole | null
  userEmail: string | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
  checkAuth: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token')
    }
    return null
  })
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [userRole, setUserRole] = useState<UserRole | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)

  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    if (storedToken) {
      setToken(storedToken)
      setIsAuthenticated(true)
      // Try to restore user role from localStorage or API
      const storedRole = localStorage.getItem('userRole') as UserRole | null
      const storedEmail = localStorage.getItem('userEmail')
      if (storedRole) {
        setUserRole(storedRole)
      }
      if (storedEmail) {
        setUserEmail(storedEmail)
      }
    } else {
      setIsAuthenticated(false)
    }
  }, [])

  const login = async (username: string, password: string) => {
    const response = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password })
    })
    const data = await response.json()

    if (response.ok) {
      setToken(data.token)
      setIsAuthenticated(true)
      setUserRole(data.role as UserRole)
      setUserEmail(data.email)
      localStorage.setItem('token', data.token)
      localStorage.setItem('userRole', data.role)
      localStorage.setItem('userEmail', data.email)
    } else {
      throw new Error(data.error || 'Login failed')
    }
  }

  const logout = () => {
    setToken(null)
    setIsAuthenticated(false)
    setUserRole(null)
    setUserEmail(null)
    localStorage.removeItem('token')
    localStorage.removeItem('userRole')
    localStorage.removeItem('userEmail')
  }

  const checkAuth = async () => {
    const storedToken = localStorage.getItem('token')
    if (!storedToken) {
      setIsAuthenticated(false)
      return
    }

    try {
      const response = await fetch('http://localhost:8080/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${storedToken}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setIsAuthenticated(true)
        setUserRole(data.role as UserRole)
        setUserEmail(data.email)
      } else {
        logout()
      }
    } catch (error) {
      logout()
    }
  }

  return (
    <AuthContext.Provider value={{ token, isAuthenticated, userRole, userEmail, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}