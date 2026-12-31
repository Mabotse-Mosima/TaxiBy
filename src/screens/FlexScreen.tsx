import { useState, type ReactNode } from 'react'
import { CalendarDays, ChevronRight, Flag, MapPin, Users } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { Sheet, SheetOption } from '@/src/components/Sheet'
import { Stepper } from '@/src/components/Stepper'
import { Toggle } from '@/src/components/Toggle'
import { FLEX_WHEN_OPTIONS, findDestination, flexFareCents } from '@/src/data/seed'
import { formatRand } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

function SelectCard({
  icon,
  label,
  value,
  onClick,
}: {
  icon: ReactNode
  label: string
  value: string
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className="card flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
      onClick={onClick}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="text-muted shrink-0">{icon}</span>
        <span className="min-w-0">
          <span className="text-muted block text-xs">{label}</span>
          <span className="mt-0.5 block truncate text-[16px] font-bold">{value}</span>
        </span>
      </span>
      <ChevronRight size={18} className="text-muted shrink-0" aria-hidden="true" />
    </button>
  )
}

export function FlexScreen() {
  const { back, navigate, reset } = useNav()
  const { flexForm, updateFlexForm, requestFlex } = useTaxiBy()
  const [whenOpen, setWhenOpen] = useState(false)

  const pickup = findDestination(flexForm.pickupId)
  const destination = findDestination(flexForm.destinationId)
  const when =
    FLEX_WHEN_OPTIONS.find((option) => option.id === flexForm.whenId) ??
    FLEX_WHEN_OPTIONS[0]
  const price = flexFareCents(flexForm.people)

  const submit = () => {
    requestFlex()
    reset([{ name: 'trips' }])
  }

  return (
    <>
      <Screen
        footer={
          <>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-muted text-sm font-semibold">Fixed price</p>
              <p className="font-display text-[24px] leading-none font-black tracking-[-0.03em]">
                {formatRand(price)}
              </p>
            </div>
            <Button block onClick={submit}>
              Request taxi
            </Button>
          </>
        }
      >
        <ScreenHeader title="Family trip" onBack={back} />
        <div className="px-5 pb-6">
          <p className="text-muted text-sm leading-relaxed">
            Book a private minibus taxi for your group. The rank marshal assigns the taxi and
            driver.
          </p>

          <div className="mt-4 space-y-2.5">
            <SelectCard
              icon={<MapPin size={19} aria-hidden="true" />}
              label="Pickup"
              value={pickup?.name ?? 'Home address'}
              onClick={() => navigate({ name: 'placePicker', field: 'flexPickup' })}
            />
            <SelectCard
              icon={<Flag size={19} aria-hidden="true" />}
              label="Destination"
              value={destination?.name ?? 'Choose a destination'}
              onClick={() => navigate({ name: 'placePicker', field: 'flexDropoff' })}
            />
            <SelectCard
              icon={<CalendarDays size={19} aria-hidden="true" />}
              label="When"
              value={when.label}
              onClick={() => setWhenOpen(true)}
            />

            <div className="card flex items-center justify-between gap-3 px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <Users size={19} className="text-muted shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-muted text-xs">Group size</p>
                  <p className="mt-0.5 text-[16px] font-bold">{flexForm.people} people</p>
                </div>
              </div>
              <Stepper
                value={flexForm.people}
                min={2}
                max={15}
                onChange={(value) => updateFlexForm({ people: value })}
                label="Group size"
              />
            </div>

            <div className="card flex items-center justify-between gap-3 px-4 py-3.5">
              <div>
                <p className="text-[16px] font-bold">Return trip</p>
                <p className="text-muted text-xs">Same taxi brings you home</p>
              </div>
              <Toggle
                checked={flexForm.returnTrip}
                onChange={(value) => updateFlexForm({ returnTrip: value })}
                label="Return trip"
              />
            </div>
          </div>

          <div className="note note--gold mt-4">
            The person booking must be 18 or older. After the marshal confirms, you will see
            the driver’s name and number to arrange pickup.
          </div>
          <p className="text-muted mt-3 text-xs leading-relaxed">
            Family trips are confirmed manually by the rank marshal. Payment is cash, or
            card when the card module is switched on.
          </p>
        </div>
      </Screen>

      <Sheet
        open={whenOpen}
        onClose={() => setWhenOpen(false)}
        title="When do you need the taxi?"
      >
        {FLEX_WHEN_OPTIONS.map((option) => (
          <SheetOption
            key={option.id}
            icon={<CalendarDays size={19} aria-hidden="true" />}
            title={option.label}
            selected={option.id === flexForm.whenId}
            onClick={() => {
              updateFlexForm({ whenId: option.id })
              setWhenOpen(false)
            }}
          />
        ))}
      </Sheet>
    </>
  )
}
