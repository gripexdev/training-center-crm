import React from 'react'
import { cn } from '@/lib/utils'

export type StatusType = 'active' | 'pending' | 'inactive' | 'completed' | 'warning' | 'error' | 'success' | 'enrollment' | 'group' | 'payment' | 'attendance' | 'conference'

export interface StatusBadgeProps {
  status: string
  type?: StatusType
  children?: React.ReactNode
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, type, children }) => {
  const getStatusClasses = (): string => {
    const statusLower = status.toLowerCase()

    if (type) {
      switch (type) {
        case 'active':
        case 'success':
        case 'enrollment':
        case 'completed':
        case 'payment':
          return 'bg-success/15 text-success-dark'
        case 'pending':
        case 'warning':
          return 'bg-warning/15 text-warning-dark'
        case 'inactive':
        case 'error':
        case 'group':
          return 'bg-error/15 text-error-dark'
        case 'conference':
          return 'bg-info/15 text-info-dark'
        default:
          return 'bg-muted/15 text-secondary'
      }
    }

    if (['active', 'completed', 'success', 'enrolled'].includes(statusLower)) {
      return 'bg-success/15 text-success-dark'
    }
    if (['pending', 'warning', 'scheduled'].includes(statusLower)) {
      return 'bg-warning/15 text-warning-dark'
    }
    if (['inactive', 'error', 'failed', 'cancelled', 'ended'].includes(statusLower)) {
      return 'bg-error/15 text-error-dark'
    }

    return 'bg-muted/15 text-secondary'
  }

  const getDotColor = (): string => {
    const classes = getStatusClasses()
    if (classes.includes('success')) return 'bg-success'
    if (classes.includes('warning')) return 'bg-warning'
    if (classes.includes('error') || classes.includes('rose')) return 'bg-error'
    if (classes.includes('info')) return 'bg-info'
    return 'bg-secondary'
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
        getStatusClasses(),
        'transition-transform duration-100 ease-out apple-press'
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full', getDotColor())} />
      {children || status}
    </span>
  )
}