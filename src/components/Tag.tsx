import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type TagTone = 'gold' | 'green' | 'ink' | 'muted' | 'danger'

export function Tag({
  tone = 'muted',
  children,
  className,
}: {
  tone?: TagTone
  children: ReactNode
  className?: string
}) {
  return <span className={cn('tag', `tag--${tone}`, className)}>{children}</span>
}
