import { useState } from 'react'
import { useSleepStore } from '@/store/sleepStore'
import { VoiceNoteRecorder } from './VoiceNoteRecorder'
import { Button } from '@/components/ui/Button'
import { Star } from 'lucide-react'
import { cn } from '@/utils/cn'

interface Props {
  onDone: () => void
  onDiscard: () => void
}

export function StopSleepSheet({ onDone, onDiscard }: Props) {
  const { stopSleep } = useSleepStore()
  const [notes, setNotes] = useState('')
  const [transcript, setTranscript] = useState('')
  const [quality, setQuality] = useState<1 | 2 | 3 | null>(null)
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await stopSleep(notes, transcript, quality ?? undefined)
    onDone()
  }

  return (
    <div className="space-y-4 pt-2">
      <div>
        <label className="text-sm text-white/60 mb-2 block">Sleep quality</label>
        <div className="flex gap-3">
          {([1, 2, 3] as const).map((q) => (
            <button
              key={q}
              onClick={() => setQuality(q)}
              className={cn(
                'flex-1 py-2 rounded-xl text-sm font-medium border transition-all',
                quality === q
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'border-white/20 text-white/50 hover:text-white hover:border-white/40'
              )}
            >
              {['😴', '😊', '⚡'][q - 1]} {['Poor', 'Good', 'Great'][q - 1]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm text-white/60 mb-2 block">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="How did the sleep go?"
          className="w-full bg-white/5 border border-white/20 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 resize-none h-20 focus:outline-none focus:border-indigo-500"
        />
      </div>

      <VoiceNoteRecorder onTranscript={setTranscript} />

      <div className="flex gap-3 pt-2">
        <Button variant="ghost" onClick={onDiscard} className="flex-1">Discard</Button>
        <Button onClick={handleSave} disabled={saving} className="flex-1">
          {saving ? 'Saving…' : 'Save Sleep'}
        </Button>
      </div>
    </div>
  )
}
