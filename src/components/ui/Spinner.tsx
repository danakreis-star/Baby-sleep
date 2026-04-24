import { cn } from '@/utils/cn'

export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn('w-6 h-6 rounded-full border-2 border-white/20 border-t-indigo-400 animate-spin', className)} />
  )
}
