import { useState } from 'react'
import { useNav } from '@/src/app/navigation'
import { ChipRow } from '@/src/components/ChipRow'
import { DepartureRow } from '@/src/components/DepartureRow'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { DAYS, LONG_HAUL_DESTINATIONS, findDestination } from '@/src/data/seed'
import type { DayKey } from '@/src/data/types'
import { DAY_LABEL, addMinutes, formatRand, pluralSeats } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

export function LongHaulScreen({
  destinationId = 'pretoria',
  day = 'today',
}: {
  destinationId?: string
  day?: DayKey
}) {
  const { back, navigate } = useNav()
  const { departures } = useTaxiBy()
  const [dest, setDest] = useState(destinationId)
  const [dayKey, setDayKey] = useState<DayKey>(day)

  const routeOptions = LONG_HAUL_DESTINATIONS.map((id) => ({
    id,
    label: findDestination(id)?.name ?? id,
  }))
  const destination = findDestination(dest)

  const list = departures
    .filter(
      (departure) =>
        departure.kind === 'longhaul' &&
        departure.rankId === 'lephalale' &&
        departure.destinationId === dest &&
        departure.day === dayKey,
    )
    .sort((a, b) => a.time.localeCompare(b.time))

  return (
    <Screen>
      <ScreenHeader title="Long distance" onBack={back} />
      <div className="px-5 pb-8">
        <p className="text-muted text-sm leading-relaxed">
          Scheduled departures from Lephalale Taxi Rank. Book a seat and be at the rank
          before it leaves.
        </p>

        <p className="label mt-5 mb-2">Route</p>
        <ChipRow label="Route" options={routeOptions} value={dest} onChange={setDest} />

        <p className="label mt-4 mb-2">Day</p>
        <ChipRow
          label="Day"
          options={DAYS}
          value={dayKey}
          onChange={(id) => setDayKey(id as DayKey)}
        />

        <div className="mt-4">
          {list.length > 0 ? (
            list.map((departure) => {
              const left = departure.seatsTotal - departure.seatsTaken
              return (
                <DepartureRow
                  key={departure.id}
                  departure={departure}
                  subtitle={
                    left === 0
                      ? 'Full · join the waitlist'
                      : `${pluralSeats(left)} left · ${formatRand(departure.fareCents)} · be at the rank by ${addMinutes(departure.time, -30)}`
                  }
                  onClick={() =>
                    navigate({ name: 'longHaulBooking', departureId: departure.id })
                  }
                />
              )
            })
          ) : (
            <p className="text-muted mt-6 text-sm leading-relaxed">
              No scheduled departures to {destination?.name ?? 'this destination'} on{' '}
              {DAY_LABEL[dayKey].toLowerCase()}. Try another day.
            </p>
          )}
        </div>

        <div className="note note--gold mt-5">
          Seats are held until the arrive-by time. After that, unclaimed seats are released
          to walk-ups at the rank.
        </div>
      </div>
    </Screen>
  )
}
