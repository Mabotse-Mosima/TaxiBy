import type {
  DayKey,
  Departure,
  Destination,
  Driver,
  FlexForm,
  FlexWhen,
  PartySession,
  PlaceField,
  Rank,
  Trip,
  User,
} from './types'

/** Local areas offered when a passenger registers. */
export const HOME_AREAS = [
  'Marapong',
  'Shongwane',
  'Steve Biko',
  'RDP section',
  'Town centre',
]

export const SEED_ACCOUNTS: User[] = [
  { name: 'Thandi Mokoena', phone: '+27 82 123 4567', homeArea: 'Marapong' },
]

export const SEED_RANKS: Rank[] = [
  {
    id: 'lephalale',
    name: 'Lephalale Taxi Rank',
    address: 'Nelson Mandela Drive, Lephalale',
    distanceM: 320,
    openUntil: '20:00',
    taxisLoading: 5,
    lat: -23.6656,
    lng: 27.7438,
  },
  {
    id: 'marapong',
    name: 'Marapong Rank',
    address: 'Marapong, Lephalale',
    distanceM: 9400,
    openUntil: '20:00',
    taxisLoading: 3,
    lat: -23.621,
    lng: 27.826,
  },
]

export const DESTINATIONS: Destination[] = [
  {
    id: 'shongwane',
    name: 'Shongwane',
    kind: 'seat',
    detail: 'Taxi from Lephalale Taxi Rank · from R18',
    lat: -23.628,
    lng: 27.809,
    fromCents: 1800,
  },
  {
    id: 'marapong',
    name: 'Marapong',
    kind: 'seat',
    detail: 'Taxi from Lephalale Taxi Rank · from R20',
    lat: -23.621,
    lng: 27.826,
    fromCents: 2000,
  },
  {
    id: 'pretoria',
    name: 'Pretoria',
    kind: 'longhaul',
    detail: 'Long distance · scheduled from R420',
    lat: -25.7479,
    lng: 28.2293,
    fromCents: 42000,
    travelMinutes: 210,
  },
  {
    id: 'polokwane',
    name: 'Polokwane',
    kind: 'longhaul',
    detail: 'Long distance · scheduled from R260',
    lat: -23.9045,
    lng: 29.4689,
    fromCents: 26000,
    travelMinutes: 150,
  },
  {
    id: 'clinic',
    name: 'Near the clinic',
    kind: 'town',
    detail: 'RDP section, Lephalale',
    lat: -23.6705,
    lng: 27.7385,
  },
  {
    id: 'shoprite',
    name: 'Shoprite',
    kind: 'town',
    detail: 'Town centre, Lephalale',
    lat: -23.6615,
    lng: 27.7465,
  },
  {
    id: 'mall',
    name: 'Lephalale Mall',
    kind: 'town',
    detail: 'Nelson Mandela Drive',
    lat: -23.664,
    lng: 27.7422,
  },
  {
    id: 'town-centre',
    name: 'Town centre',
    kind: 'town',
    detail: 'Lephalale CBD',
    lat: -23.665,
    lng: 27.7445,
  },
  {
    id: 'swimming-pool',
    name: 'Swimming pool',
    kind: 'town',
    detail: 'Lephalale',
    lat: -23.6584,
    lng: 27.7488,
  },
  {
    id: 'home',
    name: 'Home address',
    kind: 'town',
    detail: 'Marapong',
    lat: -23.624,
    lng: 27.821,
  },
]

export function findDestination(id: string): Destination | undefined {
  return DESTINATIONS.find((place) => place.id === id)
}

export const TOWN_SEARCH_IDS = ['shoprite', 'mall', 'town-centre', 'swimming-pool']

export const PLACE_OPTIONS: Record<PlaceField, string[]> = {
  townPickup: ['clinic', 'town-centre', 'mall', 'marapong'],
  townDropoff: ['shoprite', 'mall', 'swimming-pool', 'town-centre', 'marapong'],
  flexPickup: ['home', 'marapong', 'town-centre', 'clinic'],
  flexDropoff: ['swimming-pool', 'mall', 'town-centre', 'shoprite'],
}

export const SEAT_TOTAL = 15

