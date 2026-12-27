import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

interface ProtectedRouteProps {
  children: React.ReactNode
  role?: 'ADMIN' | 'TRAINER' | 'TRAINEE' | 'MANAGER' | 'RECEPTIONIST' | 'ACCOUNTANT' | 'STUDENT' | 'LEAD'
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, role }) => {
  const { isAuthenticated, userRole } = useAuth()
  const location = useLocation()

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // If role is specified and user doesn't have the required role
  if (role && userRole !== role) {
    return (
      <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center">
        <div className="bg-white rounded-2xl p-8 border border-[#EAEAEA] shadow-sm text-center">
          <h2 className="text-xl font-bold text-[#111111]">Access Denied</h2>
          <p className="text-[#858585]">You don't have permission to access this page.</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}