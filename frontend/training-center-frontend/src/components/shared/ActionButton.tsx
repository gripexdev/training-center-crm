import React from 'react'
import { Edit2, Trash2, Save, X, Check, RefreshCw, Download, Upload } from 'lucide-react'

export type ActionType = 'edit' | 'delete' | 'save' | 'cancel' | 'confirm' | 'refresh' | 'download' | 'upload' | 'custom'

export interface ActionButtonProps {
  type: ActionType
  onClick?: () => void
  disabled?: boolean
  icon?: React.ReactNode
  children?: React.ReactNode
  label?: string
}

const actionConfigs: Record<ActionType, { icon: React.ReactNode; defaultLabel: string; hoverColor: string; hoverBg: string }> = {
  edit: { icon: <Edit2 size={16} />, defaultLabel: 'Edit', hoverColor: 'text-foreground', hoverBg: 'bg-background' },
  delete: { icon: <Trash2 size={16} />, defaultLabel: 'Delete', hoverColor: 'text-error-dark', hoverBg: 'bg-error/15' },
  save: { icon: <Save size={16} />, defaultLabel: 'Save', hoverColor: 'text-success-dark', hoverBg: 'bg-success/15' },
  cancel: { icon: <X size={16} />, defaultLabel: 'Cancel', hoverColor: 'text-error-dark', hoverBg: 'bg-error/15' },
  confirm: { icon: <Check size={16} />, defaultLabel: 'Confirm', hoverColor: 'text-success-dark', hoverBg: 'bg-success/15' },
  refresh: { icon: <RefreshCw size={16} />, defaultLabel: 'Refresh', hoverColor: 'text-foreground', hoverBg: 'bg-background' },
  download: { icon: <Download size={16} />, defaultLabel: 'Download', hoverColor: 'text-foreground', hoverBg: 'bg-background' },
  upload: { icon: <Upload size={16} />, defaultLabel: 'Upload', hoverColor: 'text-foreground', hoverBg: 'bg-background' },
  custom: { icon: null, defaultLabel: '', hoverColor: 'text-foreground', hoverBg: 'bg-background' },
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  type,
  onClick,
  disabled = false,
  icon,
}) => {
  const config = actionConfigs[type]
  const buttonIcon = icon || config.icon

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "p-1.5 text-secondary hover:text-foreground hover:bg-background rounded-lg transition-all",
        "focus:ring-2 focus:ring-accent focus:ring-offset-2",
        "apple-press",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      {buttonIcon}
    </button>
  )
}

// SecondaryActionButton - for less critical actions (like filter, view, etc.)
export const SecondaryActionButton: React.FC<ActionButtonProps> = ({
  type = 'refresh',
  onClick,
  disabled = false,
  icon,
  label,
}) => {
  const config = actionConfigs[type]
  const buttonIcon = icon || config.icon

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex items-center gap-2 px-3 py-2 rounded-xl border transition-all text-xs font-medium",
        "focus:ring-2 focus:ring-accent focus:ring-offset-2",
        "apple-press",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      {buttonIcon}
      {label || config.defaultLabel}
    </button>
  )
}

// PrimaryButton - for main actions (submit, save, add, etc.)
export const PrimaryButton: React.FC<ActionButtonProps> = ({
  onClick,
  disabled = false,
  icon,
  children,
  label,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-white text-xs font-semibold",
        "focus:ring-2 focus:ring-accent focus:ring-offset-2 shadow-md",
        "apple-press",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      {icon}
      {children || label || 'Button'}
    </button>
  )
}

// Helper function for class names
function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ')
}

export { Edit2, Trash2, Save, X, Check, RefreshCw, Download, Upload }