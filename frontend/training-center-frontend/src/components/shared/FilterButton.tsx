import React from 'react'
import { Filter } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FilterButtonProps {
  onClick?: () => void
  active?: boolean
  label?: string
}

export const FilterButton: React.FC<FilterButtonProps> = ({ onClick, active = false, label = 'Filter' }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 px-3 py-2 rounded-xl border transition-all text-xs font-medium",
        "focus:ring-2 focus:ring-accent focus:ring-offset-2",
        active
          ? 'bg-success/15 border-success/30 text-success-dark'
          : 'border-material-border bg-material/50 text-foreground hover:bg-foreground/10',
        'apple-press'
      )}
    >
      <Filter size={14} />
      {label}
    </button>
  )
}