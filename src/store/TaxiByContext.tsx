import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  FLEX_WHEN_OPTIONS,
  SEED_ACCOUNTS,
  SEED_DEPARTURES,
  SEED_DRIVER,
  SEED_FLEX_FORM,
  SEED_PARTY,
  SEED_TRIPS,
  TOWN_RIDE_FARE_CENTS,
  findDestination,
  flexFareCents,
} from '@/src/data/seed'
import type {
  Departure,
  FlexForm,
  PartySession,
  Profile,
  Ride,
  Trip,
  User,
} from '@/src/data/types'
import { addMinutes, formatRand, pluralSeats, timeLabel } from '@/src/lib/format'

function randomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)]
  }
  return code
}

type TaxiByContextValue = {
  user: User | null
  departures: Departure[]
  trips: Trip[]
  ride: Ride | null
  townPickupId: string
  townDropoffId: string
  flexForm: FlexForm
  party: PartySession
  profile: Profile
  toastMessage: string | null
  signIn: (phone: string) => boolean
  completeSignUp: (details: User) => void
  signOut: () => void
  toast: (message: string) => void
  sendSeatRequest: (departureId: string, seats: number) => string | null
  confirmSeatRequest: (tripId: string) => void
  bookLongHaul: (departureId: string, seats: number) => string | null
  cancelTrip: (tripId: string) => void
  requestFlex: () => void
  joinParty: (areaId: string) => void
  setPartyReturn: (value: boolean) => void
  setTownPickup: (id: string) => void
  setTownDropoff: (id: string) => void
  updateFlexForm: (patch: Partial<FlexForm>) => void
  requestRide: () => string | null
  assignRide: () => void
  setRideStatus: (status: 'in_progress' | 'done') => void
  cancelRide: () => void
  clearRide: () => void
  setLanguage: (language: string) => void
  setNotifications: (patch: Partial<Pick<Profile, 'push' | 'sms'>>) => void
  submitDriverApplication: () => void
}

const TaxiByContext = createContext<TaxiByContextValue | null>(null)

