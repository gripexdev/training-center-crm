import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'

interface PublicRouteProps {
  children: React.ReactNode
}

export const PublicRoute: React.FC<PublicRouteProps> = ({ children }) => {
  const location = useLocation()
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

  // If authenticated, redirect to dashboard (but not for login page)
  if (token && location.pathname === '/login') {
    return <Navigate to="/" replace state={{ from: location }} />
  }

  // Render children (login page)
  return <>{children}</>
}