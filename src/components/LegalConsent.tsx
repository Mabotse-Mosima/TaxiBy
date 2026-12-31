import { useState } from 'react'
import { Button } from './Button'
import { Sheet } from './Sheet'

type LegalSheet = 'terms' | 'privacy' | null

export function LegalConsent({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  const [sheet, setSheet] = useState<LegalSheet>(null)

  return (
    <>
      <label className="mt-5 flex items-start gap-3">
        <input
          type="checkbox"
          className="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className="text-muted text-[13px] leading-relaxed">
          I agree to the{' '}
          <button type="button" className="link" onClick={() => setSheet('terms')}>
            Terms
          </button>{' '}
          and the{' '}
          <button type="button" className="link" onClick={() => setSheet('privacy')}>
            Privacy Policy
          </button>
          . TaxiBy only uses my number and location to run my bookings.
        </span>
      </label>

      <Sheet
        open={sheet === 'terms'}
        onClose={() => setSheet(null)}
        title="Terms of use"
        footer={
          <Button block variant="outline" onClick={() => setSheet(null)}>
            Close
          </Button>
        }
      >
        <div className="text-muted space-y-3 pb-1 text-[13px] leading-relaxed">
          <p>
            TaxiBy is run by your taxi association. It connects you to taxis at your rank and
            to association-approved drivers.
          </p>
          <p>
            Fares are set by the association and paid in cash to the driver or marshal. Seats
            are held for you until the arrive-by time on your ticket.
          </p>
          <p>
            You can cancel a booking in the app. Long-distance seats that are not claimed by
            the arrive-by time are released to other passengers.
          </p>
        </div>
      </Sheet>

      <Sheet
        open={sheet === 'privacy'}
        onClose={() => setSheet(null)}
        title="Privacy Policy"
        footer={
          <Button block variant="outline" onClick={() => setSheet(null)}>
            Close
          </Button>
        }
      >
        <div className="text-muted space-y-3 pb-1 text-[13px] leading-relaxed">
          <p>TaxiBy only uses your phone number and location to run your bookings.</p>
          <p>
            Your number stays private. Drivers and marshals never see it: calls go through a
            masked number and messages stay in the app.
          </p>
          <p>
            We keep your bookings and trip locations only as long as we need them. You can
            download or delete your data from Profile → Privacy and my data.
          </p>
        </div>
      </Sheet>
    </>
  )
}
