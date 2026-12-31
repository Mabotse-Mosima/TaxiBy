import { useState } from 'react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { Tag } from '@/src/components/Tag'
import { Toggle } from '@/src/components/Toggle'
import { formatRand } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'
import { cn } from '@/lib/utils'

export function PartyScreen() {
  const { back, reset } = useNav()
  const { party, joinParty, setPartyReturn } = useTaxiBy()
  const [areaId, setAreaId] = useState(party.areas[0]?.id ?? '')

  const selectedAreaId = party.joined ? (party.pickupAreaId ?? areaId) : areaId
  const percent = Math.min(
    100,
    Math.round((party.seatsBooked / party.seatsNeeded) * 100),
  )

  const join = () => {
    joinParty(selectedAreaId)
    reset([{ name: 'trips' }])
  }

  return (
    <div className="screen">
      <div className="screen__scroll">
        <div className="party-hero">
          <ScreenHeader title="Night out" onBack={back} />
          <div className="px-5">
            <Tag tone="gold">Saturday night</Tag>
            <h1 className="font-display mt-2.5 text-[30px] leading-none font-black tracking-[-0.03em]">
              {party.venue}
            </h1>
            <p className="text-ink/80 mt-2 text-sm font-semibold">{party.subtitle}</p>
          </div>
        </div>

        <div className="px-5 pt-5 pb-6">
          <p className="label mb-2">Pick your pickup area</p>
          {party.areas.map((area) => {
            const selected = area.id === selectedAreaId
            return (
              <button
                key={area.id}
                type="button"
                className={cn('area-row', selected && 'is-selected')}
                aria-pressed={selected}
                disabled={party.joined}
                onClick={() => setAreaId(area.id)}
              >
                <span className="radio-dot" aria-hidden="true" />
                <span className="flex-1 text-left text-[16px] font-bold">{area.name}</span>
                <span className="text-muted text-xs font-semibold">{area.going} going</span>
              </button>
            )
          })}

          <div className="card mt-3 px-4 py-3.5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[15px] font-extrabold">
                {party.seatsBooked} of {party.seatsNeeded} seats booked
              </p>
              <p className="text-muted text-xs font-semibold">
                Goes ahead at {party.seatsNeeded}
              </p>
            </div>
            <div className="meter mt-2.5">
              <span style={{ width: `${percent}%` }} />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 py-3.5">
            <div>
              <p className="text-[15px] font-bold">Ride home too</p>
              <p className="text-muted text-xs">Book your return at the same time</p>
            </div>
            <Toggle
              checked={party.returnTrip}
              onChange={setPartyReturn}
              label="Ride home too"
              disabled={party.joined}
            />
          </div>

          <p className="text-muted text-xs leading-relaxed">
            Your exact pickup point is shared with the driver only once the trip is confirmed.
            Everyone else only sees area clusters and group sizes.
          </p>
        </div>
      </div>

      <div className="screen__footer">
        {party.joined ? (
          <Button block variant="outline" onClick={() => reset([{ name: 'trips' }])}>
            You’re in · view my trips
          </Button>
        ) : (
          <Button block onClick={join}>
            Join this ride · {formatRand(party.fareCents)}
          </Button>
        )}
      </div>
    </div>
  )
}
