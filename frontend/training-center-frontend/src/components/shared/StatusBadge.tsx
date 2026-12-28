import React from 'react'

export type StatusType = 'active' | 'pending' | 'inactive' | 'completed' | 'warning' | 'error' | 'success' | 'enrollment' | 'group' | 'payment' | 'attendance' | 'conference'

export interface StatusBadgeProps {
  status: string
  type?: StatusType
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, type }) => {
  const getStatusClasses = (): string => {
    // Auto-detect type from status string if not provided
    const statusLower = status.toLowerCase()

    if (type) {
      switch (type) {
        case 'active':
        case 'success':
        case 'enrollment':
          return 'bg-emerald-50 text-emerald-700'
        case 'pending':
        case 'warning':
          return 'bg-amber-50 text-amber-700'
        case 'inactive':
        case 'error':
        case 'group':
          return 'bg-rose-50 text-rose-700'
        case 'completed':
        case 'payment':
          return 'bg-emerald-50 text-emerald-700'
        case 'conference':
          return 'bg-blue-50 text-blue-700'
        default:
          return 'bg-gray-50 text-gray-700'
      }
    }

    // Auto-detect from status text
    if (['active', 'completed', 'success'].includes(statusLower)) {
      return 'bg-emerald-50 text-emerald-700'
    }
    if (['pending', 'warning'].includes(statusLower)) {
      return 'bg-amber-50 text-amber-700'
    }
    if (['inactive', 'error', 'failed', 'cancelled'].includes(statusLower)) {
      return 'bg-rose-50 text-rose-700'
    }

    return 'bg-gray-50 text-gray-700'
  }

  const getDotColor = (): string => {
    const classes = getStatusClasses()
    if (classes.includes('emerald')) return 'bg-emerald-500'
    if (classes.includes('amber')) return 'bg-amber-500'
    if (classes.includes('rose')) return 'bg-rose-500'
    return 'bg-gray-500'
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${getStatusClasses()}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${getDotColor()}`}></span>
      {status}
    </span>
  )
}