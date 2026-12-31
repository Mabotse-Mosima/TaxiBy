import { useEffect } from 'react'
import { useNav } from '@/src/app/navigation'

export function SplashScreen() {
  const { replace } = useNav()

  useEffect(() => {
    const timer = window.setTimeout(() => replace({ name: 'login' }), 2300)
    return () => window.clearTimeout(timer)
  }, [replace])

  return (
    <main className="splash">
      <h1 className="splash__brand">TaxiBy</h1>
      <div className="splash__stage">
        <div className="splash__art">
          <img
            className="splash__taxi"
            src="/images/taxi-hero.png"
            alt="A white minibus taxi carrying the South African flag"
            width={748}
            height={600}
          />
        </div>
      </div>
      <div className="splash__footer">
        <p className="splash__tagline" role="status">
          Connecting you to taxis nearby
        </p>
        <div className="splash__dots" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </main>
  )
}
