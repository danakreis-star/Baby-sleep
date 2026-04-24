import { useState } from 'react'
import { useTrainingStore } from '@/store/trainingStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Droplets, Plus } from 'lucide-react'
import { getNightlyFeedingGoal } from '@/engine/trainingEngine'
import { formatTime } from '@/utils/timeUtils'

export function NightFeedingTracker() {
  const { activePlan, activeSession, recordFeeding } = useTrainingStore()
  const [duration, setDuration] = useState(10)

  if (!activePlan || !activeSession) return null

  const goal = activePlan.nightFeedingGoal
  const todayGoal = getNightlyFeedingGoal(
    activePlan.startDate,
    goal.currentFeedings,
    goal.targetFeedings,
    goal.reductionPace
  )
  const feedingsDone = activeSession.feedings.length
  const underGoal = feedingsDone <= todayGoal

  const addFeeding = async () => {
    await recordFeeding({ time: new Date().toISOString(), durationMinutes: duration })
  }

  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Droplets size={18} className="text-blue-400" />
          <h3 className="text-sm font-semibold text-white">Night Feedings</h3>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full ${underGoal ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
          {feedingsDone}/{todayGoal} goal
        </span>
      </div>

      <div className="text-xs text-white/50">
        No feeds before: {goal.nightCutoffTime}
      </div>

      {activeSession.feedings.map((f, i) => (
        <div key={i} className="flex items-center justify-between text-sm bg-white/5 rounded-xl px-3 py-2">
          <span className="text-white/70">Feed {i + 1}</span>
          <span className="text-white/50">{formatTime(f.time)} · {f.durationMinutes} min</span>
        </div>
      ))}

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 flex-1">
          <span className="text-xs text-white/50">Duration (min):</span>
          <input
            type="number"
            min={1}
            max={60}
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-16 bg-white/5 border border-white/20 rounded-lg px-2 py-1 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
        </div>
        <Button onClick={addFeeding} size="sm" className="flex items-center gap-1">
          <Plus size={14} /> Log Feed
        </Button>
      </div>
    </Card>
  )
}