export function TaxiByProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<User[]>(SEED_ACCOUNTS)
  const [user, setUser] = useState<User | null>(null)
  const [departures, setDepartures] = useState<Departure[]>(SEED_DEPARTURES)
  const [trips, setTrips] = useState<Trip[]>(SEED_TRIPS)
  const [ride, setRide] = useState<Ride | null>(null)
  const [townPickupId, setTownPickupId] = useState('clinic')
  const [townDropoffId, setTownDropoffId] = useState('shoprite')
  const [flexForm, setFlexForm] = useState<FlexForm>(SEED_FLEX_FORM)
  const [party, setParty] = useState<PartySession>(SEED_PARTY)
  const [profile, setProfile] = useState<Profile>({
    language: 'English',
    push: true,
    sms: true,
    applicationStatus: 'none',
  })
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const toastTimer = useRef<number | null>(null)
  const sequence = useRef(0)
  const tripsRef = useRef(trips)
  tripsRef.current = trips

  const nextId = useCallback((prefix: string) => {
    sequence.current += 1
    return `${prefix}-${Date.now().toString(36)}-${sequence.current}`
  }, [])

  const toast = useCallback((message: string) => {
    setToastMessage(message)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToastMessage(null), 2800)
  }, [])

  const signIn = useCallback(
    (phone: string) => {
      const account = accounts.find((item) => item.phone === phone)
      if (!account) return false
      setUser(account)
      return true
    },
    [accounts],
  )

  const completeSignUp = useCallback((details: User) => {
    setAccounts((prev) => [
      ...prev.filter((item) => item.phone !== details.phone),
      details,
    ])
    setUser(details)
  }, [])

  const signOut = useCallback(() => {
    setUser(null)
    setRide(null)
  }, [])

  const adjustSeats = useCallback((departureId: string, delta: number) => {
    setDepartures((prev) =>
      prev.map((departure) =>
        departure.id === departureId
          ? {
              ...departure,
              seatsTaken: Math.max(
                0,
                Math.min(departure.seatsTotal, departure.seatsTaken + delta),
              ),
            }
          : departure,
      ),
    )
  }, [])

  const sendSeatRequest = useCallback(
    (departureId: string, seats: number): string | null => {
      const departure = departures.find((item) => item.id === departureId)
      if (!departure) return null
      if (departure.seatsTotal - departure.seatsTaken < seats) return null

      const id = nextId('trip')
      const seatNumbers = Array.from(
        { length: seats },
        (_, index) => departure.seatsTaken + index + 1,
      )
      const trip: Trip = {
        id,
        kind: 'seat',
        status: 'waiting',
        title: `Lephalale → ${departure.destinationName}`,
        sub: `${timeLabel(departure)} taxi · ${pluralSeats(seats)} · cash`,
        fareCents: departure.fareCents * seats,
        createdAt: Date.now(),
        departureId,
        ticket: {
          route: `Lephalale → ${departure.destinationName}`,
          badge: 'Estimated',
          departLabel: timeLabel(departure),
          arriveBy: addMinutes(departure.time, -10),
          seats: seatNumbers,
          code: randomCode(),
        },
      }

      setTrips((prev) => [trip, ...prev])
      adjustSeats(departureId, seats)
      return id
    },
    [departures, adjustSeats, nextId],
  )

  const confirmSeatRequest = useCallback((tripId: string) => {
    setTrips((prev) =>
      prev.map((trip) =>
        trip.id === tripId && trip.status === 'waiting'
          ? { ...trip, status: 'upcoming' }
          : trip,
      ),
    )
  }, [])

  const bookLongHaul = useCallback(
    (departureId: string, seats: number): string | null => {
      const departure = departures.find((item) => item.id === departureId)
      if (!departure) return null
      if (departure.seatsTotal - departure.seatsTaken < seats) return null

      const id = nextId('trip')
      const seatNumbers = Array.from(
        { length: seats },
        (_, index) => departure.seatsTaken + index + 1,
      )
      const dayWord =
        departure.day === 'today'
          ? 'Today'
          : departure.day === 'tomorrow'
            ? 'Tomorrow'
            : 'Sat'
      const trip: Trip = {
        id,
        kind: 'longhaul',
        status: 'upcoming',
        title: `Lephalale → ${departure.destinationName}`,
        sub: `${dayWord} · departs ${departure.time} · ${pluralSeats(seats)}`,
        fareCents: departure.fareCents * seats,
        createdAt: Date.now(),
        departureId,
        ticket: {
          route: `Lephalale → ${departure.destinationName}`,
          badge: 'Scheduled',
          departLabel:
            departure.day === 'today'
              ? departure.time
              : `${dayWord} ${departure.time}`,
          arriveBy: addMinutes(departure.time, -30),
          seats: seatNumbers,
          code: randomCode(),
        },
      }

      setTrips((prev) => [trip, ...prev])
      adjustSeats(departureId, seats)
      return id
    },
    [departures, adjustSeats, nextId],
  )

  const cancelTrip = useCallback(
    (tripId: string) => {
      const trip = tripsRef.current.find((item) => item.id === tripId)
      if (!trip) return

      setTrips((prev) =>
        prev.map((item) =>
          item.id === tripId ? { ...item, status: 'cancelled' } : item,
        ),
      )

      const holdsSeats = trip.kind === 'seat' || trip.kind === 'longhaul'
      if (
        trip.departureId &&
        holdsSeats &&
        (trip.status === 'waiting' || trip.status === 'upcoming')
      ) {
        adjustSeats(trip.departureId, -(trip.ticket?.seats.length ?? 0))
      }

      toast(trip.kind === 'townride' ? 'Ride cancelled' : 'Booking cancelled')
    },
    [adjustSeats, toast],
  )

  const requestFlex = useCallback(() => {
    const destination = findDestination(flexForm.destinationId)
    if (!destination) return
    const when =
      FLEX_WHEN_OPTIONS.find((option) => option.id === flexForm.whenId) ??
      FLEX_WHEN_OPTIONS[0]

    const id = nextId('trip')
    const trip: Trip = {
      id,
      kind: 'flex',
      status: 'waiting',
      title: `Family trip · ${destination.name}`,
      sub: `${when.label} · ${flexForm.people} people · marshal assigning`,
      fareCents: flexFareCents(flexForm.people),
      createdAt: Date.now(),
    }

    setTrips((prev) => [trip, ...prev])
    toast('Request sent. A marshal will confirm your taxi.')

    window.setTimeout(() => {
      const current = tripsRef.current.find((item) => item.id === id)
      if (!current || current.status !== 'waiting') return
      setTrips((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: 'upcoming',
                sub: `${when.label} · ${flexForm.people} people · Sipho will call you`,
              }
            : item,
        ),
      )
      toast('Marshal confirmed · Sipho will call you to arrange pickup')
    }, 5000)
  }, [flexForm, nextId, toast])

  const joinParty = useCallback(
    (areaId: string) => {
      if (party.joined) return
      const area = party.areas.find((item) => item.id === areaId)
      if (!area) return

      setParty({
        ...party,
        joined: true,
        pickupAreaId: areaId,
        seatsBooked: party.seatsBooked + 1,
        areas: party.areas.map((item) =>
          item.id === areaId ? { ...item, going: item.going + 1 } : item,
        ),
      })

      const trip: Trip = {
        id: nextId('trip'),
        kind: 'party',
        status: 'upcoming',
        title: `Night out · ${party.venue}`,
        sub: `${party.dayLabel} · pickup ${area.name}${party.returnTrip ? ' · return booked' : ''}`,
        fareCents: party.fareCents,
        createdAt: Date.now(),
      }
      setTrips((prev) => [trip, ...prev])
      toast('You’re in. We confirm once 8 seats are booked.')
    },
    [party, nextId, toast],
  )

  const setPartyReturn = useCallback((value: boolean) => {
    setParty((prev) => (prev.joined ? prev : { ...prev, returnTrip: value }))
  }, [])

  const setTownPickup = useCallback((id: string) => {
    setTownPickupId(id)
    setTownDropoffId((prev) =>
      prev === id ? (id === 'shoprite' ? 'mall' : 'shoprite') : prev,
    )
  }, [])

  const setTownDropoff = useCallback((id: string) => {
    setTownDropoffId(id)
    setTownPickupId((prev) =>
      prev === id ? (id === 'clinic' ? 'town-centre' : 'clinic') : prev,
    )
  }, [])

  const updateFlexForm = useCallback((patch: Partial<FlexForm>) => {
    setFlexForm((prev) => ({ ...prev, ...patch }))
  }, [])

  const requestRide = useCallback((): string | null => {
    const pickup = findDestination(townPickupId)
    const dropoff = findDestination(townDropoffId)
    if (!pickup || !dropoff) return null

    const id = nextId('ride')
    setRide({
      id,
      pickupId: pickup.id,
      dropoffId: dropoff.id,
      pickupName: pickup.name,
      dropoffName: dropoff.name,
      fareCents: TOWN_RIDE_FARE_CENTS,
      status: 'finding',
      driver: SEED_DRIVER,
      etaMin: 3,
      tripMin: 6,
      distanceKm: 4.2,
    })
    return id
  }, [townPickupId, townDropoffId, nextId])

  const assignRide = useCallback(() => {
    if (!ride || ride.status !== 'finding') return
    setRide({ ...ride, status: 'arriving' })

    const trip: Trip = {
      id: nextId('trip'),
      kind: 'townride',
      status: 'active',
      title: `${ride.pickupName} → ${ride.dropoffName}`,
      sub: `TownRide · ${ride.driver.name} · cash`,
      fareCents: ride.fareCents,
      createdAt: Date.now(),
      rideId: ride.id,
    }
    setTrips((prev) => [trip, ...prev])
  }, [ride, nextId])

  const setRideStatus = useCallback((status: 'in_progress' | 'done') => {
    setRide((prev) => (prev ? { ...prev, status } : prev))
    if (status === 'done') {
      setTrips((prev) =>
        prev.map((trip) =>
          trip.kind === 'townride' && trip.status === 'active'
            ? { ...trip, status: 'done', sub: `TownRide · ${formatRand(trip.fareCents)}` }
            : trip,
        ),
      )
    }
  }, [])

  const cancelRide = useCallback(() => {
    setTrips((prev) =>
      prev.map((trip) =>
        trip.kind === 'townride' && trip.status === 'active'
          ? { ...trip, status: 'cancelled' }
          : trip,
      ),
    )
    setRide(null)
    toast('Ride cancelled')
  }, [toast])

  const clearRide = useCallback(() => {
    setRide(null)
  }, [])

  const setLanguage = useCallback((language: string) => {
    setProfile((prev) => ({ ...prev, language }))
  }, [])

  const setNotifications = useCallback(
    (patch: Partial<Pick<Profile, 'push' | 'sms'>>) => {
      setProfile((prev) => ({ ...prev, ...patch }))
    },
    [],
  )

  const submitDriverApplication = useCallback(() => {
    setProfile((prev) => ({ ...prev, applicationStatus: 'submitted' }))
    toast('Submitted. Your association will review your documents.')
  }, [toast])

  const value = useMemo<TaxiByContextValue>(
    () => ({
      user,
      departures,
      trips,
      ride,
      townPickupId,
      townDropoffId,
      flexForm,
      party,
      profile,
      toastMessage,
      signIn,
      completeSignUp,
      signOut,
      toast,
      sendSeatRequest,
      confirmSeatRequest,
      bookLongHaul,
      cancelTrip,
      requestFlex,
      joinParty,
      setPartyReturn,
      setTownPickup,
      setTownDropoff,
      updateFlexForm,
      requestRide,
      assignRide,
      setRideStatus,
      cancelRide,
      clearRide,
      setLanguage,
      setNotifications,
      submitDriverApplication,
    }),
    [
      user,
      departures,
      trips,
      ride,
      townPickupId,
      townDropoffId,
      flexForm,
      party,
      profile,
      toastMessage,
      signIn,
      completeSignUp,
      signOut,
      toast,
      sendSeatRequest,
      confirmSeatRequest,
      bookLongHaul,
      cancelTrip,
      requestFlex,
      joinParty,
      setPartyReturn,
      setTownPickup,
      setTownDropoff,
      updateFlexForm,
      requestRide,
      assignRide,
      setRideStatus,
      cancelRide,
      clearRide,
      setLanguage,
      setNotifications,
      submitDriverApplication,
    ],
  )

  return <TaxiByContext.Provider value={value}>{children}</TaxiByContext.Provider>
}

export function useTaxiBy(): TaxiByContextValue {
  const context = useContext(TaxiByContext)
  if (!context) throw new Error('useTaxiBy must be used inside TaxiByProvider')
  return context
}
