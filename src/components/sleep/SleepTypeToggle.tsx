import { Sun, Moon } from 'lucide-react'
import type { SleepType } from '@/types/sleep'
import { cn } from '@/utils/cn'

interface Props {
  value: SleepType
  onChange: (type: SleepType) => void
}

export function SleepTypeToggle({ value, onChange }: Props) {
  return (
    <div className="flex gap-2 bg-white/5 rounded-2xl p-1">
      {(['nap', 'night'] as SleepType[]).map((type) => (
        <button
          key={type}
          onClick={() => onChange(type)}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all',
            value === type
              ? 'bg-indigo-600 text-white shadow'
              : 'text-white/50 hover:text-white'
          )}
        >
          {type === 'nap' ? <Sun size={16} /> : <Moon size={16} />}
          {type === 'nap' ? 'Nap' : 'Night'}
        </button>
      ))}
    </div>
  )
}
