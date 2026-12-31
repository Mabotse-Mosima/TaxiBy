import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { BottomNav } from './BottomNav'
import type { TabKey } from '@/src/app/navigation'

export function Screen({
  children,
  footer,
  className,
}: {
  children: ReactNode
  footer?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('screen', className)}>
      <div className="screen__scroll">{children}</div>
      {footer ? <div className="screen__footer">{footer}</div> : null}
    </div>
  )
}

/** A tab root: scrollable content plus the bottom navigation bar. */
export function TabScreen({
  active,
  children,
}: {
  active: TabKey
  children: ReactNode
}) {
  return (
    <div className="screen">
      <div className="screen__scroll">{children}</div>
      <BottomNav active={active} />
    </div>
  )
}
