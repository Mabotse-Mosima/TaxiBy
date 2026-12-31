import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
} from 'react'
import { useNav } from '@/src/app/navigation'
import { Button } from '@/src/components/Button'
import { Screen } from '@/src/components/Screen'
import { ScreenHeader } from '@/src/components/ScreenHeader'
import { formatPhoneDigits } from '@/src/lib/format'
import { useTaxiBy } from '@/src/store/TaxiByContext'

const DEMO_CODE = '482913'
const OTP_LENGTH = 6
const RESEND_SECONDS = 42

export function OtpScreen({
  phone,
  signUp,
}: {
  phone: string
  signUp?: { name: string; homeArea: string }
}) {
  const { back, replace, reset } = useNav()
  const { signIn, completeSignUp, toast } = useTaxiBy()
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''))
  const [error, setError] = useState('')
  const [seconds, setSeconds] = useState(RESEND_SECONDS)
  const inputs = useRef<Array<HTMLInputElement | null>>([])

  const code = digits.join('')

  useEffect(() => {
    inputs.current[0]?.focus()
  }, [])

  useEffect(() => {
    if (seconds <= 0) return
    const timer = window.setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [seconds])

  const verify = () => {
    if (code.length !== OTP_LENGTH) {
      setError('Enter all 6 digits of the code.')
      return
    }
    if (code !== DEMO_CODE) {
      setError('That code doesn’t match. For this prototype, use 482913.')
      return
    }
    setError('')
    if (signUp) {
      completeSignUp({ name: signUp.name, phone, homeArea: signUp.homeArea })
      reset([{ name: 'home' }])
      toast(`Welcome to TaxiBy, ${signUp.name.split(' ')[0]}`)
      return
    }
    if (signIn(phone)) {
      reset([{ name: 'home' }])
      return
    }
    replace({ name: 'register', phone, phoneVerified: true })
  }

  const setDigit = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    setDigits((previous) =>
      previous.map((item, position) => (position === index ? digit : item)),
    )
    setError('')
    if (digit && index < OTP_LENGTH - 1) inputs.current[index + 1]?.focus()
  }

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }
    if (event.key === 'ArrowLeft' && index > 0) inputs.current[index - 1]?.focus()
    if (event.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputs.current[index + 1]?.focus()
    }
    if (event.key === 'Enter') verify()
  }

  const handlePaste = (event: ClipboardEvent<HTMLDivElement>) => {
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH)
    if (!pasted) return
    event.preventDefault()
    setDigits(Array.from({ length: OTP_LENGTH }, (_, index) => pasted[index] ?? ''))
    setError('')
    inputs.current[Math.min(OTP_LENGTH - 1, pasted.length - 1)]?.focus()
  }

  const goBack = () => {
    if (signUp) {
      replace({
        name: 'register',
        phone: formatPhoneDigits(phone.replace(/^\+27\s*/, '')),
        initialName: signUp.name,
        initialHomeArea: signUp.homeArea,
        startAt: 'area',
      })
      return
    }
    back()
  }

  const fillDemo = () => {
    setDigits(DEMO_CODE.split(''))
    setError('')
    inputs.current[OTP_LENGTH - 1]?.focus()
  }

  const resend = () => {
    setSeconds(RESEND_SECONDS)
    setDigits(Array(OTP_LENGTH).fill(''))
    setError('')
    toast(`New code sent to ${phone}`)
    inputs.current[0]?.focus()
  }

  return (
    <Screen
      footer={
        <Button block disabled={code.length !== OTP_LENGTH} onClick={verify}>
          Verify
        </Button>
      }
    >
      <ScreenHeader title={signUp ? 'Create account' : 'Confirm number'} onBack={goBack} />
      <div className="px-6 pt-6 pb-6">
        <h1 className="font-display text-[30px] leading-tight font-bold">
          Enter the code
        </h1>
        <p className="text-muted mt-2 text-[14px] leading-relaxed">
          We sent a 6-digit code to {phone}.
        </p>

        <div className="otp-row mt-7" onPaste={handlePaste}>
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(element) => {
                inputs.current[index] = element
              }}
              className="otp-box"
              value={digit}
              onChange={(event) => setDigit(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength={1}
              aria-label={`Digit ${index + 1} of ${OTP_LENGTH}`}
            />
          ))}
        </div>

        {error ? (
          <p className="text-danger mt-3 text-[13px] font-semibold" role="alert">
            {error}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
          {seconds > 0 ? (
            <p className="text-muted text-[13px] font-medium">
              Resend code in 0:{String(seconds).padStart(2, '0')}
            </p>
          ) : (
            <button type="button" className="link text-[13px]" onClick={resend}>
              Resend code
            </button>
          )}
          <button type="button" className="link text-[13px]" onClick={fillDemo}>
            Use demo code 482913
          </button>
        </div>
      </div>
    </Screen>
  )
}
