import { useEffect } from 'react'
import { Bus } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { Tag } from '@/src/components/Tag'
import { formatRand } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const MARSHAL_RESPONSE_MS = 3600

export function SeatWaitingScreen({ tripId }: { tripId: string }) {
  const { reset } = useNav()
  const { trips, confirmSeatRequest, cancelTrip } = useTaxiBy()
  const trip = trips.find((item) => item.id === tripId)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      confirmSeatRequest(tripId)
      reset([{ name: 'trips' }, { name: 'ticket', tripId }])
    }, MARSHAL_RESPONSE_MS)
    return () => window.clearTimeout(timer)
  }, [tripId, confirmSeatRequest, reset])

  const cancel = () => {
    cancelTrip(tripId)
    reset([{ name: 'home' }])
  }

  return (
    <Screen
      footer={
        <Button block variant="outline" onClick={cancel}>
          Cancel request
        </Button>
      }
    >
      <ScreenHeader onBack={cancel} backLabel="Cancel request" />
      <div className="px-5 pt-6 pb-6 text-center">
        <div className="pulse-disc">
          <Bus size={30} aria-hidden="true" />
        </div>
        <h1 className="font-display text-[28px] leading-tight font-black tracking-[-0.03em]">
          Waiting for the marshal
        </h1>
        <p className="text-muted mt-2 text-sm">
          The rank marshal is checking the queue for your seat.
        </p>

        {trip ? (
          <div className="card mt-6 p-4 text-left">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-[19px] leading-tight font-extrabold">
                {trip.title}
              </h2>
              <Tag tone="gold">Confirming</Tag>
            </div>
            <p className="text-muted mt-1.5 text-[13px]">{trip.sub}</p>
            <div className="summary-row mt-1">
              <p className="text-muted text-sm font-semibold">Total · cash</p>
              <p className="font-display text-[20px] leading-none font-black">
                {formatRand(trip.fareCents)}
              </p>
            </div>
          </div>
        ) : null}

        <p className="text-muted mt-4 text-xs leading-relaxed">
          Requests usually get an answer in under a minute. Keep this screen open.
        </p>
      </div>
    </Screen>
  )
}
