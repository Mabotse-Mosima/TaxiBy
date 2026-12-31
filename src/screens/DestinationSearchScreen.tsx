import { useState } from 'react'
import { Bus, Car, ChevronLeft, ChevronRight, Route, Search } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { ListRow } from '@/src/components/ListRow'
import { DESTINATIONS, TOWN_SEARCH_IDS, findDestination } from '@/src/data/seed'
import type { Destination } from '@/src/data/types'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const TAXI_DESTINATIONS = DESTINATIONS.filter(
  (destination) => destination.kind === 'seat' || destination.kind === 'longhaul',
)

const TOWN_DESTINATIONS = TOWN_SEARCH_IDS.map((id) => findDestination(id)).filter(
  (place): place is Destination => Boolean(place),
)

export function DestinationSearchScreen() {
  const { back, navigate, reset } = useNav()
  const { setTownDropoff } = useTaxiBy()
  const [query, setQuery] = useState('')

  const needle = query.trim().toLowerCase()
  const matches = (destination: Destination) =>
    !needle || destination.name.toLowerCase().includes(needle)

  const taxiResults = TAXI_DESTINATIONS.filter(matches)
  const townResults = TOWN_DESTINATIONS.filter(matches)

  const choose = (destination: Destination) => {
    if (destination.kind === 'seat') {
      navigate({
        name: 'chooseTaxi',
        rankId: 'lephalale',
        destinationId: destination.id,
      })
    } else if (destination.kind === 'longhaul') {
      navigate({ name: 'longHaul', destinationId: destination.id, day: 'today' })
    } else {
      setTownDropoff(destination.id)
      reset([{ name: 'townRide' }])
    }
  }

  return (
    <div className="screen">
      <div className="screen__scroll">
        <header className="flex items-center gap-2 px-4 pt-4">
          <button
            type="button"
            className="icon-btn icon-btn--plain"
            aria-label="Back"
            onClick={back}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <div className="field flex flex-1 items-center gap-2">
            <Search size={18} className="text-muted shrink-0" aria-hidden="true" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-full min-w-0 flex-1 border-0 bg-transparent font-medium outline-none"
              placeholder="Where to?"
              aria-label="Search destinations"
            />
          </div>
        </header>

        <div className="px-5 pt-5 pb-8">
          {taxiResults.length > 0 ? (
            <>
              <p className="label mb-1">Taxis from the rank</p>
              <div>
                {taxiResults.map((destination) => (
                  <ListRow
                    key={destination.id}
                    icon={
                      destination.kind === 'longhaul' ? (
                        <Route size={20} aria-hidden="true" />
                      ) : (
                        <Bus size={20} aria-hidden="true" />
                      )
                    }
                    iconTone="gold"
                    title={destination.name}
                    sub={destination.detail}
                    right={
                      <ChevronRight
                        size={18}
                        className="text-muted shrink-0"
                        aria-hidden="true"
                      />
                    }
                    onClick={() => choose(destination)}
                  />
                ))}
              </div>
            </>
          ) : null}

          {townResults.length > 0 ? (
            <>
              <p className="label mt-6 mb-1">Rides around town</p>
              <div>
                {townResults.map((destination) => (
                  <ListRow
                    key={destination.id}
                    icon={<Car size={20} aria-hidden="true" />}
                    title={destination.name}
                    sub={`TownRide · fixed fare R35 · ${destination.detail}`}
                    right={
                      <ChevronRight
                        size={18}
                        className="text-muted shrink-0"
                        aria-hidden="true"
                      />
                    }
                    onClick={() => choose(destination)}
                  />
                ))}
              </div>
            </>
          ) : null}

          {taxiResults.length === 0 && townResults.length === 0 ? (
            <p className="text-muted mt-10 text-center text-sm leading-relaxed">
              No destinations match “{query}”. Try Shongwane, Pretoria or Shoprite.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}
