import React from 'react'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SearchInputProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
  isLoading?: boolean
}

export const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = 'Search...',
  value,
  onChange,
  className = '',
  isLoading = false,
}) => {
  return (
    <div className={cn('relative', className)}>
      <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-secondary" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={cn(
          "w-full pl-10 pr-4 py-2 rounded-xl border border-material-border bg-material/50",
          "text-xs text-foreground outline-none",
          "focus:border-accent focus:ring-2 focus:ring-accent/20",
          "transition-all duration-200 ease-out",
          "apple-press"
        )}
      />
      {isLoading && (
        <div className="absolute right-3 top-2.5 w-4 h-4 border-2 border-t-accent border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
      )}
    </div>
  )
}