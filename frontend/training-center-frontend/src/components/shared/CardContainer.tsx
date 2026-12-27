import React from 'react'

export interface CardContainerProps {
  children: React.ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg' | 'xl'
}

const paddingClasses = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
  xl: 'p-10',
}

export const CardContainer: React.FC<CardContainerProps> = ({
  children,
  className = '',
  padding = 'md',
}) => {
  return (
    <div className={`bg-white rounded-2xl border border-[#EAEAEA] shadow-sm ${paddingClasses[padding]} ${className}`}>
      {children}
    </div>
  )
}