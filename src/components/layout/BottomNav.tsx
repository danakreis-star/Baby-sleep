import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Moon, Lightbulb, Clock, Dumbbell } from 'lucide-react'
import { ROUTES } from '@/constants/routes'
import { cn } from '@/utils/cn'

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, icon: LayoutDashboard, label: 'Home' },
  { to: ROUTES.LOG, icon: Moon, label: 'Log' },
  { to: ROUTES.RECOMMENDATIONS, icon: Lightbulb, label: 'Guide' },
  { to: ROUTES.HISTORY, icon: Clock, label: 'History' },
  { to: ROUTES.TRAINING, icon: Dumbbell, label: 'Train' },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-night-900/95 backdrop-blur-md border-t border-white/10 z-40 safe-area-pb">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all min-w-[56px]',
                isActive ? 'text-indigo-400' : 'text-white/40 hover:text-white/70'
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
                <span className="text-xs font-medium">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
