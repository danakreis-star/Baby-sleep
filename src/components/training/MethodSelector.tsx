import { useState } from 'react'
import { TRAINING_METHOD_INFO } from '@/constants/trainingMethods'
import { useTrainingStore } from '@/store/trainingStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import type { TrainingMethod } from '@/types/training'
import { cn } from '@/utils/cn'
import { CheckCircle } from 'lucide-react'

interface Props {
  babyId: string
  onStarted: () => void
}

export function MethodSelector({ babyId, onStarted }: Props) {
  const { startPlan } = useTrainingStore()
  const [method, setMethod] = useState<TrainingMethod>('ferber')
  const [currentFeedings, setCurrentFeedings] = useState(3)
  const [targetFeedings, setTargetFeedings] = useState(0)
  const [pace, setPace] = useState<'gradual' | 'moderate' | 'fast'>('moderate')
  const [cutoff, setCutoff] = useState('03:00')
  const [saving, setSaving] = useState(false)

  const info = TRAINING_METHOD_INFO[method]

  const handleStart = async () => {
    setSaving(true)
    await startPlan({
      babyId,
      method,
      startDate: new Date().toISOString().slice(0, 10),
      isActive: true,
      nightFeedingGoal: { currentFeedings, targetFeedings, reductionPace: pace, nightCutoffTime: cutoff },
    })
    onStarted()
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white mb-3">Choose a method</h2>
        <div className="space-y-2">
          {(Object.entries(TRAINING_METHOD_INFO) as [TrainingMethod, typeof info][]).map(([key, m]) => (
            <button
              key={key}
              onClick={() => setMethod(key)}
              className={cn(
                'w-full text-left p-4 rounded-2xl border transition-all',
                method === key
                  ? 'bg-indigo-600/20 border-indigo-500/50'
                  : 'bg-white/5 border-white/10 hover:border-white/30'
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-white text-sm">{m.label}</span>
                {method === key && <CheckCircle size={16} className="text-indigo-400" />}
              </div>
              <p className="text-xs text-white/50">{m.description}</p>
            </button>
          ))}
        </div>
      </div>

      <Card className="space-y-4">
        <h3 className="text-sm font-semibold text-white/80">Night Feeding Goals</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-white/50 mb-1 block">Current feedings/night</label>
            <input type="number" min={0} max={10} value={currentFeedings}
              onChange={(e) => setCurrentFeedings(Number(e.target.value))}
              className="w-full bg-white/5 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1 block">Target feedings/night</label>
            <input type="number" min={0} max={currentFeedings} value={targetFeedings}
              onChange={(e) => setTargetFeedings(Number(e.target.value))}
              className="w-full bg-white/5 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-white/50 mb-1 block">Reduction pace</label>
            <select value={pace} onChange={(e) => setPace(e.target.value as typeof pace)}
              className="w-full bg-white/5 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500">
              <option value="gradual">Gradual (every 3 nights)</option>
              <option value="moderate">Moderate (every 2 nights)</option>
              <option value="fast">Fast (every night)</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1 block">No feeds before</label>
            <input type="time" value={cutoff} onChange={(e) => setCutoff(e.target.value)}
              className="w-full bg-white/5 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>
      </Card>

      <Button onClick={handleStart} disabled={saving} size="lg" className="w-full">
        {saving ? 'Starting…' : 'Start Sleep Training'}
      </Button>
    </div>
  )
}
