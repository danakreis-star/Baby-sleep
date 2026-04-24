import { cn } from '@/utils/cn'

interface BadgeProps {
  label: string
  variant?: 'green' | 'yellow' | 'orange' | 'red' | 'blue' | 'purple'
  className?: string
}

export function Badge({ label, variant = 'blue', className }: BadgeProps) {
  const variants = {
    green: 'bg-green-500/20 text-green-300 border-green-500/30',
    yellow: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    orange: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    red: 'bg-red-500/20 text-red-300 border-red-500/30',
    blue: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    purple: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  }
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border', variants[variant], className)}>
      {label}
    </span>
  )
}
