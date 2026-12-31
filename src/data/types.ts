export type DayKey = 'today' | 'tomorrow' | 'sat'

export type Rank = {
  id: string
  name: string
  address: string
  distanceM: number
  openUntil: string
  taxisLoading: number
  lat: number
  lng: number
}

export type DestinationKind = 'seat' | 'longhaul' | 'town'

export type Destination = {
  id: string
  name: string
  kind: DestinationKind
  detail: string
  lat: number
  lng: number
  fromCents?: number
  travelMinutes?: number
}

export type Departure = {
  id: string
  rankId: string
  kind: 'seat' | 'longhaul'
  destinationId: string
  destinationName: string
  day: DayKey
  time: string
  estimated: boolean
  seatsTotal: number
  seatsTaken: number
  fareCents: number
  leaveInMin?: number
}

export type Driver = {
  name: string
  badge: string
  vehicle: string
  plate: string
  initial: string
}

export type RideStatus = 'finding' | 'arriving' | 'in_progress' | 'done' | 'cancelled'

export type Ride = {
  id: string
  pickupId: string
  dropoffId: string
  pickupName: string
  dropoffName: string
  fareCents: number
  status: RideStatus
  driver: Driver
  etaMin: number
  tripMin: number
  distanceKm: number
}

export type Ticket = {
  route: string
  badge: string
  departLabel: string
  arriveBy?: string
  seats: number[]
  code: string
}

export type TripKind = 'seat' | 'longhaul' | 'townride' | 'flex' | 'party'

export type TripStatus = 'waiting' | 'upcoming' | 'active' | 'done' | 'cancelled'

export type Trip = {
  id: string
  kind: TripKind
  status: TripStatus
  title: string
  sub: string
  fareCents: number
  createdAt: number
  ticket?: Ticket
  departureId?: string
  rideId?: string
}

export type PartyArea = {
  id: string
  name: string
  going: number
}

export type PartySession = {
  id: string
  venue: string
  subtitle: string
  dayLabel: string
  areas: PartyArea[]
  seatsBooked: number
  seatsNeeded: number
  fareCents: number
  joined: boolean
  pickupAreaId: string | null
  returnTrip: boolean
}

export type FlexWhen = {
  id: string
  label: string
}

export type FlexForm = {
  pickupId: string
  destinationId: string
  whenId: string
  people: number
  returnTrip: boolean
}

export type User = {
  name: string
  phone: string
  homeArea: string
}

export type Profile = {
  language: string
  push: boolean
  sms: boolean
  applicationStatus: 'none' | 'submitted'
}

export type PlaceField = 'townPickup' | 'townDropoff' | 'flexPickup' | 'flexDropoff'
