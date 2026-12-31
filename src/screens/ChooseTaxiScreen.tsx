import { useMemo, useState } from 'react'
import { Bus } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { ChipRow } from '@/src/components/ChipRow'
import { RouteCard } from '@/src/components/RouteCard'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { Tag } from '@/src/components/Tag'
import { SEED_RANKS, findDestination } from '@/src/data/seed'
import { formatDistance, formatRand, pluralSeats, timeLabel } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'
import { cn } from '@/lib/utils'

const DESTINATION_CHIPS = ['shongwane', 'marapong', 'pretoria']

export function ChooseTaxiScreen({
  rankId,
  destinationId,
}: {
  rankId: string
  destinationId: string
}) {
  const { back, navigate, replace, reset } = useNav()
  const { departures, toast } = useTaxiBy()

  const rank = SEED_RANKS.find((item) => item.id === rankId)
  const destination = findDestination(destinationId)

  const options = useMemo(
    () =>
      departures
        .filter(
          (departure) =>
            departure.rankId === rankId &&
            departure.destinationId === destinationId &&
            departure.day === 'today' &&
            departure.seatsTotal - departure.seatsTaken > 0,
        )
        .sort((a, b) => a.time.localeCompare(b.time)),
    [departures, rankId, destinationId],
  )

  const [selectedId, setSelectedId] = useState(options[0]?.id ?? '')
  const selected = options.find((option) => option.id === selectedId) ?? options[0]
  const isLongHaul = destination?.kind === 'longhaul' || selected?.kind === 'longhaul'

  const chips = DESTINATION_CHIPS.filter((id) =>
    departures.some(
      (departure) =>
        departure.rankId === rankId &&
        departure.day === 'today' &&
        departure.destinationId === id,
    ),
  ).map((id) => ({ id, label: findDestination(id)?.name ?? id }))

  const switchDestination = (id: string) => {
    if (id === destinationId) return
    replace({ name: 'chooseTaxi', rankId, destinationId: id })
  }

  const book = () => {
    if (!selected) return
    if (selected.kind === 'longhaul') {
      navigate({ name: 'longHaulBooking', departureId: selected.id })
    } else {
      navigate({ name: 'seatRequest', departureId: selected.id })
    }
  }

  const walkThere = () => {
    const name = rank?.name ?? 'Lephalale Taxi Rank'
    const distance = formatDistance(rank?.distanceM ?? 320)
    toast(`Head to ${name} — ${distance} away`)
    reset([{ name: 'home' }])
  }

  return (
    <Screen
      footer={
        selected ? (
          <>
            <Button block onClick={book}>
              Book a seat · {timeLabel(selected)}
            </Button>
            {!isLongHaul ? (
              <Button
                block
                variant="outline"
                className="mt-2.5 h-[48px] text-[15px]"
                onClick={walkThere}
              >
                Walk there instead
              </Button>
            ) : null}
          </>
        ) : (
          <Button block variant="outline" onClick={() => reset([{ name: 'home' }])}>
            Back to home
          </Button>
        )
      }
    >
      <ScreenHeader title="Choose a taxi" onBack={back} />

      <div className="px-5 pb-6">
        <RouteCard
          from={{
            name: rank?.name ?? 'Lephalale Taxi Rank',
            detail: rank ? `${formatDistance(rank.distanceM)} away` : undefined,
          }}
          to={{
            name: destination?.name ?? 'Destination',
            detail: isLongHaul
              ? 'Long distance · scheduled taxi'
              : 'Taxi seat · leaves when full',
          }}
        />

        <div className="mt-4">
          <ChipRow
            label="Destination"
            options={chips}
            value={destinationId}
            onChange={switchDestination}
          />
        </div>

        <p className="label mt-5 mb-2">Next taxis · soonest first</p>

        {options.length > 0 ? (
          <div className="space-y-2.5">
            {options.map((option, index) => {
              const left = option.seatsTotal - option.seatsTaken
              const isSelected = option.id === selected?.id
              return (
                <button
                  key={option.id}
                  type="button"
                  className={cn('taxi-option', isSelected && 'is-selected')}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(option.id)}
                >
                  <span className="taxi-option__icon">
                    <Bus size={22} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="font-display tabular block text-[19px] leading-none font-extrabold">
                      {timeLabel(option)}
                    </span>
                    <span className="text-muted mt-1.5 block text-[13px] font-medium">
                      {pluralSeats(left)} left{index === 0 ? ' · leaves first' : ''}
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="font-display block text-[17px] font-extrabold">
                      {formatRand(option.fareCents)}
                    </span>
                    <Tag tone={option.estimated ? 'gold' : 'green'} className="mt-1">
                      {option.estimated ? 'Estimated' : 'Scheduled'}
                    </Tag>
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          <p className="text-muted text-sm leading-relaxed">
            No taxis left for {destination?.name ?? 'this destination'} today. Try another
            destination or ask the marshal at the rank.
          </p>
        )}

        <p className="text-muted mt-4 text-[13px] leading-relaxed">
          {isLongHaul
            ? 'Be at the rank 30 minutes before departure. Seats that are not claimed are released.'
            : 'Not near a rank? Note the time and wait by the road to hail the taxi.'}
        </p>
        <p className="text-muted mt-1 text-[13px] leading-relaxed">
          Pay the driver in cash when you board.
        </p>
      </div>
    </Screen>
  )
}
