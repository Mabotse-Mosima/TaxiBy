import { useState } from 'react'
import { Check } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { Sheet, SheetOption } from '@/src/components/Sheet'
import { TOWN_RIDE_FARE_CENTS } from '@/src/data/seed'
import { formatRand } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const REPORT_REASONS = [
  'Fare was different',
  'Driver behaviour',
  'Safety concern',
  'Lost an item',
  'Something else',
]

export function RideDoneScreen() {
  const { reset } = useNav()
  const { ride, clearRide, toast } = useTaxiBy()
  const [reportOpen, setReportOpen] = useState(false)

  const finish = () => {
    clearRide()
    reset([{ name: 'home' }])
  }

  return (
    <>
      <div className="screen">
        <div className="screen__scroll">
          <div className="rank-hero">
            <div className="px-5 pt-12 pb-2 text-center">
              <div className="success-disc success-disc--gold">
                <Check size={28} strokeWidth={3} aria-hidden="true" />
              </div>
              <h1 className="font-display text-[32px] leading-tight font-black tracking-[-0.035em]">
                You’ve arrived
              </h1>
              <p className="text-muted mt-1.5 text-sm font-medium">
                Thanks for riding with TownRide
              </p>
            </div>
          </div>

          <div className="relative z-10 -mt-8 px-5 pb-6">
            <div className="card p-4">
              <p className="text-muted text-[13px]">Trip</p>
              <p className="font-display mt-0.5 text-[17px] font-extrabold">
                {ride ? `${ride.pickupName} → ${ride.dropoffName}` : 'Town ride'}
              </p>
              <div className="border-line mt-2 border-t pt-1">
                <div className="summary-row">
                  <div>
                    <p className="text-[15px] font-bold">
                      Pay {ride?.driver.name ?? 'the driver'} in cash
                    </p>
                    <p className="text-muted text-xs">Fixed fare set by your association</p>
                  </div>
                  <p className="font-display text-[28px] leading-none font-black tracking-[-0.03em]">
                    {formatRand(ride?.fareCents ?? TOWN_RIDE_FARE_CENTS)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="screen__footer">
          <Button block onClick={finish}>
            Done
          </Button>
          <Button
            block
            variant="outline"
            className="mt-2.5 h-[48px] text-[15px]"
            onClick={() => setReportOpen(true)}
          >
            Report a problem
          </Button>
        </div>
      </div>

      <Sheet
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        title="Report a problem"
      >
        <p className="text-muted pb-2 text-sm leading-relaxed">
          Your association reviews every report. Your name is not shared with the driver.
        </p>
        {REPORT_REASONS.map((reason) => (
          <SheetOption
            key={reason}
            title={reason}
            onClick={() => {
              setReportOpen(false)
              toast('Report sent to the association')
            }}
          />
        ))}
      </Sheet>
    </>
  )
}
