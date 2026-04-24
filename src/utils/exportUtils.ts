import type { SleepEntry } from '@/types/sleep'
import { formatDateTime, formatDuration } from './timeUtils'

export function exportToCSV(entries: SleepEntry[], babyName: string): void {
  const headers = ['Date', 'Type', 'Start', 'End', 'Duration', 'Notes']
  const rows = entries
    .filter((e) => e.status !== 'active')
    .map((e) => [
      e.startTime.slice(0, 10),
      e.type,
      formatDateTime(e.startTime),
      e.endTime ? formatDateTime(e.endTime) : '',
      e.durationMinutes != null ? formatDuration(e.durationMinutes) : '',
      `"${(e.notes + ' ' + e.voiceNoteTranscript).trim().replace(/"/g, '""')}"`,
    ])

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
  downloadFile(csv, `${babyName}-sleep-log.csv`, 'text/csv')
}

export function exportToJSON(data: object, filename: string): void {
  const json = JSON.stringify(data, null, 2)
  downloadFile(json, filename, 'application/json')
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
