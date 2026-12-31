import { useEffect, useMemo } from 'react'
import { ChevronLeft } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { MapView, type MapMarker } from '@/src/components/MapView'
import { findDestination } from '@/src/data/seed'
import { formatRand } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const SEARCH_MS = 3400

export function FindingRideScreen() {
  const { replace, reset } = useNav()
  const { ride, assignRide, cancelRide } = useTaxiBy()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      assignRide()
      replace({ name: 'ride' })
    }, SEARCH_MS)
    return () => window.clearTimeout(timer)
  }, [assignRide, replace])

  const pickup = ride ? findDestination(ride.pickupId) : undefined
  const dropoff = ride ? findDestination(ride.dropoffId) : undefined

  const pickupLat = pickup?.lat ?? -23.6705
  const pickupLng = pickup?.lng ?? 27.7385
  const dropoffLat = dropoff?.lat ?? -23.6615
  const dropoffLng = dropoff?.lng ?? 27.7465

  const center: [number, number] = [
    (pickupLat + dropoffLat) / 2,
    (pickupLng + dropoffLng) / 2,
  ]

  const markers = useMemo<MapMarker[]>(
    () => [
      { id: 'pickup', kind: 'pickup', lat: pickupLat, lng: pickupLng, z: 3 },
      { id: 'dropoff', kind: 'dropoff', lat: dropoffLat, lng: dropoffLng, z: 2 },
    ],
    [pickupLat, pickupLng, dropoffLat, dropoffLng],
  )

  const cancel = () => {
    cancelRide()
    reset([{ name: 'home' }])
  }

  return (
    <div className="map-screen">
      <MapView center={center} zoom={14} markers={markers} />

      <div className="map-screen__top">
        <button
          type="button"
          className="icon-btn icon-btn--float"
          aria-label="Cancel request"
          onClick={cancel}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="map-screen__sheet">
        <div className="sheet-grip" aria-hidden="true" />
        <h1 className="font-display text-[26px] leading-tight font-black tracking-[-0.03em]">
          Finding your driver
        </h1>
        <p className="text-muted mt-1 mb-4 text-sm">
          Asking the nearest drivers, one at a time
        </p>

        {ride ? (
          <div className="card-flat flex items-center justify-between gap-3 px-4 py-3.5">
            <div className="min-w-0">
              <p className="text-[15px] font-extrabold">
                {ride.pickupName} → {ride.dropoffName}
              </p>
              <p className="text-muted mt-0.5 text-xs font-medium">Fixed fare · Cash</p>
            </div>
            <p className="font-display text-[22px] leading-none font-black">
              {formatRand(ride.fareCents)}
            </p>
          </div>
        ) : null}

        <Button block variant="outline" className="mt-4" onClick={cancel}>
          Cancel request
        </Button>
      </div>
    </div>
  )
}
