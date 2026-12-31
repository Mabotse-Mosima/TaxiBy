import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { DayKey, PlaceField } from '@/src/data/types'

export type Screen =
  | { name: 'splash' }
  | { name: 'login' }
  | { name: 'otp'; phone: string; signUp?: { name: string; homeArea: string } }
  | {
      name: 'register'
      phone?: string
      phoneVerified?: boolean
      initialName?: string
      initialHomeArea?: string
      startAt?: 'name' | 'phone' | 'area'
    }
  | { name: 'home' }
  | { name: 'search' }
  | { name: 'rank'; rankId: string }
  | { name: 'chooseTaxi'; rankId: string; destinationId: string }
  | { name: 'seatRequest'; departureId: string }
  | { name: 'seatWaiting'; tripId: string }
  | { name: 'ticket'; tripId: string }
  | { name: 'longHaul'; destinationId?: string; day?: DayKey }
  | { name: 'longHaulBooking'; departureId: string }
  | { name: 'townRide' }
  | { name: 'placePicker'; field: PlaceField }
  | { name: 'finding' }
  | { name: 'ride' }
  | { name: 'rideDone' }
  | { name: 'flex' }
  | { name: 'party' }
  | { name: 'trips' }
  | { name: 'profile' }
  | { name: 'apply' }

export type TabKey = 'taxis' | 'ride' | 'trips' | 'profile'

const TAB_ROOTS: Record<TabKey, Screen> = {
  taxis: { name: 'home' },
  ride: { name: 'townRide' },
  trips: { name: 'trips' },
  profile: { name: 'profile' },
}

type NavState = { stack: Screen[]; key: number }

type NavContextValue = {
  current: Screen
  key: number
  navigate: (screen: Screen) => void
  replace: (screen: Screen) => void
  back: () => void
  reset: (screens: Screen[]) => void
  goTab: (tab: TabKey) => void
}

const NavContext = createContext<NavContextValue | null>(null)

export function NavProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<NavState>({
    stack: [{ name: 'splash' }],
    key: 0,
  })

  const navigate = useCallback((screen: Screen) => {
    setState((prev) => ({ stack: [...prev.stack, screen], key: prev.key + 1 }))
  }, [])

  const replace = useCallback((screen: Screen) => {
    setState((prev) => ({
      stack: [...prev.stack.slice(0, -1), screen],
      key: prev.key + 1,
    }))
  }, [])

  const back = useCallback(() => {
    setState((prev) => ({
      stack: prev.stack.length > 1 ? prev.stack.slice(0, -1) : prev.stack,
      key: prev.key + 1,
    }))
  }, [])

  const reset = useCallback((screens: Screen[]) => {
    setState((prev) => ({ stack: screens, key: prev.key + 1 }))
  }, [])

  const goTab = useCallback((tab: TabKey) => {
    setState((prev) => ({ stack: [TAB_ROOTS[tab]], key: prev.key + 1 }))
  }, [])

  const value = useMemo<NavContextValue>(
    () => ({
      current: state.stack[state.stack.length - 1],
      key: state.key,
      navigate,
      replace,
      back,
      reset,
      goTab,
    }),
    [state, navigate, replace, back, reset, goTab],
  )

  return <NavContext.Provider value={value}>{children}</NavContext.Provider>
}

export function useNav(): NavContextValue {
  const context = useContext(NavContext)
  if (!context) throw new Error('useNav must be used inside NavProvider')
  return context
}
