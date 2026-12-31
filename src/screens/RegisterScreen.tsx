import { useState, type KeyboardEvent } from 'react'
import { Check } from 'lucide-react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { LegalConsent } from '@/src/components/LegalConsent'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { HOME_AREAS } from '@/src/data/seed'
import { formatPhoneDigits, fullPhone, phoneDigits } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

type Step = 'name' | 'phone' | 'area'

const STEP_COPY: Record<Step, { title: string; sub: string }> = {
  name: {
    title: 'What’s your name?',
    sub: 'This is the name that appears on your bookings.',
  },
  phone: {
    title: 'What’s your number?',
    sub: 'We’ll text you a 6-digit code to confirm it’s you.',
  },
  area: {
    title: 'Where do you stay?',
    sub: 'We use your area to show the closest rank and pickup points.',
  },
}

export function RegisterScreen({
  phone: verifiedPhone = '',
  phoneVerified = false,
  initialName = '',
  initialHomeArea = '',
  startAt,
}: {
  phone?: string
  phoneVerified?: boolean
  initialName?: string
  initialHomeArea?: string
  startAt?: Step
}) {
  const { back, replace, reset } = useNav()
  const { completeSignUp, toast } = useTaxiBy()

  const steps: Step[] = phoneVerified ? ['name', 'area'] : ['name', 'phone', 'area']
  const [stepIndex, setStepIndex] = useState(() =>
    startAt ? Math.max(0, steps.indexOf(startAt)) : 0,
  )
  const [name, setName] = useState(initialName)
  const [phone, setPhone] = useState(phoneVerified ? '' : formatPhoneDigits(verifiedPhone))
  const [homeArea, setHomeArea] = useState(initialHomeArea)
  const [consent, setConsent] = useState(true)
  const [error, setError] = useState('')

  const step = steps[stepIndex]
  const copy = STEP_COPY[step]
  const isLastStep = stepIndex === steps.length - 1

  const finish = () => {
    const accountPhone = phoneVerified ? verifiedPhone : fullPhone(phone)
    completeSignUp({ name, phone: accountPhone, homeArea })
    reset([{ name: 'home' }])
    toast(`Welcome to TaxiBy, ${name.split(' ')[0]}`)
  }

  const next = () => {
    if (step === 'name') {
      const trimmed = name.trim().replace(/\s+/g, ' ')
      if (trimmed.length < 2) {
        setError('Enter your full name, for example Thandi Mokoena.')
        return
      }
      setName(trimmed)
      setError('')
      setStepIndex((index) => index + 1)
      return
    }
    if (step === 'phone') {
      if (phoneDigits(phone).length !== 9) {
        setError('Enter your 9-digit mobile number, for example 82 123 4567.')
        return
      }
      if (!consent) {
        setError('Please agree to the Terms and Privacy Policy to continue.')
        return
      }
      setError('')
      setStepIndex((index) => index + 1)
      return
    }
    if (!homeArea) {
      setError('Choose the area you stay in.')
      return
    }
    setError('')
    if (phoneVerified) {
      finish()
      return
    }
    replace({
      name: 'otp',
      phone: fullPhone(phone),
      signUp: { name, homeArea },
    })
  }

  const goBack = () => {
    setError('')
    if (stepIndex > 0) {
      setStepIndex((index) => index - 1)
      return
    }
    back()
  }

  const submitOnEnter = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return
    if (event.nativeEvent.isComposing || event.keyCode === 229) return
    next()
  }

  return (
    <Screen
      footer={
        <>
          <Button block onClick={next}>
            {isLastStep ? 'Create account' : 'Next'}
          </Button>
          {stepIndex === 0 ? (
            <p className="text-muted mt-3 text-center text-[13px] font-medium">
              Already registered?{' '}
              <button
                type="button"
                className="link"
                onClick={() => replace({ name: 'login' })}
              >
                Sign in
              </button>
            </p>
          ) : null}
        </>
      }
    >
      <ScreenHeader title={phoneVerified ? 'Finish sign up' : 'Create account'} onBack={goBack} />
      <div className="px-6 pt-5 pb-6">
        <div
          className="step-bar"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={stepIndex + 1}
          aria-label="Sign up progress"
        >
          {steps.map((item, index) => (
            <i key={item} className={index <= stepIndex ? 'is-on' : undefined} />
          ))}
        </div>
        <p className="text-muted mt-3 text-[13px] font-medium">
          Step {stepIndex + 1} of {steps.length}
        </p>

        <h1 className="font-display mt-3 text-[30px] leading-[1.15] font-bold text-balance">
          {copy.title}
        </h1>
        <p className="text-muted mt-2 text-[14px] leading-relaxed">{copy.sub}</p>

        <div key={step} className="mt-6">
          {step === 'name' ? (
            <>
              <label className="field-label" htmlFor="register-name">
                Full name
              </label>
              <input
                id="register-name"
                className="field"
                autoFocus
                autoComplete="name"
                autoCapitalize="words"
                enterKeyHint="next"
                maxLength={60}
                placeholder="e.g. Thandi Mokoena"
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  setError('')
                }}
                onKeyDown={submitOnEnter}
              />
            </>
          ) : null}

          {step === 'phone' ? (
            <>
              <label className="field-label" htmlFor="register-phone">
                Mobile number
              </label>
              <div className="flex gap-2.5">
                <div className="field field--prefix" aria-hidden="true">
                  +27
                </div>
                <input
                  id="register-phone"
                  className="field flex-1"
                  autoFocus
                  inputMode="tel"
                  autoComplete="tel-national"
                  enterKeyHint="next"
                  placeholder="82 123 4567"
                  value={phone}
                  onChange={(event) => {
                    setPhone(formatPhoneDigits(event.target.value))
                    setError('')
                  }}
                  onKeyDown={submitOnEnter}
                />
              </div>
              <LegalConsent
                checked={consent}
                onChange={(checked) => {
                  setConsent(checked)
                  setError('')
                }}
              />
            </>
          ) : null}

          {step === 'area' ? (
            <>
              <div className="pick-list" role="radiogroup" aria-label="Home area">
                {HOME_AREAS.map((area) => (
                  <label key={area} className="pick-row">
                    <input
                      type="radio"
                      name="home-area"
                      value={area}
                      className="pick-row__input"
                      checked={homeArea === area}
                      onChange={() => {
                        setHomeArea(area)
                        setError('')
                      }}
                    />
                    <span className="pick-row__label">{area}</span>
                    <span className="pick-row__check" aria-hidden="true">
                      <Check size={15} strokeWidth={3} />
                    </span>
                  </label>
                ))}
              </div>
              <p className="text-muted mt-3 text-[13px] leading-relaxed">
                You can change this later in Profile.
              </p>
            </>
          ) : null}

          {error ? (
            <p className="text-danger mt-2 text-[13px] font-semibold" role="alert">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </Screen>
  )
}
