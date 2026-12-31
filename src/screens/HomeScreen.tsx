import { useMemo } from 'react'
import {
  Bus,
  Car,
  ChevronRight,
  Clock,
  MapPin,
  Moon,
  Route,
  Search,
  Users,
} from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { ListRow } from '@/src/components/ListRow'
import { MapView, type MapMarker } from '@/src/components/MapView'
import { TabScreen } from '@/src/components/Screen'
import { SEED_RANKS } from '@/src/data/seed'
import { formatDistance, pluralSeats, timeLabel } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const HOME_CENTER: [number, number] = [-23.642, 27.786]
const HOME_ZOOM = 12

function Chevron() {
  return <ChevronRight size={18} className="text-muted shrink-0" aria-hidden="true" />
}

export function HomeScreen() {
  const { navigate, goTab } = useNav()
  const { user, departures, party } = useTaxiBy()

  const lephalale = SEED_RANKS[0]
  const marapong = SEED_RANKS[1]
  const initial = (user?.name ?? 'Thandi').charAt(0).toUpperCase()

  const nextShongwane = useMemo(() => {
    return departures
      .filter(
        (departure) =>
          departure.rankId === 'lephalale' &&
          departure.kind === 'seat' &&
          departure.destinationId === 'shongwane' &&
          departure.day === 'today' &&
          departure.seatsTotal - departure.seatsTaken > 0,
      )
      .sort((a, b) => a.time.localeCompare(b.time))[0]
  }, [departures])

  const markers = useMemo<MapMarker[]>(
    () => [
      {
        id: 'rank-lephalale',
        kind: 'rank',
        lat: lephalale.lat,
        lng: lephalale.lng,
        label: 'Lephalale Taxi Rank',
        z: 3,
      },
      {
        id: 'rank-marapong',
        kind: 'rank-muted',
        lat: marapong.lat,
        lng: marapong.lng,
        label: 'Marapong Rank',
        z: 1,
      },
    ],
    [lephalale, marapong],
  )

  const shongwaneSeatsLeft = nextShongwane
    ? nextShongwane.seatsTotal - nextShongwane.seatsTaken
    : 0

  return (
    <TabScreen active="taxis">
      <div className="home-map">
        <MapView center={HOME_CENTER} zoom={HOME_ZOOM} markers={markers} />
        <div className="home-map__top">
          <span className="map-pill">
            <MapPin size={16} aria-hidden="true" />
            Lephalale
          </span>
          <button
            type="button"
            className="avatar"
            aria-label="Open profile"
            onClick={() => goTab('profile')}
          >
            {initial}
          </button>
        </div>
      </div>

      <div className="home-sheet">
        <div className="sheet-grip" aria-hidden="true" />

        <button
          type="button"
          className="search-pill"
          onClick={() => navigate({ name: 'search' })}
        >
          <Search size={20} aria-hidden="true" />
          <span className="flex-1 text-left text-[18px] font-semibold tracking-[-0.02em]">
            Where to?
          </span>
          <span className="search-pill__chip">Now</span>
        </button>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            className="tile"
            onClick={() => navigate({ name: 'rank', rankId: 'lephalale' })}
          >
            <span className="tile__icon">
              <Bus size={20} aria-hidden="true" />
            </span>
            <span className="tile__label">Taxis at the rank</span>
            <span className="tile__sub">See what’s loading</span>
          </button>

          <button type="button" className="tile" onClick={() => goTab('ride')}>
            <span className="tile__icon">
              <Car size={20} aria-hidden="true" />
            </span>
            <span className="tile__label">Request a ride</span>
            <span className="tile__sub">Fixed fare R35</span>
          </button>

          <button
            type="button"
            className="tile"
            onClick={() => navigate({ name: 'longHaul' })}
          >
            <span className="tile__icon">
              <Route size={20} aria-hidden="true" />
            </span>
            <span className="tile__label">Long distance</span>
            <span className="tile__sub">Pretoria from R420</span>
          </button>

          <button
            type="button"
            className="tile"
            onClick={() => navigate({ name: 'flex' })}
          >
            <span className="tile__icon">
              <Users size={20} aria-hidden="true" />
            </span>
            <span className="tile__label">Family trip</span>
            <span className="tile__sub">Private minibus</span>
          </button>
        </div>

        <button
          type="button"
          className="night-banner"
          onClick={() => navigate({ name: 'party' })}
        >
          <span className="night-banner__icon">
            <Moon size={20} aria-hidden="true" />
          </span>
          <span className="flex-1">
            <span className="block text-[15px] font-semibold tracking-[-0.01em]">
              Night out
            </span>
            <span className="mt-0.5 block text-xs leading-snug text-white/65">
              Sat 20:00 · {party.venue} · {party.seatsBooked} of {party.seatsNeeded} seats
              booked
            </span>
          </span>
          <ChevronRight size={18} className="shrink-0 text-white/60" aria-hidden="true" />
        </button>

        <h2 className="mt-7 mb-1 text-[16px] font-semibold tracking-[-0.015em]">Near you</h2>
        <div>
          <ListRow
            icon={<Bus size={20} aria-hidden="true" />}
            iconTone="gold"
            title="Lephalale Taxi Rank"
            sub={`${formatDistance(lephalale.distanceM)} · Open until ${lephalale.openUntil} · ${lephalale.taxisLoading} taxis loading`}
            right={<Chevron />}
            onClick={() => navigate({ name: 'rank', rankId: 'lephalale' })}
          />
          <ListRow
            icon={<MapPin size={20} aria-hidden="true" />}
            title="Marapong Rank"
            sub={`${formatDistance(marapong.distanceM)} · Open until ${marapong.openUntil} · ${marapong.taxisLoading} taxis loading`}
            right={<Chevron />}
            onClick={() => navigate({ name: 'rank', rankId: 'marapong' })}
          />
          {nextShongwane ? (
            <ListRow
              icon={<Clock size={20} aria-hidden="true" />}
              title="Shongwane"
              sub={`Next taxi ${timeLabel(nextShongwane)} · ${pluralSeats(shongwaneSeatsLeft)} left`}
              right={<Chevron />}
              onClick={() =>
                navigate({
                  name: 'chooseTaxi',
                  rankId: 'lephalale',
                  destinationId: 'shongwane',
                })
              }
            />
          ) : null}
        </div>
      </div>
    </TabScreen>
  )
}
