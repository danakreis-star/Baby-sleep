import { useNavigate } from 'react-router-dom'
import { BabyProfileForm } from '@/components/baby/BabyProfileForm'
import { ROUTES } from '@/constants/routes'

export function Onboarding() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-night-900 flex flex-col px-6 pt-16 pb-8">
      <div className="text-center mb-10">
        <div className="text-6xl mb-4">🌙</div>
        <h1 className="text-3xl font-bold text-white">Baby Sleep Tracker</h1>
        <p className="text-white/50 mt-2 text-sm">Science-based sleep guidance for you and your baby</p>
      </div>
      <div className="max-w-sm mx-auto w-full">
        <h2 className="text-lg font-semibold text-white mb-4">Add your baby</h2>
        <BabyProfileForm onSaved={() => navigate(ROUTES.DASHBOARD)} />
      </div>
    </div>
  )
}
