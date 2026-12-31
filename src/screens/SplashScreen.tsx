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
      <div className="splash__top">
        <span className="splash__eyebrow">Lephalale Taxi Association</span>
        <span className="splash__brand">TaxiBy</span>
        <span className="splash__tagline">Connecting you to taxis nearby</span>
      </div>
      <div className="splash__panel">
        <img
          className="splash__taxi"
          src="/images/taxi-hero.png"
          alt="A white minibus taxi carrying the South African flag"
          width={748}
          height={600}
        />
        <div className="splash__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p className="splash__note">Taxis leave on time. You leave with them.</p>
      </div>
    </main>
  )
}
