import { Bus, Car, Ticket, User } from 'lucide-react'
import { useNav, type TabKey } from '@/src/app/navigation'
import { cn } from '@/lib/utils'

const TABS: { key: TabKey; label: string; icon: typeof Bus }[] = [
  { key: 'taxis', label: 'Taxis', icon: Bus },
  { key: 'ride', label: 'Ride', icon: Car },
  { key: 'trips', label: 'Trips', icon: Ticket },
  { key: 'profile', label: 'Profile', icon: User },
]

export function BottomNav({ active }: { active: TabKey }) {
  const { goTab } = useNav()

  return (
    <nav className="bottom-nav" aria-label="Main">
      {TABS.map(({ key, label, icon: Icon }) => {
        const isActive = key === active
        return (
          <button
            key={key}
            type="button"
            className={cn('bottom-nav__btn', isActive && 'is-active')}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => goTab(key)}
          >
            <span className="bottom-nav__icon">
              <Icon size={22} strokeWidth={2} aria-hidden="true" />
            </span>
            {label}
          </button>
        )
      })}
    </nav>
  )
}
