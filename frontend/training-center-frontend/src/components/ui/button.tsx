import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium outline-none " +
    "disabled:pointer-events-none disabled:opacity-50 " +
    "transition-[transform,background-color,color,border-color] duration-100 ease-out",
  {
    variants: {
      variant: {
        default: "bg-foreground text-white hover:bg-secondary",
        secondary: "bg-surface text-foreground hover:bg-border",
        outline: "border border-border bg-card text-foreground hover:bg-background",
        ghost: "text-secondary hover:text-foreground hover:bg-background",
        destructive: "bg-error text-white hover:bg-red-600",
        accent: "bg-accent text-foreground hover:bg-accent",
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