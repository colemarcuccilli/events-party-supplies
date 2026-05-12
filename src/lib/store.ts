import type { Booking } from './types'

const BOOKINGS_KEY = 'eps.bookings.v1'
const ADMIN_KEY = 'eps.admin.session.v1'

const safeGet = <T,>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

const safeSet = (key: string, value: unknown) => {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* quota or privacy mode — silently no-op */
  }
}

export const bookingsStore = {
  list(): Booking[] {
    return safeGet<Booking[]>(BOOKINGS_KEY, [])
  },
  create(booking: Booking): void {
    const all = this.list()
    all.unshift(booking)
    safeSet(BOOKINGS_KEY, all)
  },
  update(id: string, patch: Partial<Booking>): void {
    const all = this.list().map((b) => (b.id === id ? { ...b, ...patch } : b))
    safeSet(BOOKINGS_KEY, all)
  },
  remove(id: string): void {
    safeSet(
      BOOKINGS_KEY,
      this.list().filter((b) => b.id !== id),
    )
  },
  isDateTaken(date: string): boolean {
    return this.list().some(
      (b) => b.eventDate === date && b.status !== 'cancelled',
    )
  },
}

export const adminSession = {
  // Demo credentials. In real deployment swap this for Supabase Auth
  // or a similar managed identity provider.
  signIn(email: string, password: string): boolean {
    const ok = email.trim().toLowerCase() === 'admin@eventsps.com' && password === 'partytime'
    if (ok) safeSet(ADMIN_KEY, { email, signedInAt: Date.now() })
    return ok
  },
  signOut(): void {
    if (typeof window !== 'undefined') localStorage.removeItem(ADMIN_KEY)
  },
  isSignedIn(): boolean {
    return Boolean(safeGet<{ email: string } | null>(ADMIN_KEY, null))
  },
}

export const newId = (): string =>
  // crypto.randomUUID is available in all evergreen browsers we target
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