export const SEED_DEPARTURES: Departure[] = [
  {
    id: 'dep-sho-1400',
    rankId: 'lephalale',
    kind: 'seat',
    destinationId: 'shongwane',
    destinationName: 'Shongwane',
    day: 'today',
    time: '14:00',
    estimated: true,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 9,
    fareCents: 1800,
    leaveInMin: 12,
  },
  {
    id: 'dep-mar-1420',
    rankId: 'lephalale',
    kind: 'seat',
    destinationId: 'marapong',
    destinationName: 'Marapong',
    day: 'today',
    time: '14:20',
    estimated: true,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 0,
    fareCents: 2000,
  },
  {
    id: 'dep-sho-1440',
    rankId: 'lephalale',
    kind: 'seat',
    destinationId: 'shongwane',
    destinationName: 'Shongwane',
    day: 'today',
    time: '14:40',
    estimated: true,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 0,
    fareCents: 1800,
  },
  {
    id: 'dep-mar-1500',
    rankId: 'lephalale',
    kind: 'seat',
    destinationId: 'marapong',
    destinationName: 'Marapong',
    day: 'today',
    time: '15:00',
    estimated: true,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 0,
    fareCents: 2000,
  },
  {
    id: 'dep-pre-1530',
    rankId: 'lephalale',
    kind: 'longhaul',
    destinationId: 'pretoria',
    destinationName: 'Pretoria',
    day: 'today',
    time: '15:30',
    estimated: false,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 14,
    fareCents: 42000,
  },
  {
    id: 'dep-pol-1600',
    rankId: 'lephalale',
    kind: 'longhaul',
    destinationId: 'polokwane',
    destinationName: 'Polokwane',
    day: 'today',
    time: '16:00',
    estimated: false,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 8,
    fareCents: 26000,
  },
  {
    id: 'dep-pre-tom-0600',
    rankId: 'lephalale',
    kind: 'longhaul',
    destinationId: 'pretoria',
    destinationName: 'Pretoria',
    day: 'tomorrow',
    time: '06:00',
    estimated: false,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 14,
    fareCents: 42000,
  },
  {
    id: 'dep-pol-tom-0800',
    rankId: 'lephalale',
    kind: 'longhaul',
    destinationId: 'polokwane',
    destinationName: 'Polokwane',
    day: 'tomorrow',
    time: '08:00',
    estimated: false,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 4,
    fareCents: 26000,
  },
  {
    id: 'dep-pol-tom-1300',
    rankId: 'lephalale',
    kind: 'longhaul',
    destinationId: 'polokwane',
    destinationName: 'Polokwane',
    day: 'tomorrow',
    time: '13:00',
    estimated: false,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 9,
    fareCents: 26000,
  },
  {
    id: 'dep-pre-tom-1400',
    rankId: 'lephalale',
    kind: 'longhaul',
    destinationId: 'pretoria',
    destinationName: 'Pretoria',
    day: 'tomorrow',
    time: '14:00',
    estimated: false,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 6,
    fareCents: 42000,
  },
  {
    id: 'dep-pre-sat-0600',
    rankId: 'lephalale',
    kind: 'longhaul',
    destinationId: 'pretoria',
    destinationName: 'Pretoria',
    day: 'sat',
    time: '06:00',
    estimated: false,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 2,
    fareCents: 42000,
  },
  {
    id: 'dep-pol-sat-0800',
    rankId: 'lephalale',
    kind: 'longhaul',
    destinationId: 'polokwane',
    destinationName: 'Polokwane',
    day: 'sat',
    time: '08:00',
    estimated: false,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 5,
    fareCents: 26000,
  },
  {
    id: 'dep-pre-sat-0900',
    rankId: 'lephalale',
    kind: 'longhaul',
    destinationId: 'pretoria',
    destinationName: 'Pretoria',
    day: 'sat',
    time: '09:00',
    estimated: false,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 11,
    fareCents: 42000,
  },
  {
    id: 'dep-pol-sat-1400',
    rankId: 'lephalale',
    kind: 'longhaul',
    destinationId: 'polokwane',
    destinationName: 'Polokwane',
    day: 'sat',
    time: '14:00',
    estimated: false,
    seatsTotal: SEAT_TOTAL,
    seatsTaken: 7,
    fareCents: 26000,
  },
]

export const DAYS: { id: DayKey; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'tomorrow', label: 'Tomorrow' },
  { id: 'sat', label: 'Sat' },
]

