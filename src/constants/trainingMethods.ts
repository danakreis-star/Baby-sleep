import type { TrainingMethod } from '@/types/training'
import type { FerberSchedule, ChairPosition } from '@/types/training'

export const TRAINING_METHOD_INFO: Record<TrainingMethod, { label: string; description: string; pros: string[]; cons: string[] }> = {
  ferber: {
    label: 'Ferber / Graduated Extinction',
    description: 'Check in at progressively increasing intervals to reassure baby while they learn to self-settle.',
    pros: ['Well-researched', 'Faster results than fading', 'Parent presence for reassurance'],
    cons: ['Some crying involved', 'Requires consistency'],
  },
  extinction: {
    label: 'Full Extinction (CIO)',
    description: 'Put baby down awake and don\'t return until morning (or next feed time). Often the fastest method.',
    pros: ['Quickest results', 'Simple protocol'],
    cons: ['Difficult for parents', 'Not suitable for all ages'],
  },
  chair: {
    label: 'Sleep Lady Shuffle / Chair Method',
    description: 'Sit next to the crib until baby sleeps, then gradually move the chair toward the door over several weeks.',
    pros: ['Minimal crying', 'Parent stays present'],
    cons: ['Takes 4-6 weeks', 'Parent presence can become a new sleep crutch'],
  },
  fading: {
    label: 'Fading / Gradual Withdrawal',
    description: 'Gradually reduce your involvement in getting baby to sleep (e.g., rocking less, shorter feeds) over time.',
    pros: ['Very gentle', 'Works well for feeding-to-sleep associations'],
    cons: ['Slowest method', 'Requires incremental tracking'],
  },
}

// Ferber check-in interval table (minutes)
export const FERBER_SCHEDULES: FerberSchedule[] = [
  { night: 1, intervals: [3, 5, 10] },
  { night: 2, intervals: [5, 10, 12] },
  { night: 3, intervals: [10, 12, 15] },
  { night: 4, intervals: [12, 15, 17] },
  { night: 5, intervals: [15, 17, 20] },
  { night: 6, intervals: [17, 20, 25] },
  { night: 7, intervals: [20, 25, 30] },
]

export const CHAIR_POSITIONS: ChairPosition[] = [
  { week: 1, label: 'Beside crib', description: 'Sit in a chair directly next to the crib' },
  { week: 2, label: 'Middle of room', description: 'Move chair halfway between crib and door' },
  { week: 3, label: 'Doorway', description: 'Sit at the doorway of the room' },
  { week: 4, label: 'Outside door', description: 'Sit just outside the door, in baby\'s line of sight' },
  { week: 5, label: 'Graduate', description: 'Baby falls asleep independently' },
]
