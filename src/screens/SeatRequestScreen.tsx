import { useState } from 'react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { RouteCard } from '@/src/components/RouteCard'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { Stepper } from '@/src/components/Stepper'
import { formatRand, pluralSeats, timeLabel } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const MAX_SEATS_PER_REQUEST = 6

export function SeatRequestScreen({ departureId }: { departureId: string }) {
  const { back, replace } = useNav()
  const { departures, sendSeatRequest, toast } = useTaxiBy()
  const [seats, setSeats] = useState(1)

  const departure = departures.find((item) => item.id === departureId)
  const left = departure ? departure.seatsTotal - departure.seatsTaken : 0
  const maxSeats = Math.min(MAX_SEATS_PER_REQUEST, left)

  if (!departure || maxSeats < 1) {
    return (
      <Screen
        footer={
          <Button block variant="outline" onClick={back}>
            Go back
          </Button>
        }
      >
        <ScreenHeader title="Confirm seat request" onBack={back} />
        <div className="px-5 pb-6">
          <div className="note note--muted">
            This taxi is full. Ask the marshal at the rank about the next one.
          </div>
        </div>
      </Screen>
    )
  }

  const total = departure.fareCents * seats

  const submit = () => {
    const tripId = sendSeatRequest(departure.id, seats)
    if (!tripId) {
      toast('Those seats were just taken. Try again.')
      return
    }
    replace({ name: 'seatWaiting', tripId })
  }

  return (
    <Screen
      footer={
        <Button block onClick={submit}>
          Send request
        </Button>
      }
    >
      <ScreenHeader title="Confirm seat request" onBack={back} />
      <div className="px-5 pb-6">
        <RouteCard
          from={{ name: 'Lephalale Taxi Rank', detail: '320 m · board at the rank' }}
          to={{
            name: departure.destinationName,
            detail: `${timeLabel(departure)} taxi · ${pluralSeats(left)} left`,
          }}
        />

        <div className="card mt-4 px-4">
          <div className="summary-row">
            <span className="text-[15px] font-bold">Seats</span>
            <Stepper
              value={seats}
              min={1}
              max={maxSeats}
              onChange={setSeats}
              label="Seats"
            />
          </div>
          <div className="summary-row">
            <div>
              <p className="text-[15px] font-bold">Fare</p>
              <p className="text-muted text-xs">
                {formatRand(departure.fareCents)} each · cash
              </p>
            </div>
            <p className="font-display tabular text-[24px] leading-none font-black">
              {formatRand(total)}
            </p>
          </div>
          <div className="summary-row">
            <p className="text-[15px] font-bold">Pickup</p>
            <p className="text-muted text-sm font-bold">At the rank</p>
          </div>
        </div>

        <div className="note note--gold mt-4">
          This request goes to the rank marshal, who confirms your seat. If it’s approved,
          show your ticket at the rank. Pay the driver in cash when you board.
        </div>
        <p className="text-muted mt-3 text-xs leading-relaxed">
          You can request up to {pluralSeats(maxSeats)} for this taxi.
        </p>
      </div>
    </Screen>
  )
}
