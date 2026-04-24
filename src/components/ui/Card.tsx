import { type HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'highlight'
}

export function Card({ className, variant = 'default', ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl p-4',
        variant === 'default' && 'bg-white/5 border border-white/10',
        variant === 'highlight' && 'bg-indigo-600/20 border border-indigo-500/30',
        className
      )}
      {...props}
    />
  )
}
