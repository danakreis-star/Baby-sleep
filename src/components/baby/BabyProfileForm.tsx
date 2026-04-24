import { useState } from 'react'
import { useBabyStore } from '@/store/babyStore'
import { Button } from '@/components/ui/Button'

const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6']

interface Props {
  onSaved: () => void
  existing?: { id: string; name: string; dateOfBirth: string; avatarColor: string }
}

export function BabyProfileForm({ onSaved, existing }: Props) {
  const { addBaby, updateBaby } = useBabyStore()
  const [name, setName] = useState(existing?.name ?? '')
  const [dob, setDob] = useState(existing?.dateOfBirth ?? '')
  const [color, setColor] = useState(existing?.avatarColor ?? COLORS[0])
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !dob) return
    setSaving(true)
    if (existing) {
      await updateBaby(existing.id, { name: name.trim(), dateOfBirth: dob, avatarColor: color })
    } else {
      await addBaby({ name: name.trim(), dateOfBirth: dob, avatarColor: color })
    }
    onSaved()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm text-white/60 mb-1 block">Baby's name *</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Lily"
          required
          autoFocus
          className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-indigo-500 text-base"
        />
      </div>
      <div>
        <label className="text-sm text-white/60 mb-1 block">Date of birth *</label>
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          required
          max={new Date().toISOString().slice(0, 10)}
          className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 text-base"
        />
      </div>
      <div>
        <label className="text-sm text-white/60 mb-2 block">Color</label>
        <div className="flex gap-3">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className="w-9 h-9 rounded-full transition-all"
              style={{
                backgroundColor: c,
                outline: color === c ? `3px solid white` : 'none',
                outlineOffset: 2,
              }}
            />
          ))}
        </div>
      </div>
      <Button type="submit" disabled={saving || !name.trim() || !dob} className="w-full" size="lg">
        {saving ? 'Saving…' : existing ? 'Update Profile' : 'Add Baby'}
      </Button>
    </form>
  )
}
