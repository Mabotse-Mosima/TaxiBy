import { useEffect, useState } from 'react'
import { MessageSquare, Phone, Share2, ShieldAlert } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { ActionButton } from '@/src/components/ActionButton'
import { Button } from '@/src/components/Button'
import { MapView, type MapMarker } from '@/src/components/MapView'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { Sheet, SheetOption } from '@/src/components/Sheet'
import { Tag } from '@/src/components/Tag'
import { DRIVER_APPROACH, RIDE_ROUTE, findDestination } from '@/src/data/seed'
import type { Ride } from '@/src/data/types'
import { formatRand } from '@/src/lib/format'
import { pointAlong } from '@/src/lib/geo'
import { useTaxiBy } from '@/src/store/TaxiByContext'
import { cn } from '@/lib/utils'

const ARRIVING_MS = 8000
const IN_PROGRESS_MS = 14000
const TICK_MS = 500

type SheetKind = 'call' | 'message' | 'share' | 'safety' | 'cancel' | null

const QUICK_MESSAGES = [
  'I’m at the pickup point',
  'Please wait 2 minutes',
  'Where are you?',
]

function DriverRow({ ride, compact = false }: { ride: Ride; compact?: boolean }) {
  const { driver } = ride
  return (
    <div className="mt-4 flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={cn(
            'bg-gold text-ink font-display flex shrink-0 items-center justify-center rounded-full font-black',
            compact ? 'h-[48px] w-[48px] text-[18px]' : 'h-[52px] w-[52px] text-[20px]',
          )}
        >
          {driver.initial}
        </span>
        <div className="min-w-0">
          <p className="truncate text-[16px] font-extrabold">
            {compact ? driver.name : driver.vehicle}
          </p>
          {compact ? (
            <p className="text-muted text-[13px]">{driver.vehicle}</p>
          ) : (
            <Tag tone="green" className="mt-1">
              {driver.badge} · Approved
            </Tag>
          )}
        </div>
      </div>
      <span className="plate">{driver.plate}</span>
    </div>
  )
}

