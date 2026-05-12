import { useMemo, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { format, parseISO } from 'date-fns'
import {
  Check,
  Mail,
  MapPin,
  Phone,
  Search,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react'
import AdminShell from '../../components/layout/AdminShell'
import { adminSession, bookingsStore, newId } from '../../lib/store'
import { PACKAGES, PRODUCTS } from '../../data/products'
import type { Booking } from '../../lib/types'
import { cn } from '../../lib/cn'

const STATUSES: Booking['status'][] = ['pending', 'confirmed', 'completed', 'cancelled']

const seedDemo = (): Booking[] => [
  {
    id: newId(),
    createdAt: new Date().toISOString(),
    status: 'pending',
    customerName: 'Maya Robinson',
    email: 'maya@email.com',
    phone: '(260) 555-0142',
    eventDate: format(new Date(Date.now() + 14 * 86400000), 'yyyy-MM-dd'),
    startTime: '6:00 PM',
    hours: 4,
    packageId: 'showstopper',
    productIds: [],
    guestCount: 80,
    venue: '123 Lake Ave, Fort Wayne, IN',
    notes: 'Sweet 16 — pink & gold theme. Power outlets on east patio.',
    estimatedTotal: 1450,
  },
  {
    id: newId(),
    createdAt: new Date().toISOString(),
    status: 'confirmed',
    customerName: 'Marcus & Priya Patel',
    email: 'marcusp@email.com',
    phone: '(260) 555-0188',
    eventDate: format(new Date(Date.now() + 30 * 86400000), 'yyyy-MM-dd'),
    startTime: '4:00 PM',
    hours: 5,
    packageId: 'main-character',
    productIds: ['glow-arch'],
    guestCount: 220,
    venue: 'The Wells Pavilion · 145 Front St',
    notes: 'Wedding — 16 ft glow arch, ice cart at cocktail hour, foam at reception.',
    estimatedTotal: 3115,
  },
]

export default function AdminBookings() {
  if (!adminSession.isSignedIn()) return <Navigate to="/admin" replace />

  const [bookings, setBookings] = useState<Booking[]>(() => bookingsStore.list())
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<'all' | Booking['status']>('all')
  const [active, setActive] = useState<string | null>(null)

  const refresh = () => setBookings(bookingsStore.list())

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      if (filter !== 'all' && b.status !== filter) return false
      if (!q) return true
      const hay = `${b.customerName} ${b.email} ${b.venue} ${b.notes}`.toLowerCase()
      return hay.includes(q.toLowerCase())
    })
  }, [bookings, q, filter])

  const updateStatus = (id: string, status: Booking['status']) => {
    bookingsStore.update(id, { status })
    refresh()
  }
  const remove = (id: string) => {
    bookingsStore.remove(id)
    refresh()
    if (active === id) setActive(null)
  }
  const seed = () => {
    seedDemo().forEach((b) => bookingsStore.create(b))
    refresh()
  }

  const open = bookings.find((b) => b.id === active)

  return (
    <AdminShell>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-blush-300">Console</p>
          <h1 className="font-serif text-4xl text-cream mt-1">Bookings</h1>
        </div>
        <button
          onClick={seed}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs uppercase tracking-[0.25em] border border-blush-400/30 text-blush-200 hover:bg-blush-500/10"
        >
          <Sparkles className="h-4 w-4" />
          Add demo bookings
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <label className="flex-1 min-w-[260px] relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-cream/40" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, email, or venue"
            className="rounded-2xl border border-white/10 bg-onyx/40 pl-11 pr-4 py-3 focus-within:border-blush-400/60"
          />
        </label>
        <div className="flex gap-2 flex-wrap">
          {(['all', ...STATUSES] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={cn(
                'px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.2em] border transition-colors',
                filter === s
                  ? 'bg-gradient-to-r from-blush-500 to-gold-500 text-ink border-transparent'
                  : 'border-white/10 text-cream/60 hover:border-blush-400/40',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-onyx/40 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-left text-[10px] uppercase tracking-[0.25em] text-cream/40 border-b border-white/5">
              <th className="px-5 py-4 font-medium">Customer</th>
              <th className="px-5 py-4 font-medium hidden md:table-cell">Date</th>
              <th className="px-5 py-4 font-medium hidden lg:table-cell">Package</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="py-16 text-center text-cream/40 text-sm">
                  No bookings match. Click "Add demo bookings" to populate.
                </td>
              </tr>
            )}
            {filtered.map((b) => {
              const pkg = PACKAGES.find((p) => p.id === b.packageId)
              return (
                <tr
                  key={b.id}
                  className="border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors"
                  onClick={() => setActive(b.id)}
                >
                  <td className="px-5 py-4">
                    <p className="text-cream font-medium">{b.customerName}</p>
                    <p className="text-cream/40 text-xs">{b.email}</p>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <p className="text-cream text-sm">{format(parseISO(b.eventDate), 'MMM d, yyyy')}</p>
                    <p className="text-cream/40 text-xs">{b.startTime} · {b.hours}h</p>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell">
                    <p className="text-cream/80 text-sm">{pkg?.name ?? 'À la carte'}</p>
                    <p className="text-cream/40 text-xs">{b.guestCount} guests</p>
                  </td>
                  <td className="px-5 py-4">
                    <StatusPill status={b.status} />
                  </td>
                  <td className="px-5 py-4 text-right text-cream">
                    ${b.estimatedTotal.toLocaleString()}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {open && (
        <Drawer onClose={() => setActive(null)} booking={open} onStatus={updateStatus} onRemove={remove} />
      )}
    </AdminShell>
  )
}

function StatusPill({ status }: { status: Booking['status'] }) {
  const styles: Record<Booking['status'], string> = {
    pending: 'bg-gold-500/15 text-gold-300',
    confirmed: 'bg-blush-500/15 text-blush-200',
    completed: 'bg-emerald-500/15 text-emerald-300',
    cancelled: 'bg-coral/15 text-coral',
  }
  return (
    <span className={cn('px-2.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em]', styles[status])}>
      {status}
    </span>
  )
}

function Drawer({
  booking,
  onClose,
  onStatus,
  onRemove,
}: {
  booking: Booking
  onClose: () => void
  onStatus: (id: string, status: Booking['status']) => void
  onRemove: (id: string) => void
}) {
  const pkg = PACKAGES.find((p) => p.id === booking.packageId)
  const addons = booking.productIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean)
  return (
    <>
      <div className="fixed inset-0 z-40 bg-ink/70 backdrop-blur-sm" onClick={onClose} />
      <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-xl border-l border-blush-400/20 bg-onyx overflow-y-auto">
        <div className="sticky top-0 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-onyx/90 backdrop-blur-xl">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-blush-300">Booking</p>
            <p className="text-cream font-mono text-sm">{booking.id.slice(0, 8)}</p>
          </div>
          <button
            onClick={onClose}
            className="h-10 w-10 rounded-full border border-white/10 inline-flex items-center justify-center text-cream/70 hover:text-cream"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-cream/40">Customer</p>
            <p className="font-serif text-3xl text-cream mt-1">{booking.customerName}</p>
            <div className="mt-3 grid sm:grid-cols-2 gap-2 text-sm">
              <a href={`mailto:${booking.email}`} className="inline-flex items-center gap-2 text-cream/80 hover:text-cream">
                <Mail className="h-4 w-4 text-blush-300" />
                {booking.email}
              </a>
              <a href={`tel:${booking.phone}`} className="inline-flex items-center gap-2 text-cream/80 hover:text-cream">
                <Phone className="h-4 w-4 text-blush-300" />
                {booking.phone}
              </a>
              <p className="inline-flex items-center gap-2 text-cream/80">
                <Users className="h-4 w-4 text-blush-300" />
                {booking.guestCount} guests
              </p>
              <p className="inline-flex items-center gap-2 text-cream/80">
                <MapPin className="h-4 w-4 text-blush-300" />
                {booking.venue}
              </p>
            </div>
          </div>

          <div className="p-5 rounded-3xl glass-rose">
            <p className="text-[10px] uppercase tracking-[0.25em] text-blush-300">Event</p>
            <p className="font-serif text-2xl text-cream mt-1">
              {format(parseISO(booking.eventDate), 'EEEE, MMMM d, yyyy')}
            </p>
            <p className="text-cream/60 text-sm">{booking.startTime} · {booking.hours} hours</p>
          </div>

          {pkg && (
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-cream/40 mb-2">Package</p>
              <p className="text-cream">{pkg.name}</p>
              <p className="text-cream/50 text-xs">{pkg.tagline}</p>
            </div>
          )}

          {addons.length > 0 && (
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-cream/40 mb-2">Add-ons</p>
              <ul className="space-y-1 text-sm text-cream/80">
                {addons.map((a) => a && <li key={a.id}>· {a.name}</li>)}
              </ul>
            </div>
          )}

          {booking.notes && (
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-cream/40 mb-2">Notes</p>
              <p className="text-cream/80 text-sm leading-relaxed">{booking.notes}</p>
            </div>
          )}

          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-cream/40 mb-3">
              Update status
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  onClick={() => onStatus(booking.id, s)}
                  className={cn(
                    'inline-flex items-center justify-center gap-1 px-3 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] border',
                    s === booking.status
                      ? 'bg-gradient-to-r from-blush-500 to-gold-500 text-ink border-transparent'
                      : 'border-white/10 text-cream/60 hover:border-blush-400/40',
                  )}
                >
                  {s === booking.status && <Check className="h-3 w-3" />}
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex justify-between items-center">
            <p className="text-cream/50 text-xs">Estimated total</p>
            <p className="font-serif text-2xl text-cream">${booking.estimatedTotal.toLocaleString()}</p>
          </div>

          <button
            onClick={() => onRemove(booking.id)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-coral/40 text-coral/80 hover:bg-coral/10 text-xs uppercase tracking-[0.25em]"
          >
            <Trash2 className="h-4 w-4" />
            Delete booking
          </button>
        </div>
      </aside>
    </>
  )
}
