import { Moon, Sun, Trash2 } from 'lucide-react'
import type { SleepEntry } from '@/types/sleep'
import { formatTime, formatDuration } from '@/utils/timeUtils'
import { sleepRepository } from '@/db/repositories/sleepRepository'

interface Props {
  entry: SleepEntry
  onDelete?: () => void
}

export function SleepEntryCard({ entry, onDelete }: Props) {
  const handleDelete = async () => {
    if (confirm('Delete this sleep entry?')) {
      await sleepRepository.delete(entry.id)
      onDelete?.()
    }
  }

  return (
    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-3">
      <div className="w-9 h-9 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
        {entry.type === 'night' ? <Moon size={18} className="text-indigo-300" /> : <Sun size={18} className="text-yellow-300" />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-white">
          {entry.type === 'night' ? 'Night Sleep' : 'Nap'}
          {entry.durationMinutes != null && (
            <span className="ml-2 text-white/50 font-normal">{formatDuration(entry.durationMinutes)}</span>
          )}
        </div>
        <div className="text-xs text-white/40">
          {formatTime(entry.startTime)}
          {entry.endTime && ` → ${formatTime(entry.endTime)}`}
        </div>
        {(entry.notes || entry.voiceNoteTranscript) && (
          <div className="text-xs text-white/50 mt-0.5 truncate">
            {entry.notes || entry.voiceNoteTranscript}
          </div>
        )}
      </div>
      {entry.quality && (
        <span className="text-lg">{['😴', '😊', '⚡'][entry.quality - 1]}</span>
      )}
      <button onClick={handleDelete} className="p-1.5 rounded-lg hover:bg-red-500/20 text-white/30 hover:text-red-400 transition-all">
        <Trash2 size={14} />
      </button>
    </div>
  )
}