export function RideScreen() {
  const { replace, reset } = useNav()
  const { ride, setRideStatus, cancelRide, toast } = useTaxiBy()
  const [progress, setProgress] = useState(0)
  const [sheet, setSheet] = useState<SheetKind>(null)

  const status = ride?.status
  const arriving = status === 'arriving'
  const inProgress = status === 'in_progress'

  useEffect(() => {
    setProgress(0)
  }, [status])

  useEffect(() => {
    if (!arriving && !inProgress) return
    const duration = arriving ? ARRIVING_MS : IN_PROGRESS_MS
    const timer = window.setInterval(() => {
      setProgress((value) => Math.min(1, value + TICK_MS / duration))
    }, TICK_MS)
    return () => window.clearInterval(timer)
  }, [arriving, inProgress])

  useEffect(() => {
    if (arriving) {
      const timer = window.setTimeout(() => {
        setRideStatus('in_progress')
        toast('Driver arrived. Trip started.')
      }, ARRIVING_MS)
      return () => window.clearTimeout(timer)
    }
    if (inProgress) {
      const timer = window.setTimeout(() => {
        setRideStatus('done')
        replace({ name: 'rideDone' })
      }, IN_PROGRESS_MS)
      return () => window.clearTimeout(timer)
    }
  }, [arriving, inProgress, setRideStatus, replace, toast])

  if (!ride || (!arriving && !inProgress)) {
    return (
      <Screen
        footer={
          <Button block variant="outline" onClick={() => reset([{ name: 'home' }])}>
            Back to home
          </Button>
        }
      >
        <ScreenHeader title="Ride" onBack={() => reset([{ name: 'home' }])} />
        <div className="px-5 pb-6">
          <div className="note note--muted">You don’t have a ride in progress.</div>
        </div>
      </Screen>
    )
  }

  const pickup = findDestination(ride.pickupId)
  const dropoff = findDestination(ride.dropoffId)
  const pickupCoords: [number, number] = [
    pickup?.lat ?? RIDE_ROUTE[0][0],
    pickup?.lng ?? RIDE_ROUTE[0][1],
  ]
  const dropoffCoords: [number, number] = [
    dropoff?.lat ?? RIDE_ROUTE[RIDE_ROUTE.length - 1][0],
    dropoff?.lng ?? RIDE_ROUTE[RIDE_ROUTE.length - 1][1],
  ]

  const driverPos = pointAlong(arriving ? DRIVER_APPROACH : RIDE_ROUTE, progress)
  // Both views keep the route in the upper half, above the bottom sheet.
  const center: [number, number] = arriving
    ? [-23.6798, 27.7352]
    : [-23.6703, 27.7425]
  const zoom = 15

  const markers: MapMarker[] = [
    { id: 'driver', kind: 'driver', lat: driverPos[0], lng: driverPos[1], z: 6 },
    { id: 'dropoff', kind: 'dropoff', lat: dropoffCoords[0], lng: dropoffCoords[1], z: 3 },
  ]
  if (arriving) {
    markers.push({
      id: 'pickup',
      kind: 'pickup',
      lat: pickupCoords[0],
      lng: pickupCoords[1],
      z: 2,
    })
  }

  const remainingMin = Math.max(1, Math.ceil(ride.tripMin * (1 - progress)))
  const percent = Math.min(100, Math.round(progress * 100))

  const copyTripLink = () => {
    setSheet(null)
    const link = 'https://taxiby.co.za/trip/TR7K2M'
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(link).catch(() => undefined)
    }
    toast('Trip link copied')
  }

  return (
    <>
      <div className="map-screen">
        <MapView
          center={center}
          zoom={zoom}
          markers={markers}
          route={inProgress ? RIDE_ROUTE : undefined}
        />

        <div className="map-screen__top">
          <span className="status-pill">
            <span className="live-dot" aria-hidden="true" />
            {arriving ? 'Driver is on the way' : 'Trip in progress'}
          </span>
        </div>

        <div className="map-screen__sheet">
          <div className="sheet-grip" aria-hidden="true" />

          {arriving ? (
            <>
              <h1 className="font-display text-[26px] leading-tight font-black tracking-[-0.03em]">
                {ride.driver.name} is {ride.etaMin} min away
              </h1>

              <DriverRow ride={ride} />

              <div className="action-row mt-4">
                <ActionButton
                  icon={<Phone size={22} aria-hidden="true" />}
                  label="Call"
                  onClick={() => setSheet('call')}
                />
                <ActionButton
                  icon={<MessageSquare size={22} aria-hidden="true" />}
                  label="Message"
                  onClick={() => setSheet('message')}
                />
                <ActionButton
                  icon={<Share2 size={21} aria-hidden="true" />}
                  label="Share trip"
                  onClick={() => setSheet('share')}
                />
                <ActionButton
                  icon="SOS"
                  label="Safety"
                  tone="danger"
                  onClick={() => setSheet('safety')}
                />
              </div>

              <div className="summary-row mt-4">
                <p className="text-muted text-sm font-semibold">Fixed fare · Cash</p>
                <p className="font-display text-[24px] leading-none font-black">
                  {formatRand(ride.fareCents)}
                </p>
              </div>

              <Button
                block
                variant="outline"
                className="mt-2 h-[50px] text-[15px]"
                onClick={() => setSheet('cancel')}
              >
                Cancel ride
              </Button>
            </>
          ) : (
            <>
              <h1 className="font-display text-[26px] leading-tight font-black tracking-[-0.03em]">
                On your way to {ride.dropoffName}
              </h1>
              <p className="text-muted mt-1 text-sm font-medium">
                About {remainingMin} min left · {ride.distanceKm} km
              </p>
              <div className="meter mt-3">
                <span style={{ width: `${percent}%` }} />
              </div>

              <DriverRow ride={ride} compact />

              <div className="action-row mt-4">
                <ActionButton
                  icon={<Share2 size={21} aria-hidden="true" />}
                  label="Share trip"
                  onClick={() => setSheet('share')}
                />
                <ActionButton
                  icon={<Phone size={22} aria-hidden="true" />}
                  label="Call"
                  onClick={() => setSheet('call')}
                />
                <ActionButton
                  icon="SOS"
                  label="Safety"
                  tone="danger"
                  onClick={() => setSheet('safety')}
                />
              </div>

              <p className="text-muted mt-4 text-center text-xs leading-relaxed">
                Pay {ride.driver.name} {formatRand(ride.fareCents)} in cash when you arrive.
              </p>
            </>
          )}
        </div>
      </div>

      <Sheet
        open={sheet === 'call'}
        onClose={() => setSheet(null)}
        title={`Call ${ride.driver.name}`}
      >
        <p className="text-muted pb-3 text-sm leading-relaxed">
          Your number stays private. The call goes through a masked number that stops working
          when the trip ends.
        </p>
        <SheetOption
          icon={<Phone size={20} aria-hidden="true" />}
          title={`Call ${ride.driver.name}`}
          description="Connects through a masked number"
          onClick={() => {
            setSheet(null)
            toast('Connecting you through a masked number…')
          }}
        />
      </Sheet>

      <Sheet
        open={sheet === 'message'}
        onClose={() => setSheet(null)}
        title={`Message ${ride.driver.name}`}
      >
        <p className="text-muted pb-2 text-sm">Messages stay in the app. Choose one to send:</p>
        {QUICK_MESSAGES.map((message) => (
          <SheetOption
            key={message}
            title={message}
            onClick={() => {
              setSheet(null)
              toast('Message sent')
            }}
          />
        ))}
      </Sheet>

      <Sheet open={sheet === 'share'} onClose={() => setSheet(null)} title="Share trip">
        <p className="text-muted pb-3 text-sm leading-relaxed">
          Anyone with this link can follow your trip until you arrive. They never see your
          number.
        </p>
        <div className="card-flat flex items-center justify-between gap-3 px-4 py-3.5">
          <span className="text-[14px] font-bold">taxiby.co.za/trip/TR7K2M</span>
          <span className="text-muted text-xs">Read only</span>
        </div>
        <Button block className="mt-4" onClick={copyTripLink}>
          Copy link
        </Button>
      </Sheet>

      <Sheet open={sheet === 'safety'} onClose={() => setSheet(null)} title="Safety">
        <p className="text-muted pb-3 text-sm">
          Help is one tap away. Your association sees every alert.
        </p>
        <SheetOption
          icon={<ShieldAlert size={20} aria-hidden="true" />}
          title="Alert the association"
          description="Shares your trip and location with the rank marshal"
          onClick={() => {
            setSheet(null)
            toast('Alert sent to the association')
          }}
        />
        <SheetOption
          icon={<Phone size={20} aria-hidden="true" />}
          title="Call emergency services"
          description="10111 · South African Police Service"
          onClick={() => {
            setSheet(null)
            toast('Calling 10111…')
          }}
        />
      </Sheet>

      <Sheet
        open={sheet === 'cancel'}
        onClose={() => setSheet(null)}
        title="Cancel this ride?"
        footer={
          <div className="flex flex-col gap-2">
            <Button block variant="outline" onClick={() => setSheet(null)}>
              Keep ride
            </Button>
            <Button
              block
              variant="danger"
              onClick={() => {
                setSheet(null)
                cancelRide()
                reset([{ name: 'home' }])
              }}
            >
              Cancel ride
            </Button>
          </div>
        }
      >
        <p className="text-muted pb-2 text-sm leading-relaxed">
          {ride.driver.name} is already on the way. Cancelling lets the next passenger have
          the car.
        </p>
      </Sheet>
    </>
  )
}
