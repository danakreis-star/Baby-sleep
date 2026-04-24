import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts'
import type { NightlySession } from '@/types/training'
import { format } from 'date-fns'

interface Props {
  sessions: NightlySession[]
}

export function NightFeedingChart({ sessions }: Props) {
  const data = sessions.map((s, i) => ({
    night: `N${i + 1}`,
    date: format(new Date(s.date), 'MMM d'),
    feedings: s.feedings.length,
    checkIns: s.checkIns.filter((c) => c.completed).length,
  }))

  return (
    <div className="h-40">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
          <XAxis dataKey="night" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip
            contentStyle={{ background: '#141233', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#fff' }}
          />
          <Line type="monotone" dataKey="feedings" name="Feedings" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} />
          <Line type="monotone" dataKey="checkIns" name="Check-ins" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
