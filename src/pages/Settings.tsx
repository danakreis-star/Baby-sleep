import { useBabyStore } from '@/store/babyStore'
import { useUIStore } from '@/store/uiStore'
import { BabyProfileForm } from '@/components/baby/BabyProfileForm'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { sleepRepository } from '@/db/repositories/sleepRepository'
import { exportToCSV } from '@/utils/exportUtils'
import { Plus, Edit2, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { BabyProfile } from '@/types/baby'

export function Settings() {
  const { babies, activeBabyId, setActiveBaby, deleteBaby } = useBabyStore()
  const { theme, setTheme, voiceLang, setVoiceLang, openModal } = useUIStore()
  const [editingBaby, setEditingBaby] = useState<BabyProfile | null>(null)

  const handleExport = async () => {
    if (!activeBabyId) return
    const baby = babies.find((b) => b.id === activeBabyId)
    if (!baby) return
    const entries = await sleepRepository.getAll(activeBabyId)
    exportToCSV(entries, baby.name)
  }

  return (
    <div className="space-y-6 pt-2">
      <h2 className="text-lg font-bold text-white">Settings</h2>

      <Card className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white/80">Baby Profiles</h3>
          <button onClick={() => { setEditingBaby(null); openModal('edit-baby') }}
            className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300">
            <Plus size={14} /> Add
          </button>
        </div>
        {babies.map((baby) => (
          <div key={baby.id} className="flex items-center gap-3 py-1">
            <div className="w-8 h-8 rounded-full flex-shrink-0" style={{ backgroundColor: baby.avatarColor }} />
            <div className="flex-1">
              <div className="text-sm font-medium text-white">{baby.name}</div>
              <div className="text-xs text-white/40">{baby.dateOfBirth}</div>
            </div>
            <div className="flex items-center gap-1">
              {activeBabyId !== baby.id && (
                <button onClick={() => setActiveBaby(baby.id)} className="text-xs text-indigo-400 hover:text-indigo-300 px-2">
                  Switch
                </button>
              )}
              {activeBabyId === baby.id && <span className="text-xs text-green-400 px-2">Active</span>}
              <button onClick={() => { setEditingBaby(baby); openModal('edit-baby') }}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/40 hover:text-white">
                <Edit2 size={14} />
              </button>
              {babies.length > 1 && (
                <button onClick={() => { if (confirm(`Delete ${baby.name}?`)) deleteBaby(baby.id) }}
                  className="p-1.5 rounded-lg hover:bg-red-500/20 text-white/40 hover:text-red-400">
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </Card>

      <Card className="space-y-3">
        <h3 className="text-sm font-semibold text-white/80">Appearance</h3>
        <div className="flex gap-2">
          {(['dark', 'light', 'auto'] as const).map((t) => (
            <button key={t} onClick={() => setTheme(t)}
              className={`flex-1 py-2 rounded-xl text-sm capitalize transition-all border ${theme === t ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-white/20 text-white/50 hover:text-white'}`}>
              {t}
            </button>
          ))}
        </div>
      </Card>

      <Card className="space-y-3">
        <h3 className="text-sm font-semibold text-white/80">Voice Notes Language</h3>
        <select value={voiceLang} onChange={(e) => setVoiceLang(e.target.value)}
          className="w-full bg-white/5 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500">
          <option value="en-US">English (US)</option>
          <option value="en-GB">English (UK)</option>
          <option value="he-IL">Hebrew</option>
          <option value="es-ES">Spanish</option>
          <option value="fr-FR">French</option>
          <option value="de-DE">German</option>
          <option value="it-IT">Italian</option>
          <option value="pt-BR">Portuguese (BR)</option>
        </select>
      </Card>

      <Card className="space-y-3">
        <h3 className="text-sm font-semibold text-white/80">Data</h3>
        <Button variant="secondary" onClick={handleExport} className="w-full">
          Export Sleep Log (CSV)
        </Button>
        <p className="text-xs text-white/30 text-center">All data is stored locally on your device</p>
      </Card>

      <Modal id="edit-baby" title={editingBaby ? 'Edit Profile' : 'Add Baby'}>
        <BabyProfileForm
          existing={editingBaby ?? undefined}
          onSaved={() => useUIStore.getState().closeModal()}
        />
      </Modal>
    </div>
  )
}
