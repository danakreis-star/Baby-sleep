import { useEffect, useState } from 'react'
import { useBabyStore } from '@/store/babyStore'
import { useTrainingStore } from '@/store/trainingStore'
import { MethodSelector } from '@/components/training/MethodSelector'
import { FerberTimer } from '@/components/training/FerberTimer'
import { NightFeedingTracker } from '@/components/training/NightFeedingTracker'
import { TrainingProgress } from '@/components/training/TrainingProgress'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { TRAINING_METHOD_INFO, CHAIR_POSITIONS } from '@/constants/trainingMethods'
import { format, differenceInDays } from 'date-fns'
import { cn } from '@/utils/cn'

type Tab = 'tonight' | 'progress'

export function Training() {
  const { activeBabyId } = useBabyStore()
  const { activePlan, activeSession, loadActivePlan, startNight, deactivatePlan } = useTrainingStore()
  const [tab, setTab] = useState<Tab>('tonight')
  const [showSetup, setShowSetup] = useState(false)

  useEffect(() => {
    if (activeBabyId) loadActivePlan(activeBabyId)
  }, [activeBabyId, loadActivePlan])

  if (!activeBabyId) return <div className="text-center py-20 text-white/30"><p>No baby profile</p></div>

  if (!activePlan || showSetup) {
    return (
      <div className="pt-2 space-y-4">
        <h2 className="text-lg font-bold text-white">Sleep Training</h2>
        <MethodSelector babyId={activeBabyId} onStarted={() => setShowSetup(false)} />
      </div>
    )
  }

  const method = TRAINING_METHOD_INFO[activePlan.method]
  const nightNumber = differenceInDays(new Date(), new Date(activePlan.startDate)) + 1
  const chairPos = activePlan.method === 'chair'
    ? CHAIR_POSITIONS[Math.min(Math.floor((nightNumber - 1) / 7), CHAIR_POSITIONS.length - 1)]
    : null

  return (
    <div className="space-y-4 pt-2">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">{method.label}</h2>
          <p className="text-xs text-white/40">
            Started {format(new Date(activePlan.startDate), 'MMM d')} · Night {nightNumber}
          </p>
        </div>
        <button onClick={() => setShowSetup(true)} className="text-xs text-white/40 hover:text-white underline">Change</button>
      </div>

      {/* Tab bar */}
      <div className="flex gap-2 bg-white/5 rounded-2xl p-1">
        {(['tonight', 'progress'] as Tab[]).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={cn('flex-1 py-2 rounded-xl text-sm font-medium transition-all capitalize',
              tab === t ? 'bg-indigo-600 text-white' : 'text-white/50 hover:text-white')}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'tonight' && (
        <div className="space-y-4">
          {chairPos && (
            <Card variant="highlight">
              <p className="text-xs text-indigo-300/70 mb-1">Chair position — Week {Math.ceil(nightNumber / 7)}</p>
              <p className="font-semibold text-white">{chairPos.label}</p>
              <p className="text-sm text-white/50 mt-0.5">{chairPos.description}</p>
            </Card>
          )}

          {!activeSession ? (
            <Button onClick={() => startNight(activeBabyId)} size="xl" className="w-full">
              Start Tonight's Session
            </Button>
          ) : (
            <div className="space-y-4">
              {activePlan.method === 'ferber' && <FerberTimer />}
              <NightFeedingTracker />
              <Button variant="secondary" onClick={() => useTrainingStore.getState().endNight('', true)} className="w-full">
                End Night
              </Button>
            </div>
          )}

          <button onClick={() => { if (confirm('Stop sleep training plan?')) deactivatePlan() }}
            className="w-full text-xs text-white/30 hover:text-red-400 py-2 transition-colors">
            Stop training plan
          </button>
        </div>
      )}

      {tab === 'progress' && <TrainingProgress />}
    </div>
  )
}
