import { useEffect, type ReactNode } from 'react'
import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
}) {
  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="sheet-layer">
      <button
        type="button"
        className="sheet-layer__scrim"
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
      />
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title}>
        <div className="sheet__handle" aria-hidden="true" />
        <div className="sheet__head">
          <h2>{title}</h2>
          <button
            type="button"
            className="icon-btn icon-btn--sm"
            aria-label="Close"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="sheet__body">{children}</div>
        {footer ? <div className="sheet__footer">{footer}</div> : null}
      </div>
    </div>
  )
}

export function SheetOption({
  icon,
  title,
  description,
  onClick,
  tone = 'default',
  selected,
}: {
  icon?: ReactNode
  title: string
  description?: string
  onClick: () => void
  tone?: 'default' | 'danger'
  selected?: boolean
}) {
  return (
    <button
      type="button"
      className={cn('sheet-option', tone === 'danger' && 'sheet-option--danger')}
      onClick={onClick}
      aria-pressed={selected}
    >
      {icon ? (
        <span
          className={cn(
            'icon-disc',
            tone === 'default' && 'icon-disc--gold',
          )}
        >
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] leading-snug font-semibold">{title}</span>
        {description ? (
          <span className="text-muted mt-0.5 block text-[13px] leading-snug">
            {description}
          </span>
        ) : null}
      </span>
      {selected ? (
        <Check size={20} className="text-ink shrink-0" aria-hidden="true" />
      ) : null}
    </button>
  )
}
