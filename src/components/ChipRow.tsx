import { cn } from '@/lib/utils'

export type ChipOption = {
  id: string
  label: string
}

export function ChipRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: ChipOption[]
  value: string
  onChange: (id: string) => void
}) {
  return (
    <div className="chip-row" role="group" aria-label={label}>
      {options.map((option) => {
        const active = option.id === value
        return (
          <button
            key={option.id}
            type="button"
            className={cn('chip', active && 'is-active')}
            aria-pressed={active}
            onClick={() => onChange(option.id)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
