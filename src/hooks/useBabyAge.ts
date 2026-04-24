import { useMemo } from 'react'
import { computeAge } from '@/utils/ageUtils'
import type { BabyAge } from '@/types/baby'

export function useBabyAge(dateOfBirth: string | undefined): BabyAge | null {
  return useMemo(() => {
    if (!dateOfBirth) return null
    return computeAge(dateOfBirth)
  }, [dateOfBirth])
}
