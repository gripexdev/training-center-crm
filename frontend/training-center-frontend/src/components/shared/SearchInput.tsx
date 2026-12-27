import React from 'react'
import { Search } from 'lucide-react'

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
    <div className={`relative ${className}`}>
      <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-[#858585]" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full pl-10 pr-4 py-2 rounded-xl border border-[#EAEAEA] bg-[#FAFAF8] text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
      />
      {isLoading && (
        <div className="absolute right-3 top-2.5 w-4 h-4 border-2 border-t-accent border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" />
      )}
    </div>
  )
}