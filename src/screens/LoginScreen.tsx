import { useState } from 'react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { LegalConsent } from '@/src/components/LegalConsent'
import { Screen } from '@/src/components/Screen'
import { formatPhoneDigits, fullPhone, phoneDigits } from '@/src/lib/format'

export function LoginScreen() {
  const { navigate } = useNav()
  const [phone, setPhone] = useState('82 123 4567')
  const [consent, setConsent] = useState(true)
  const [error, setError] = useState('')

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
            <p className="text-muted mt-3 text-center text-[13px] font-medium">
              New to TaxiBy?{' '}
              <button
                type="button"
                className="link ml-0.5"
                onClick={() => navigate({ name: 'register' })}
              >
                Create an account
              </button>
            </p>
          </>
        }
      >
        <div className="px-6 pt-10 pb-6">
          <p className="brand-word">
            TaxiBy
            <span className="brand-dot" aria-hidden="true" />
          </p>
          <p className="text-muted mt-3 text-[14px]">Connecting you to taxis nearby</p>

          <h1 className="font-display mt-14 text-[30px] leading-[1.15] font-bold">
            What’s your number?
          </h1>
          <p className="text-muted mt-2 text-[14px] leading-relaxed">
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
                if (event.key !== 'Enter') return
                if (event.nativeEvent.isComposing || event.keyCode === 229) return
                submit()
              }}
            />
          </div>

          {error ? (
            <p className="text-danger mt-2 text-[13px] font-semibold" role="alert">
              {error}
            </p>
          ) : null}

          <LegalConsent
            checked={consent}
            onChange={(checked) => {
              setConsent(checked)
              setError('')
            }}
          />

          <p className="text-muted mt-8 text-center text-xs font-semibold">
            Your taxi association runs TaxiBy at your rank
          </p>
        </div>
      </Screen>
    </>
  )
}
