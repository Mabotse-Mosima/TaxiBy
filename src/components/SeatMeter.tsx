import { cn } from '@/lib/utils'

/** A 15-seat minibus shown as a row of seats: ink = taken, gold = still free. */
export function SeatMeter({
  taken,
  total = 15,
  className,
}: {
  taken: number
  total?: number
  className?: string
}) {
  return (
    <div
      className={cn('seat-meter', className)}
      role="img"
      aria-label={`${taken} of ${total} seats taken`}
    >
      {Array.from({ length: total }, (_, index) => (
        <span
          key={index}
          className={cn('seat-meter__seat', index < taken && 'is-taken')}
        />
      ))}
    </div>
  )
}
