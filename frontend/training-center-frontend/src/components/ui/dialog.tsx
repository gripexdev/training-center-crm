import * as React from "react"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { useEffect, useRef, useCallback } from "react"

interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
  title?: string
}

// Apple-style spring presets from WWDC 2018 Designing Fluid Interfaces
const SPRING_PRESETS = {
  // Default modal/drawer: damping 0.8, response 0.3 (snappy with slight bounce for momentum)
  dialog: {
    type: "spring" as const,
    damping: 0.8,
    stiffness: 600,
    mass: 0.5,
  },
  // Backdrop fade
  backdrop: {
    type: "spring" as const,
    damping: 20,
    stiffness: 200,
  },
  // Scale content
  content: {
    type: "spring" as const,
    damping: 0.8,
    stiffness: 500,
    mass: 0.5,
  },
}

export function Dialog({ open, onOpenChange, children, title }: DialogProps) {
  const prefersReducedMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const lastActiveElementRef = useRef<HTMLElement | null>(null)

  // Focus management - save last active element on open
  useEffect(() => {
    if (open) {
      lastActiveElementRef.current = document.activeElement as HTMLElement
      // Small delay to ensure dialog is in DOM before focusing
      setTimeout(() => {
        const firstFocusable = dialogRef.current?.querySelector(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) as HTMLElement
        if (firstFocusable) {
          firstFocusable.focus()
        } else {
          // Focus the dialog itself if no focusable elements
          dialogRef.current?.focus()
        }
      }, 10)
    }
  }, [open])

  // Restore focus on close
  // Debounce close handler to prevent double-clicks
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleClose = useCallback(() => {
    // Prevent multiple rapid closes
    if (closeTimeoutRef.current) return

    closeTimeoutRef.current = setTimeout(() => {
      closeTimeoutRef.current = null
    }, 300)

    onOpenChange(false)
    // Restore focus after animation completes
    setTimeout(() => {
      lastActiveElementRef.current?.focus()
    }, 300)
  }, [onOpenChange])

  // Handle click on backdrop - stop propagation to prevent bubbling
  const handleBackdropClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    handleClose()
  }

  // Prevent click from propagating from content to backdrop
  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation()
  }

  // Keyboard handling
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose()
      }
      if (e.key === "Tab") {
        // Focus trap
        const focusableElements = dialogRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) as NodeListOf<HTMLElement>

        if (focusableElements?.length > 0) {
          const firstElement = focusableElements[0]
          const lastElement = focusableElements[focusableElements.length - 1]

          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault()
              lastElement.focus()
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault()
              firstElement.focus()
            }
          }
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, handleClose])

  // Reduced motion variants
  const springConfig = prefersReducedMotion
    ? { duration: 0.15, ease: "easeOut" as const }
    : SPRING_PRESETS.dialog

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={prefersReducedMotion ? { duration: 0.15 } : SPRING_PRESETS.backdrop}
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-hidden={!open}
        >
          {/* Backdrop with blur - handles close on click */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={springConfig}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={handleBackdropClick}
          />

          {/* Dialog content - stop propagation to prevent closing when clicking inside */}
          <motion.div
            ref={dialogRef}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
              hidden: {
                opacity: 0,
                scale: prefersReducedMotion ? 1 : 0.95,
                y: prefersReducedMotion ? 0 : 20,
              },
              visible: {
                opacity: 1,
                scale: 1,
                y: 0,
              },
            }}
            transition={springConfig}
            className="relative z-50 w-full max-w-lg rounded-2xl bg-card p-6 shadow-xl border border-border focus:outline-none"
            tabIndex={-1}
            onClick={handleContentClick}
          >
            {title && (
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">{title}</h2>
                <button
                  onClick={handleClose}
                  className="p-1.5 text-secondary hover:text-foreground hover:bg-background rounded-lg transition-all focus:ring-2 focus:ring-accent focus:ring-offset-2"
                  aria-label="Close dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function DialogContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("space-y-4", className)} {...props}>
      {children}
    </div>
  )
}

export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("flex items-center justify-between mb-4", className)} {...props} />
  )
}

export function DialogTitle({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={cn("text-lg font-semibold text-foreground", className)} {...props}>
      {children}
    </h2>
  )
}

export function DialogDescription({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-sm text-secondary", className)} {...props}>
      {children}
    </p>
  )
}

export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex justify-end gap-2 mt-6", className)} {...props} />
}