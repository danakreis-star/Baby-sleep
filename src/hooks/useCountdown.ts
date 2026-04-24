import { useEffect, useState } from 'react'
import { differenceInMinutes } from 'date-fns'

export function useCountdown(targetIso: string | null): number {
  const [minutes, setMinutes] = useState(() =>
    targetIso ? differenceInMinutes(new Date(targetIso), new Date()) : 0
  )

  useEffect(() => {
    if (!targetIso) return
    const update = () => setMinutes(differenceInMinutes(new Date(targetIso), new Date()))
    update()
    const id = setInterval(update, 10000) // update every 10s
    return () => clearInterval(id)
  }, [targetIso])

  return minutes
}
