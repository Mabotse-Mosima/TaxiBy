export type RouteStop = {
  name: string
  detail?: string
  onClick?: () => void
  ariaLabel?: string
}

function Stop({
  stop,
  kind,
}: {
  stop: RouteStop
  kind: 'from' | 'to'
}) {
  const inner = (
    <>
      <span className="route-card__name">{stop.name}</span>
      {stop.detail ? (
        <span className="route-card__detail">{stop.detail}</span>
      ) : null}
    </>
  )

  if (stop.onClick) {
    return (
      <button
        type="button"
        className="route-card__stop route-card__stop--interactive"
        onClick={stop.onClick}
        aria-label={stop.ariaLabel ?? `Change ${kind === 'from' ? 'pickup' : 'destination'}`}
      >
        {inner}
      </button>
    )
  }

  return (
    <div className="route-card__stop">
      {inner}
    </div>
  )
}

export function RouteCard({ from, to }: { from: RouteStop; to: RouteStop }) {
  return (
    <div className="route-card">
      <span className="route-card__rail" aria-hidden="true">
        <span className="route-card__dot route-card__dot--from" />
        <i />
        <span className="route-card__dot route-card__dot--to" />
      </span>
      <div className="route-card__stops">
        <Stop stop={from} kind="from" />
        <Stop stop={to} kind="to" />
      </div>
    </div>
  )
}
