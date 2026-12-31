import { useMemo } from 'react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { MapView, type MapMarker } from '@/src/components/MapView'
import { RouteCard } from '@/src/components/RouteCard'
import { TabScreen } from '@/src/components/Screen'
import { Tag } from '@/src/components/Tag'
import {
  NEARBY_DRIVER_MARKERS,
  TOWN_RIDE_FARE_CENTS,
  TOWN_RIDE_NEARBY_DRIVERS,
  TOWN_RIDE_NEAREST_MIN,
  findDestination,
} from '@/src/data/seed'
import { formatRand } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

export function TownRideScreen() {
  const { navigate } = useNav()
  const { townPickupId, townDropoffId, requestRide } = useTaxiBy()

  const pickup = findDestination(townPickupId)
  const dropoff = findDestination(townDropoffId)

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
      { id: 'dropoff', kind: 'dropoff', lat: dropoffLat, lng: dropoffLng, z: 3 },
      ...NEARBY_DRIVER_MARKERS.map((driver) => ({
        id: driver.id,
        kind: 'driver' as const,
        lat: driver.lat,
        lng: driver.lng,
        z: 1,
      })),
    ],
    [pickupLat, pickupLng, dropoffLat, dropoffLng],
  )

  const start = () => {
    const id = requestRide()
    if (id) navigate({ name: 'finding' })
  }

  return (
    <TabScreen active="ride">
      <div className="home-map home-map--compact">
        <MapView center={center} zoom={14} markers={markers} />
        <div className="home-map__top">
          <span className="map-pill">
            <span className="live-dot" aria-hidden="true" />
            TownRide
          </span>
        </div>
      </div>

      <div className="home-sheet">
        <div className="sheet-grip" aria-hidden="true" />

        <h1 className="font-display text-[26px] leading-tight font-black tracking-[-0.03em]">
          Request a ride
        </h1>
        <p className="text-muted mt-1 text-sm leading-relaxed">
          Fixed price, set by your taxi association. Rides stay inside Lephalale.
        </p>

        <div className="mt-4">
          <RouteCard
            from={{
              name: pickup?.name ?? 'Pickup point',
              detail: pickup?.detail,
              onClick: () => navigate({ name: 'placePicker', field: 'townPickup' }),
              ariaLabel: 'Change pickup point',
            }}
            to={{
              name: dropoff?.name ?? 'Where to?',
              detail: dropoff?.detail,
              onClick: () => navigate({ name: 'placePicker', field: 'townDropoff' }),
              ariaLabel: 'Change destination',
            }}
          />
        </div>

        <div className="mt-2">
          <div className="summary-row">
            <div>
              <p className="text-[15px] font-bold">Fixed fare</p>
              <p className="text-muted text-xs">Set by your taxi association</p>
            </div>
            <p className="font-display text-[28px] leading-none font-black tracking-[-0.03em]">
              {formatRand(TOWN_RIDE_FARE_CENTS)}
            </p>
          </div>
          <div className="summary-row">
            <p className="text-[15px] font-bold">Pay with</p>
            <Tag tone="gold">Cash</Tag>
          </div>
          <div className="summary-row">
            <p className="text-[15px] font-bold">Drivers nearby</p>
            <p className="text-muted text-sm font-bold">
              {TOWN_RIDE_NEARBY_DRIVERS} · nearest {TOWN_RIDE_NEAREST_MIN} min
            </p>
          </div>
        </div>

        <Button block className="mt-3" onClick={start}>
          Request ride
        </Button>
        <p className="text-muted mt-3 text-center text-xs leading-relaxed">
          Your number stays private. Calls go through a masked number.
        </p>
      </div>
    </TabScreen>
  )
}