export const LONG_HAUL_DESTINATIONS = ['pretoria', 'polokwane']

const seedNow = Date.now()

export const SEED_TRIPS: Trip[] = [
  {
    id: 'trip-seed-pretoria',
    kind: 'longhaul',
    status: 'upcoming',
    title: 'Lephalale → Pretoria',
    sub: 'Tomorrow · departs 06:00 · 1 seat',
    fareCents: 42000,
    createdAt: seedNow - 60_000,
    departureId: 'dep-pre-tom-0600',
    ticket: {
      route: 'Lephalale → Pretoria',
      badge: 'Scheduled',
      departLabel: 'Tomorrow 06:00',
      arriveBy: '05:30',
      seats: [15],
      code: '9F3A',
    },
  },
  {
    id: 'trip-seed-klink',
    kind: 'townride',
    status: 'done',
    title: 'Near the clinic → Shoprite',
    sub: 'TownRide · R35',
    fareCents: 3500,
    createdAt: seedNow - 86_400_000 * 2,
  },
  {
    id: 'trip-seed-shongwane',
    kind: 'seat',
    status: 'done',
    title: 'Lephalale → Shongwane',
    sub: 'Taxi seat · R18',
    fareCents: 1800,
    createdAt: seedNow - 86_400_000 * 3,
  },
  {
    id: 'trip-seed-marapong',
    kind: 'seat',
    status: 'done',
    title: 'Lephalale → Marapong',
    sub: 'Taxi seat · R20',
    fareCents: 2000,
    createdAt: seedNow - 86_400_000 * 4,
  },
]

export const TOWN_RIDE_FARE_CENTS = 3500
export const TOWN_RIDE_NEARBY_DRIVERS = 4
export const TOWN_RIDE_NEAREST_MIN = 4

export const SEED_DRIVER: Driver = {
  name: 'Sipho',
  badge: 'TR-014',
  vehicle: 'White Toyota Corolla',
  plate: 'L 456 XYZ',
  initial: 'S',
}

export const SEED_PARTY: PartySession = {
  id: 'party-mos',
  venue: 'Mo’s Place',
  subtitle: 'Marapong · Sat 20:00 · R50 a seat',
  dayLabel: 'Sat 20:00',
  areas: [
    { id: 'steve-biko', name: 'Steve Biko', going: 2 },
    { id: 'shongwane-1', name: 'Shongwane 1', going: 2 },
    { id: 'shongwane-3', name: 'Shongwane 3', going: 1 },
  ],
  seatsBooked: 5,
  seatsNeeded: 8,
  fareCents: 5000,
  joined: false,
  pickupAreaId: null,
  returnTrip: true,
}

export const FLEX_WHEN_OPTIONS: FlexWhen[] = [
  { id: 'sat-0900', label: 'Saturday · 09:00' },
  { id: 'sat-1400', label: 'Saturday · 14:00' },
  { id: 'sun-0900', label: 'Sunday · 09:00' },
]

export const SEED_FLEX_FORM: FlexForm = {
  pickupId: 'home',
  destinationId: 'swimming-pool',
  whenId: 'sat-0900',
  people: 9,
  returnTrip: true,
}

export function flexFareCents(people: number): number {
  return people <= 10 ? 24000 : 30000
}

/** Pickup → Shoprite, used for the TownRide map and progress simulation. */
export const RIDE_ROUTE: [number, number][] = [
  [-23.6705, 27.7385],
  [-23.6682, 27.7406],
  [-23.6658, 27.7428],
  [-23.6636, 27.7448],
  [-23.6624, 27.7458],
  [-23.6615, 27.7465],
]

/** The driver's short approach to the pickup point. */
export const DRIVER_APPROACH: [number, number][] = [
  [-23.6768, 27.7318],
  [-23.6746, 27.7342],
  [-23.6726, 27.7366],
  [-23.6705, 27.7385],
]

/** Nearby TownRide drivers shown around town before a ride is requested. */
export const NEARBY_DRIVER_MARKERS: { id: string; lat: number; lng: number }[] = [
  { id: 'near-1', lat: -23.6672, lng: 27.7448 },
  { id: 'near-2', lat: -23.6628, lng: 27.7412 },
  { id: 'near-3', lat: -23.6698, lng: 27.7468 },
  { id: 'near-4', lat: -23.6642, lng: 27.7488 },
]

