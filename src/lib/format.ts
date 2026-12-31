import type { DayKey, Departure } from '@/src/data/types'

export function formatRand(cents: number): string {
  const rand = cents / 100
  return `R${Number.isInteger(rand) ? rand.toFixed(0) : rand.toFixed(2)}`
}

export function formatDistance(metres: number): string {
  if (metres < 1000) return `${metres} m`
  return `${(metres / 1000).toFixed(1)} km`
}

export function timeLabel(departure: Pick<Departure, 'time' | 'estimated'>): string {
  return `${departure.estimated ? '~' : ''}${departure.time}`
}

export function seatsLeft(departure: Pick<Departure, 'seatsTotal' | 'seatsTaken'>): number {
  return Math.max(0, departure.seatsTotal - departure.seatsTaken)
}

export function addMinutes(time: string, delta: number): string {
  const [hours, minutes] = time.split(':').map(Number)
  const total = Math.min(24 * 60 - 1, Math.max(0, hours * 60 + minutes + delta))
  const hh = String(Math.floor(total / 60)).padStart(2, '0')
  const mm = String(total % 60).padStart(2, '0')
  return `${hh}:${mm}`
}

export const DAY_LABEL: Record<DayKey, string> = {
  today: 'Today',
  tomorrow: 'Tomorrow',
  sat: 'Saturday',
}

export const DAY_SHORT: Record<DayKey, string> = {
  today: 'Today',
  tomorrow: 'Tomorrow',
  sat: 'Sat',
}

export function departureLabel(day: DayKey, time: string): string {
  return day === 'today' ? time : `${DAY_SHORT[day]} ${time}`
}

export function durationLabel(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? `${hours} h ${rest} min` : `${hours} h`
}

export function pluralSeats(count: number): string {
  return `${count} ${count === 1 ? 'seat' : 'seats'}`
}

/** Formats the national number (without +27) as 82 123 4567 while typing. */
export function formatPhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '').replace(/^0/, '').slice(0, 9)
  if (digits.length <= 2) return digits
  if (digits.length <= 5) return `${digits.slice(0, 2)} ${digits.slice(2)}`
  return `${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`
}

export function phoneDigits(raw: string): string {
  return raw.replace(/\D/g, '')
}

export function fullPhone(formatted: string): string {
  return `+27 ${formatted}`.trim()
}
