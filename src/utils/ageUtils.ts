import { differenceInDays, differenceInWeeks, differenceInMonths } from 'date-fns'
import type { BabyAge } from '@/types/baby'

export function computeAge(dateOfBirth: string): BabyAge {
  const dob = new Date(dateOfBirth)
  const now = new Date()
  const totalDays = differenceInDays(now, dob)
  const weeks = differenceInWeeks(now, dob)
  const months = differenceInMonths(now, dob)

  let displayString: string
  if (totalDays < 14) {
    displayString = `${totalDays} days`
  } else if (months < 3) {
    const remainingDays = totalDays - weeks * 7
    displayString = remainingDays > 0 ? `${weeks} weeks ${remainingDays}d` : `${weeks} weeks`
  } else {
    const remainingWeeks = weeks - months * 4
    displayString = remainingWeeks > 0 ? `${months} months ${remainingWeeks}w` : `${months} months`
  }

  return { totalDays, weeks, months, displayString }
}
