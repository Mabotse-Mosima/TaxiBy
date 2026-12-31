import { ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ScreenHeader({
  title,
  onBack,
  className,
  backLabel = 'Back',
}: {
  title?: string
  onBack?: () => void
  className?: string
  backLabel?: string
}) {
  return (
    <header className={cn('screen-header', className)}>
      {onBack ? (
        <button
          type="button"
          className="icon-btn"
          aria-label={backLabel}
          onClick={onBack}
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
      ) : null}
      {title ? <h1 className="screen-header__title">{title}</h1> : null}
    </header>
  )
}
