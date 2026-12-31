import { useState } from 'react'
import { Check } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { Sheet } from '@/src/components/Sheet'
import { Tag } from '@/src/components/Tag'
import { formatRand } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

export function TicketScreen({ tripId }: { tripId: string }) {
  const { back, reset } = useNav()
  const { trips, cancelTrip } = useTaxiBy()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const trip = trips.find((item) => item.id === tripId)
  const ticket = trip?.ticket

  if (!trip || !ticket) {
    return (
      <Screen
        footer={
          <Button
            block
            variant="outline"
            onClick={() => reset([{ name: 'home' }])}
          >
            Back to home
          </Button>
        }
      >
        <ScreenHeader title="Ticket" onBack={back} />
        <div className="px-5 pb-6">
          <div className="note note--muted">
            This ticket is no longer available.
          </div>
        </div>
      </Screen>
    )
  }

  const seatCount = ticket.seats.length

  const confirmCancel = () => {
    setConfirmOpen(false)
    cancelTrip(trip.id)
    reset([{ name: 'home' }])
  }

  return (
    <>
      <div className="screen">
        <div className="screen__scroll">
          <div className="ticket-hero">
            <ScreenHeader onBack={back} />
            <div className="px-5 text-center">
              <div className="success-disc">
                <Check size={28} strokeWidth={3} aria-hidden="true" />
              </div>
              <h1 className="font-display text-[34px] leading-tight font-black">
                Seat booked
              </h1>
              <p className="text-muted mt-1 text-sm font-medium">
                Show this ticket to the marshal
              </p>
            </div>
          </div>

          <div className="relative z-10 -mt-9 px-5 pb-6">
            <div className="ticket-card">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-display text-[23px] leading-tight font-extrabold">
                  {ticket.route}
                </h2>
                <Tag tone="green">{ticket.badge}</Tag>
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-muted text-[13px]">Departs</p>
                  <p className="font-display tabular mt-0.5 text-[18px] font-extrabold">
                    {ticket.departLabel}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-muted text-[13px]">
                    {seatCount === 1 ? 'Seat' : 'Seats'}
                  </p>
                  <p className="font-display tabular mt-0.5 text-[18px] font-extrabold">
                    {ticket.seats.join(', ')}
                  </p>
                </div>
              </div>

              <div className="ticket-perf" aria-hidden="true">
                <span />
                <span />
              </div>

              <div className="text-center">
                <div className="qr-card">
                  <QRCodeSVG
                    value={`taxiby:booking:${trip.id}:${ticket.code}`}
                    size={124}
                    bgColor="#ffffff"
                    fgColor="#101a15"
                    level="M"
                  />
                </div>
                <p className="font-display tabular mt-2.5 pl-[0.3em] text-[20px] font-black tracking-[0.3em]">
                  {ticket.code}
                </p>
                <p className="text-muted mt-0.5 text-xs">
                  Booking code · show at the rank
                </p>
              </div>

              {ticket.arriveBy ? (
                <div className="note note--gold mt-4">
                  <b>Be at the rank by {ticket.arriveBy}.</b> Unclaimed seats
                  are released after that.
                </div>
              ) : null}

              <p className="text-muted mt-3 text-center text-[13px] font-medium">
                Pay the driver in cash when you board ·{' '}
                {formatRand(trip.fareCents)}
              </p>
            </div>
          </div>
        </div>

        <div className="screen__footer">
          <Button block variant="outline" onClick={() => setConfirmOpen(true)}>
            Cancel booking
          </Button>
        </div>
      </div>

      <Sheet
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Cancel this booking?"
        footer={
          <div className="flex flex-col gap-2">
            <Button
              block
              variant="outline"
              onClick={() => setConfirmOpen(false)}
            >
              Keep booking
            </Button>
            <Button block variant="danger" onClick={confirmCancel}>
              Cancel booking
            </Button>
          </div>
        }
      >
        <p className="text-muted pb-2 text-sm leading-relaxed">
          Your seat on {ticket.route} ({ticket.departLabel}) will be released to
          other passengers right away.
        </p>
      </Sheet>
    </>
  )
}
