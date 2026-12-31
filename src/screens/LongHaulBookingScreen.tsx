import { useState } from 'react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { RouteCard } from '@/src/components/RouteCard'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { Stepper } from '@/src/components/Stepper'
import { Tag } from '@/src/components/Tag'
import { findDestination } from '@/src/data/seed'
import {
  DAY_LABEL,
  addMinutes,
  durationLabel,
  formatRand,
  pluralSeats,
} from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const MAX_SEATS_PER_BOOKING = 4

export function LongHaulBookingScreen({ departureId }: { departureId: string }) {
  const { back, reset } = useNav()
  const { departures, bookLongHaul, toast } = useTaxiBy()
  const [seats, setSeats] = useState(1)

  const departure = departures.find((item) => item.id === departureId)

  if (!departure) {
    return (
      <Screen
        footer={
          <Button block variant="outline" onClick={back}>
            Go back
          </Button>
        }
      >
        <ScreenHeader title="Confirm booking" onBack={back} />
        <div className="px-5 pb-6">
          <div className="note note--muted">This departure is no longer listed.</div>
        </div>
      </Screen>
    )
  }

  const destination = findDestination(departure.destinationId)
  const left = departure.seatsTotal - departure.seatsTaken
  const full = left === 0
  const maxSeats = Math.max(1, Math.min(MAX_SEATS_PER_BOOKING, left))
  const total = departure.fareCents * seats
  const arriveBy = addMinutes(departure.time, -30)
  const dayWord =
    departure.day === 'today' ? '' : departure.day === 'tomorrow' ? 'Tomorrow' : 'Sat'
  const departLabel = dayWord ? `${dayWord} ${departure.time}` : departure.time

  const submit = () => {
    const tripId = bookLongHaul(departure.id, seats)
    if (!tripId) {
      toast('Those seats were just taken. Try again.')
      return
    }
    reset([{ name: 'trips' }, { name: 'ticket', tripId }])
  }

  const joinWaitlist = () => {
    toast('You’re on the waitlist. We’ll send an SMS if a seat opens.')
  }

  return (
    <Screen
      footer={
        full ? (
          <Button block onClick={joinWaitlist}>
            Join waitlist
          </Button>
        ) : (
          <Button block onClick={submit}>
            Book seat · {formatRand(total)}
          </Button>
        )
      }
    >
      <ScreenHeader title="Confirm booking" onBack={back} />
      <div className="px-5 pb-6">
        <RouteCard
          from={{ name: 'Lephalale Taxi Rank', detail: '320 m · board at the rank' }}
          to={{
            name: departure.destinationName,
            detail: destination?.travelMinutes
              ? `About ${durationLabel(destination.travelMinutes)}`
              : 'Long distance',
          }}
        />

        <div className="card mt-4 px-4">
          <div className="summary-row">
            <div>
              <p className="text-[15px] font-bold">Departs</p>
              <p className="text-muted text-xs">{DAY_LABEL[departure.day]}</p>
            </div>
            <p className="font-display tabular text-[19px] font-extrabold">{departLabel}</p>
          </div>

          <div className="summary-row">
            <div>
              <p className="text-[15px] font-bold">Be at the rank by</p>
              <p className="text-muted text-xs">Unclaimed seats are released after this</p>
            </div>
            <p className="font-display text-gold-deep tabular text-[19px] font-extrabold">
              {arriveBy}
            </p>
          </div>

          <div className="summary-row">
            <div>
              <p className="text-[15px] font-bold">Seats</p>
              <p className="text-muted text-xs">
                {full
                  ? 'Fully booked'
                  : `${pluralSeats(left)} left · ${formatRand(departure.fareCents)} each`}
              </p>
            </div>
            {full ? (
              <Tag tone="muted">Full</Tag>
            ) : (
              <Stepper
                value={seats}
                min={1}
                max={maxSeats}
                onChange={setSeats}
                label="Seats"
              />
            )}
          </div>

          {!full ? (
            <>
              <div className="summary-row">
                <div>
                  <p className="text-[15px] font-bold">Pay with</p>
                  <p className="text-muted text-xs">Pay the driver when you board</p>
                </div>
                <Tag tone="gold">Cash</Tag>
              </div>
              <div className="summary-row">
                <p className="text-[15px] font-bold">Total</p>
                <p className="font-display tabular text-[22px] leading-none font-black">
                  {formatRand(total)}
                </p>
              </div>
            </>
          ) : null}
        </div>

        {full ? (
          <div className="note note--gold mt-4">
            This taxi is fully booked. Join the waitlist and we’ll send an SMS if a seat
            opens, or ask the marshal about the next departure.
          </div>
        ) : (
          <div className="note note--gold mt-4">
            <b>Seats are held until {arriveBy}.</b> Be at the rank by then with your booking
            code.
          </div>
        )}
      </div>
    </Screen>
  )
}
