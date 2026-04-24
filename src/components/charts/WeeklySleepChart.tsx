import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts'
import type { SleepEntry } from '@/types/sleep'
import { format, subDays, startOfDay } from 'date-fns'

interface Props {
  entries: SleepEntry[]
}

export function WeeklySleepChart({ entries }: Props) {
  const data = Array.from({ length: 7 }, (_, i) => {
    const day = subDays(new Date(), 6 - i)
    const dayStart = startOfDay(day).toISOString()
    const dayEnd = new Date(startOfDay(day).getTime() + 86400000).toISOString()
    const dayEntries = entries.filter(
      (e) => e.startTime >= dayStart && e.startTime < dayEnd && e.durationMinutes != null
    )
    const nap = dayEntries.filter((e) => e.type === 'nap').reduce((s, e) => s + (e.durationMinutes ?? 0), 0)
    const night = dayEntries.filter((e) => e.type === 'night').reduce((s, e) => s + (e.durationMinutes ?? 0), 0)
    return {
      day: format(day, 'EEE'),
      nap: Math.round(nap / 60 * 10) / 10,
      night: Math.round(night / 60 * 10) / 10,
    }
  })

  return (
    <div className="h-44">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
          <XAxis dataKey="day" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: '#141233', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#fff' }}
            formatter={(val: number) => [`${val}h`, '']}
          />
          <Bar dataKey="night" name="Night" fill="#6366f1" radius={[4, 4, 0, 0]} stackId="a" />
          <Bar dataKey="nap" name="Nap" fill="#a5b4fc" radius={[4, 4, 0, 0]} stackId="a" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
