import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/database'
import { useTrainingStore } from '@/store/trainingStore'
import { NightFeedingChart } from '@/components/charts/NightFeedingChart'
import { Card } from '@/components/ui/Card'
import { CheckCircle, XCircle } from 'lucide-react'
import { format } from 'date-fns'
import type { NightlySession } from '@/types/training'

export function TrainingProgress() {
  const { activePlan } = useTrainingStore()

  const sessions: NightlySession[] | undefined = useLiveQuery(
    () => activePlan
      ? db.nightlySessions.where('planId').equals(activePlan.id).sortBy('date')
      : Promise.resolve([] as NightlySession[]),
    [activePlan?.id]
  )

  if (!activePlan || !sessions) return null

  const successRate = sessions.length > 0
    ? Math.round((sessions.filter((s) => s.success).length / sessions.length) * 100)
    : 0

  return (
    <div className="space-y-4">
      <Card>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-2xl font-bold text-white">{sessions.length}</div>
            <div className="text-xs text-white/40">Nights</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-400">{successRate}%</div>
            <div className="text-xs text-white/40">Success rate</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">
              {sessions.length > 0 ? Math.round(sessions.reduce((s, n) => s + n.feedings.length, 0) / sessions.length * 10) / 10 : '–'}
            </div>
            <div className="text-xs text-white/40">Avg feedings</div>
          </div>
        </div>
      </Card>

      {sessions.length > 0 && (
        <Card>
          <h3 className="text-sm font-semibold text-white/70 mb-3">Feedings over time</h3>
          <NightFeedingChart sessions={sessions} />
        </Card>
      )}

      <Card className="space-y-2">
        <h3 className="text-sm font-semibold text-white/70">Night log</h3>
        {sessions.slice().reverse().map((s) => (
          <div key={s.id} className="flex items-center gap-3 py-1.5 border-b border-white/5 last:border-0">
            {s.success
              ? <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
              : <XCircle size={16} className="text-white/30 flex-shrink-0" />}
            <span className="text-sm text-white/70">{format(new Date(s.date), 'MMM d')}</span>
            <span className="text-xs text-white/40">{s.feedings.length} feeds · {s.checkIns.filter((c: NightlySession['checkIns'][0]) => c.completed).length} check-ins</span>
          </div>
        ))}
      </Card>
    </div>
  )
}
