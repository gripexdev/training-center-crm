import React from 'react'
import { Filter } from 'lucide-react'

export interface FilterButtonProps {
  onClick?: () => void
  active?: boolean
  label?: string
}

export const FilterButton: React.FC<FilterButtonProps> = ({ onClick, active = false, label = 'Filter' }) => {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border transition-all text-xs font-medium ${
        active
          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
          : 'border-[#EAEAEA] bg-[#FAFAF8] text-[#111111] hover:bg-[#EAEAEA]/50'
      }`}
    >
      <Filter size={14} />
      {label}
    </button>
  )
}