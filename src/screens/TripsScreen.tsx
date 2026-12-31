import { useState } from 'react'
import { Bus, Car, Moon, Route, Users } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { ChipRow } from '@/src/components/ChipRow'
import { ListRow } from '@/src/components/ListRow'
import { TabScreen } from '@/src/components/Screen'
import { Sheet } from '@/src/components/Sheet'
import { Tag, type TagTone } from '@/src/components/Tag'
import type { Trip } from '@/src/data/types'
import { useTaxiBy } from '@/src/store/TaxiByContext'

type TripsTab = 'upcoming' | 'past'

function badgeFor(trip: Trip): { label: string; tone: TagTone } {
  if (trip.status === 'waiting') return { label: 'Confirming', tone: 'gold' }
  if (trip.status === 'active') return { label: 'In progress', tone: 'green' }
  if (trip.kind === 'longhaul') return { label: 'Scheduled', tone: 'green' }
  if (trip.kind === 'seat') return { label: 'Seat booked', tone: 'green' }
  if (trip.kind === 'flex') return { label: 'Confirmed', tone: 'green' }
  return { label: 'Seat held', tone: 'green' }
}

function pastIcon(trip: Trip) {
  if (trip.kind === 'townride') return <Car size={20} aria-hidden="true" />
  if (trip.kind === 'longhaul') return <Route size={20} aria-hidden="true" />
  if (trip.kind === 'party') return <Moon size={20} aria-hidden="true" />
  if (trip.kind === 'flex') return <Users size={20} aria-hidden="true" />
  return <Bus size={20} aria-hidden="true" />
}

export function TripsScreen() {
  const { navigate } = useNav()
  const { trips, cancelTrip } = useTaxiBy()
  const [tab, setTab] = useState<TripsTab>('upcoming')
  const [cancelId, setCancelId] = useState<string | null>(null)

  const upcoming = trips
    .filter(
      (trip) =>
        trip.status === 'waiting' || trip.status === 'upcoming' || trip.status === 'active',
    )
    .sort((a, b) => b.createdAt - a.createdAt)

  const past = trips
    .filter((trip) => trip.status === 'done' || trip.status === 'cancelled')
    .sort((a, b) => b.createdAt - a.createdAt)

  const cancelTarget = trips.find((trip) => trip.id === cancelId)

  const confirmCancel = () => {
    if (!cancelId) return
    cancelTrip(cancelId)
    setCancelId(null)
  }

  return (
    <>
      <TabScreen active="trips">
        <div className="px-5 pt-7">
          <h1 className="font-display text-[32px] leading-none font-black tracking-[-0.035em]">
            My trips
          </h1>
          <div className="mt-4">
            <ChipRow
              label="Trips"
              options={[
                { id: 'upcoming', label: 'Upcoming' },
                { id: 'past', label: 'Past' },
              ]}
              value={tab}
              onChange={(id) => setTab(id as TripsTab)}
            />
          </div>
        </div>

        <div className="px-5 pt-4 pb-8">
          {tab === 'upcoming' ? (
            upcoming.length > 0 ? (
              <div className="space-y-2.5">
                {upcoming.map((trip) => {
                  const badge = badgeFor(trip)
                  const canViewTicket =
                    Boolean(trip.ticket) &&
                    (trip.kind === 'longhaul' || trip.kind === 'seat') &&
                    trip.status === 'upcoming'
                  const canCancel = trip.status !== 'active'
                  return (
                    <div key={trip.id} className="card p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="font-display text-[19px] leading-tight font-extrabold tracking-[-0.02em]">
                          {trip.title}
                        </h2>
                        <Tag tone={badge.tone}>{badge.label}</Tag>
                      </div>
                      <p className="text-muted mt-1.5 text-[13px] leading-snug">
                        {trip.sub}
                      </p>

                      <div className="mt-4 flex gap-2.5">
                        {canViewTicket ? (
                          <Button
                            size="sm"
                            className="flex-1"
                            onClick={() => navigate({ name: 'ticket', tripId: trip.id })}
                          >
                            View ticket
                          </Button>
                        ) : null}
                        {trip.status === 'active' ? (
                          <Button
                            size="sm"
                            className="flex-1"
                            onClick={() => navigate({ name: 'ride' })}
                          >
                            View ride
                          </Button>
                        ) : null}
                        {canCancel ? (
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1"
                            onClick={() => setCancelId(trip.id)}
                          >
                            Cancel
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="card-flat px-5 py-8 text-center">
                <p className="font-display text-[18px] font-extrabold">No upcoming trips</p>
                <p className="text-muted mt-1 text-sm leading-relaxed">
                  Book a seat at the rank or request a ride around town.
                </p>
                <Button className="mt-4" size="sm" onClick={() => navigate({ name: 'home' })}>
                  Find a taxi
                </Button>
              </div>
            )
          ) : (
            <>
              <p className="label mb-1">Past</p>
              <div>
                {past.map((trip) => (
                  <ListRow
                    key={trip.id}
                    icon={pastIcon(trip)}
                    title={trip.title}
                    sub={trip.sub}
                    right={
                      <span className="text-muted shrink-0 text-xs font-bold">
                        {trip.status === 'cancelled' ? 'Cancelled' : 'Done'}
                      </span>
                    }
                  />
                ))}
                {past.length === 0 ? (
                  <p className="text-muted mt-6 text-sm">Your finished trips will show here.</p>
                ) : null}
              </div>
            </>
          )}
        </div>
      </TabScreen>

      <Sheet
        open={Boolean(cancelId)}
        onClose={() => setCancelId(null)}
        title="Cancel this booking?"
        footer={
          <div className="flex flex-col gap-2">
            <Button block variant="outline" onClick={() => setCancelId(null)}>
              Keep booking
            </Button>
            <Button block variant="danger" onClick={confirmCancel}>
              Cancel booking
            </Button>
          </div>
        }
      >
        <p className="text-muted pb-2 text-sm leading-relaxed">
          {cancelTarget ? `${cancelTarget.title} — ${cancelTarget.sub}. ` : ''}
          The seat or request will be released right away.
        </p>
      </Sheet>
    </>
  )
}
