export interface BabyProfile {
  id: string
  name: string
  dateOfBirth: string // "YYYY-MM-DD"
  avatarColor: string
  createdAt: string
  updatedAt: string
}

export interface BabyAge {
  totalDays: number
  weeks: number
  months: number
  displayString: string
}
