import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ListRowProps = {
  icon?: ReactNode
  iconTone?: 'default' | 'gold' | 'plain'
  title: ReactNode
  sub?: ReactNode
  right?: ReactNode
  onClick?: () => void
  pressed?: boolean
  className?: string
}

export function ListRow({
  icon,
  iconTone = 'default',
  title,
  sub,
  right,
  onClick,
  pressed,
  className,
}: ListRowProps) {
  const content = (
    <>
      {icon ? (
        <span
          className={cn(
            'icon-disc',
            iconTone === 'gold' && 'icon-disc--gold',
            iconTone === 'plain' && 'icon-disc--plain',
          )}
        >
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] leading-snug font-semibold">{title}</span>
        {sub ? (
          <span className="text-muted mt-0.5 block text-[13px] leading-snug">
            {sub}
          </span>
        ) : null}
      </span>
      {right}
    </>
  )

  if (onClick) {
    return (
      <button
        type="button"
        className={cn('list-row', className)}
        onClick={onClick}
        aria-pressed={pressed}
      >
        {content}
      </button>
    )
  }

  return <div className={cn('list-row', className)}>{content}</div>
}
