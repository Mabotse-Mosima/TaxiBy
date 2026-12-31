import { useState } from 'react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { ChipRow } from '@/src/components/ChipRow'
import { DepartureRow } from '@/src/components/DepartureRow'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { SeatMeter } from '@/src/components/SeatMeter'
import { SEED_RANKS } from '@/src/data/seed'
import type { Departure } from '@/src/data/types'
import {
  addMinutes,
  formatDistance,
  formatRand,
  pluralSeats,
} from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const BOARD_ORDER = ['shongwane', 'marapong', 'pretoria']

export function RankScreen({ rankId }: { rankId: string }) {
  const { back, navigate, replace } = useNav()
  const { departures } = useTaxiBy()
  const [filter, setFilter] = useState('all')

  const rank = SEED_RANKS.find((item) => item.id === rankId)

  const byTime = (a: Departure, b: Departure) => a.time.localeCompare(b.time)
  const today = departures.filter(
    (departure) => departure.rankId === rankId && departure.day === 'today',
  )
  const rows = BOARD_ORDER.map(
    (destinationId) =>
      today.filter((departure) => departure.destinationId === destinationId).sort(byTime)[0],
  ).filter((departure): departure is Departure => Boolean(departure))
  const nextSeat = today.filter((departure) => departure.kind === 'seat').sort(byTime)[0]

  const visibleRows =
    filter === 'all' ? rows : rows.filter((row) => row.destinationId === filter)

  if (!rank) {
    return (
      <Screen
        footer={
          <Button block variant="outline" onClick={() => replace({ name: 'home' })}>
            Back to home
          </Button>
        }
      >
        <ScreenHeader title="Rank" onBack={back} />
        <div className="px-5">
          <div className="note note--muted">We couldn’t find that rank.</div>
        </div>
      </Screen>
    )
  }

  const subtitleFor = (departure: Departure) => {
    if (departure.kind !== 'longhaul') return undefined
    const left = departure.seatsTotal - departure.seatsTaken
    if (left === 0) return `Full · ${formatRand(departure.fareCents)}`
    return `${pluralSeats(left)} left · ${formatRand(departure.fareCents)} · be at the rank by ${addMinutes(departure.time, -30)}`
  }

  return (
    <div className="screen">
      <div className="screen__scroll">
        <div className="rank-hero">
          <ScreenHeader onBack={back} backLabel="Back to home" />
          <div className="px-5 pb-2">
            <h1 className="font-display text-[34px] leading-[0.98] font-black tracking-[-0.035em]">
              {rank.name}
            </h1>
            <p className="text-ink/80 mt-2.5 flex items-center gap-2 text-sm font-semibold">
              <span className="live-dot" aria-hidden="true" />
              Open now · until {rank.openUntil} · {formatDistance(rank.distanceM)} away
            </p>
          </div>
        </div>

        <div className="relative z-10 -mt-8 px-5 pb-8">
          {nextSeat ? (
            <div className="next-card card">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="label">Next to leave</p>
                  <p className="font-display mt-0.5 text-[20px] font-extrabold tracking-[-0.02em]">
                    {nextSeat.destinationName}
                  </p>
                </div>
                <p className="font-display text-gold-deep tabular text-[30px] leading-none font-black tracking-[-0.03em]">
                  {nextSeat.leaveInMin ?? 12} min
                </p>
              </div>
              <SeatMeter
                taken={nextSeat.seatsTaken}
                total={nextSeat.seatsTotal}
                className="mt-3.5"
              />
              <p className="text-muted mt-2 text-xs font-medium">
                {nextSeat.seatsTaken} of {nextSeat.seatsTotal} seats taken · estimated
              </p>
            </div>
          ) : null}

          {rows.length > 0 ? (
            <>
              <div className="mt-4">
                <ChipRow
                  label="Filter by destination"
                  options={[
                    { id: 'all', label: 'All' },
                    ...rows.map((row) => ({
                      id: row.destinationId,
                      label: row.destinationName,
                    })),
                  ]}
                  value={filter}
                  onChange={setFilter}
                />
              </div>

              <div className="mt-2">
                {visibleRows.map((departure) => (
                  <DepartureRow
                    key={departure.id}
                    departure={departure}
                    subtitle={subtitleFor(departure)}
                    onClick={() =>
                      navigate({
                        name: 'chooseTaxi',
                        rankId,
                        destinationId: departure.destinationId,
                      })
                    }
                  />
                ))}
                {visibleRows.length === 0 ? (
                  <p className="text-muted mt-6 text-sm">
                    Nothing loading for that destination right now.
                  </p>
                ) : null}
              </div>

              <p className="text-muted mt-4 text-[13px] leading-relaxed">
                Tap a departure to see the next taxis and book a seat. Pay the driver in cash
                when you board.
              </p>
            </>
          ) : (
            <div className="card-flat mt-4 px-4 py-5">
              <p className="font-display text-[17px] font-extrabold">
                Nothing loading here yet
              </p>
              <p className="text-muted mt-1 text-sm leading-relaxed">
                RankAssist is live at Lephalale Taxi Rank for the pilot. Check there for
                taxis, times and seats.
              </p>
              <Button
                size="sm"
                className="mt-3"
                onClick={() => replace({ name: 'rank', rankId: 'lephalale' })}
              >
                Open Lephalale Taxi Rank
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
