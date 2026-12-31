import { Check } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { ListRow } from '@/src/components/ListRow'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { PLACE_OPTIONS, findDestination } from '@/src/data/seed'
import type { Destination, PlaceField } from '@/src/data/types'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const TITLES: Record<PlaceField, string> = {
  townPickup: 'Pickup point',
  townDropoff: 'Where to?',
  flexPickup: 'Pickup',
  flexDropoff: 'Destination',
}

const HINTS: Record<PlaceField, string> = {
  townPickup: 'Where should the driver meet you?',
  townDropoff: 'Where are you going?',
  flexPickup: 'Where should the taxi collect your group?',
  flexDropoff: 'Where should the taxi take your group?',
}

export function PlacePickerScreen({ field }: { field: PlaceField }) {
  const { back } = useNav()
  const {
    townPickupId,
    townDropoffId,
    flexForm,
    setTownPickup,
    setTownDropoff,
    updateFlexForm,
  } = useTaxiBy()

  const selectedId =
    field === 'townPickup'
      ? townPickupId
      : field === 'townDropoff'
        ? townDropoffId
        : field === 'flexPickup'
          ? flexForm.pickupId
          : flexForm.destinationId

  const options = PLACE_OPTIONS[field]
    .map((id) => findDestination(id))
    .filter((place): place is Destination => Boolean(place))

  const choose = (id: string) => {
    if (field === 'townPickup') setTownPickup(id)
    else if (field === 'townDropoff') setTownDropoff(id)
    else if (field === 'flexPickup') updateFlexForm({ pickupId: id })
    else updateFlexForm({ destinationId: id })
    back()
  }

  return (
    <div className="screen">
      <div className="screen__scroll">
        <ScreenHeader title={TITLES[field]} onBack={back} />
        <div className="px-5 pb-8">
          <p className="text-muted text-sm">{HINTS[field]}</p>
          <div className="mt-2">
            {options.map((place) => {
              const selected = place.id === selectedId
              return (
                <ListRow
                  key={place.id}
                  title={place.name}
                  sub={place.kind === 'town' ? place.detail : 'Lephalale'}
                  right={
                    selected ? (
                      <Check size={20} className="text-ink shrink-0" aria-hidden="true" />
                    ) : undefined
                  }
                  onClick={() => choose(place.id)}
                  pressed={selected}
                />
              )
            })}
          </div>
          <p className="text-muted mt-4 text-xs leading-relaxed">
            Pickup points stay inside Lephalale. TownRide never takes long-distance trips —
            those belong to the taxis at the rank.
          </p>
        </div>
      </div>
    </div>
  )
}
