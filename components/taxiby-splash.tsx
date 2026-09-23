'use client'

import { useEffect, useState } from 'react'

const taxiImage =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kRS05HBlSK8ViBAtJLAhIiiA72URBe.png'

export default function TaxiBySplash() {
  const [activeDot, setActiveDot] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveDot((dot) => (dot + 1) % 5)
    }, 900)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <main className="taxiby-splash" aria-label="TaxiBy loading">
      <div className="taxiby-splash__brand" aria-label="TaxiBy">
        TaxiBy
      </div>

      <img
        className="taxiby-splash__taxi"
        src={taxiImage}
        alt="TaxiBy minibus taxi with a South African flag"
      />

      <div className="taxiby-splash__status" aria-live="polite">
        <p>Connecting you to taxis nearby</p>
        <div className="taxiby-splash__dots" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <span
              className={index === activeDot ? 'is-active' : ''}
              key={index}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
