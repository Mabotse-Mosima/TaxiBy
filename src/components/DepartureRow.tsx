import { ChevronRight } from 'lucide-react'
import type { Departure } from '@/src/data/types'
import {
  formatRand,
  pluralSeats,
  seatsLeft,
  timeLabel,
} from '@/src/lib/format'
import { Tag } from './Tag'

export function DepartureRow({
  departure,
  onClick,
  subtitle,
}: {
  departure: Departure
  onClick?: () => void
  subtitle?: string
}) {
  const left = seatsLeft(departure)
  const defaultSubtitle =
    left === 0
      ? `Full · ${formatRand(departure.fareCents)}`
      : `${pluralSeats(left)} left · ${formatRand(departure.fareCents)}`

  const content = (
    <>
      <span className="departure-row__time tabular">
        <span>{timeLabel(departure)}</span>
        <Tag tone={departure.estimated ? 'gold' : 'green'}>
          {departure.estimated ? 'Estimated' : 'Scheduled'}
        </Tag>
      </span>
      <span className="min-w-0 flex-1">
        <span className="font-display block text-[20px] leading-tight font-bold">
          {departure.destinationName}
        </span>
        <span className="text-muted mt-0.5 block text-[13px] font-medium">
          {subtitle ?? defaultSubtitle}
        </span>
      </span>
      <ChevronRight size={20} className="text-muted shrink-0" aria-hidden="true" />
    </>
  )

  if (onClick) {
    return (
      <button type="button" className="departure-row" onClick={onClick}>
        {content}
      </button>
    )
  }

  return <div className="departure-row">{content}</div>
}
