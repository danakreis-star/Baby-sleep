import { type ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const base = 'inline-flex items-center justify-center font-semibold rounded-2xl transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none'
    const variants = {
      primary: 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg',
      secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/20',
      danger: 'bg-red-600 hover:bg-red-500 text-white shadow-lg',
      ghost: 'hover:bg-white/10 text-white/70 hover:text-white',
    }
    const sizes = {
      sm: 'h-9 px-4 text-sm',
      md: 'h-11 px-5 text-base',
      lg: 'h-14 px-6 text-lg',
      xl: 'h-20 px-8 text-xl w-full',
    }
    return (
      <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
    )
  }
)
Button.displayName = 'Button'
