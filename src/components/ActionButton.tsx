import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function ActionButton({
  icon,
  label,
  onClick,
  tone = 'default',
}: {
  icon: ReactNode
  label: string
  onClick: () => void
  tone?: 'default' | 'danger'
}) {
  return (
    <button
      type="button"
      className={cn('action-btn', tone === 'danger' && 'action-btn--danger')}
      onClick={onClick}
    >
      <span className="action-btn__disc" aria-hidden="true">
        {icon}
      </span>
      {label}
    </button>
  )
}
