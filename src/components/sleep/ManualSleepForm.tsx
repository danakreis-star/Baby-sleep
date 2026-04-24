import { useState } from 'react'
import { useSleepStore } from '@/store/sleepStore'
import { Button } from '@/components/ui/Button'
import { SleepTypeToggle } from './SleepTypeToggle'
import type { SleepType } from '@/types/sleep'

interface Props {
  babyId: string
  onSaved: () => void
}

export function ManualSleepForm({ babyId, onSaved }: Props) {
  const { logManual } = useSleepStore()
  const [type, setType] = useState<SleepType>('nap')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)

  const toISO = (localDatetime: string) => new Date(localDatetime).toISOString()
  const calcDuration = () => {
    if (!startTime || !endTime) return null
    return Math.round((new Date(endTime).getTime() - new Date(startTime).getTime()) / 60000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!startTime) return
    setSaving(true)
    const duration = calcDuration()
    await logManual({
      babyId,
      startTime: toISO(startTime),
      endTime: endTime ? toISO(endTime) : null,
      durationMinutes: duration,
      type,
      status: 'manual',
      notes,
      voiceNoteTranscript: '',
      quality: null,
    })
    onSaved()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <SleepTypeToggle value={type} onChange={setType} />

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-white/50 mb-1 block">Start time *</label>
          <input
            type="datetime-local"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
            className="w-full bg-white/5 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="text-xs text-white/50 mb-1 block">End time</label>
          <input
            type="datetime-local"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="w-full bg-white/5 border border-white/20 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {calcDuration() != null && (
        <p className="text-xs text-indigo-300">Duration: {Math.floor(calcDuration()! / 60)}h {calcDuration()! % 60}m</p>
      )}

      <div>
        <label className="text-xs text-white/50 mb-1 block">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Optional notes…"
          className="w-full bg-white/5 border border-white/20 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 resize-none h-16 focus:outline-none focus:border-indigo-500"
        />
      </div>

      <Button type="submit" disabled={saving || !startTime} className="w-full">
        {saving ? 'Saving…' : 'Save Entry'}
      </Button>
    </form>
  )
}
