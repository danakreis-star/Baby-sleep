import { format, formatDistanceToNow } from 'date-fns'

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

export function formatElapsed(startIso: string): string {
  const elapsed = Math.floor((Date.now() - new Date(startIso).getTime()) / 60000)
  return formatDuration(elapsed)
}

export function formatTime(isoString: string): string {
  return format(new Date(isoString), 'h:mm a')
}

export function formatDate(isoString: string): string {
  return format(new Date(isoString), 'MMM d, yyyy')
}

export function formatDateTime(isoString: string): string {
  return format(new Date(isoString), 'MMM d, h:mm a')
}

export function formatRelative(isoString: string): string {
  return formatDistanceToNow(new Date(isoString), { addSuffix: true })
}

export function formatCountdown(minutes: number): string {
  if (minutes <= 0) return 'Now'
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m === 0 ? `${h}h` : `${h}h ${m}m`
}

export function todayDateString(): string {
  return format(new Date(), 'yyyy-MM-dd')
}
