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

/** A tab root: scrollable content, an optional pinned footer, then the bottom navigation. */
export function TabScreen({
  active,
  children,
  footer,
}: {
  active: TabKey
  children: ReactNode
  footer?: ReactNode
}) {
  return (
    <div className="screen">
      <div className="screen__scroll">{children}</div>
      {footer ? <div className="tab-footer">{footer}</div> : null}
      <BottomNav active={active} />
    </div>
  )
}
