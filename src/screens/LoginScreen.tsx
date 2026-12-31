import { useState } from 'react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { Screen } from '@/src/components/Screen'
import { Sheet } from '@/src/components/Sheet'
import { formatPhoneDigits, fullPhone, phoneDigits } from '@/src/lib/format'

type LegalSheet = 'terms' | 'privacy' | null

export function LoginScreen() {
  const { navigate } = useNav()
  const [phone, setPhone] = useState('82 123 4567')
  const [consent, setConsent] = useState(true)
  const [error, setError] = useState('')
  const [sheet, setSheet] = useState<LegalSheet>(null)

  const submit = () => {
    if (phoneDigits(phone).length !== 9) {
      setError('Enter your 9-digit mobile number, for example 82 123 4567.')
      return
    }
    if (!consent) {
      setError('Please agree to the Terms and Privacy Policy to continue.')
      return
    }
    setError('')
    navigate({ name: 'otp', phone: fullPhone(phone) })
  }

  return (
    <>
      <Screen
        footer={
          <>
            <Button block onClick={submit}>
              Continue
            </Button>
            <p className="text-muted mt-3 text-center text-xs font-semibold">
              Your taxi association runs TaxiBy at your rank
            </p>
          </>
        }
      >
        <div className="px-6 pt-12 pb-6">
          <p className="font-display text-[46px] leading-[0.88] font-black tracking-[-0.055em]">
            TaxiBy
          </p>
          <p className="text-muted mt-2 text-[15px] font-semibold">
            Connecting you to taxis nearby
          </p>

          <h1 className="font-display mt-12 text-[30px] leading-tight font-extrabold tracking-[-0.03em]">
            What’s your number?
          </h1>
          <p className="text-muted mt-2 text-sm">
            We’ll text you a 6-digit code to sign in.
          </p>

          <div className="mt-6 flex gap-2.5">
            <div className="field field--prefix" aria-hidden="true">
              +27
            </div>
            <input
              className="field flex-1"
              aria-label="Mobile number"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="82 123 4567"
              value={phone}
              onChange={(event) => {
                setPhone(formatPhoneDigits(event.target.value))
                setError('')
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') submit()
              }}
            />
          </div>

          {error ? (
            <p className="text-danger mt-2 text-[13px] font-semibold" role="alert">
              {error}
            </p>
          ) : null}

          <label className="mt-5 flex items-start gap-3">
            <input
              type="checkbox"
              className="checkbox"
              checked={consent}
              onChange={(event) => {
                setConsent(event.target.checked)
                setError('')
              }}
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
        </div>
      </Screen>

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
