import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium " +
    "disabled:pointer-events-none disabled:opacity-50 " +
    "transition-transform duration-100 ease-out " +
    "hover:translate-y-[-1px] active:translate-y-[0px]",
  {
    variants: {
      variant: {
        default: "bg-foreground text-white hover:bg-secondary focus:ring-2 focus:ring-accent focus:ring-offset-2",
        secondary: "bg-surface text-foreground hover:bg-border focus:ring-2 focus:ring-accent focus:ring-offset-2",
        outline: "border border-border bg-card text-foreground hover:bg-background focus:ring-2 focus:ring-accent focus:ring-offset-2",
        ghost: "text-secondary hover:text-foreground hover:bg-background focus:ring-2 focus:ring-accent focus:ring-offset-2",
        destructive: "bg-error text-white hover:bg-error/80 focus:ring-2 focus:ring-error focus:ring-offset-2",
        accent: "bg-accent text-foreground hover:bg-accent focus:ring-2 focus:ring-accent focus:ring-offset-2",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        default: "h-10 px-4",
        lg: "h-12 px-6",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }), "apple-press")}
      ref={ref}
      {...props}
    />
  )
)
Button.displayName = "Button"

export { Button, buttonVariants }