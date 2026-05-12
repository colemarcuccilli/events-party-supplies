import { useEffect, useMemo, useState } from 'react'
import { Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format, isAfter, parseISO } from 'date-fns'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  DollarSign,
  PieChart,
  TrendingUp,
} from 'lucide-react'
import AdminShell from '../../components/layout/AdminShell'
import { bookingsStore, adminSession } from '../../lib/store'
import { PACKAGES } from '../../data/products'
import type { Booking } from '../../lib/types'

export default function AdminDashboard() {
  if (!adminSession.isSignedIn()) return <Navigate to="/admin" replace />

  const [bookings, setBookings] = useState<Booking[]>([])
  useEffect(() => setBookings(bookingsStore.list()), [])

  const stats = useMemo(() => {
    const upcoming = bookings.filter(
      (b) => b.status !== 'cancelled' && isAfter(parseISO(b.eventDate), new Date()),
    )
    const pending = bookings.filter((b) => b.status === 'pending')
    const revenue = bookings
      .filter((b) => b.status !== 'cancelled')
      .reduce((sum, b) => sum + b.estimatedTotal, 0)
    const completed = bookings.filter((b) => b.status === 'completed').length
    return {
      total: bookings.length,
      upcoming: upcoming.length,
      pending: pending.length,
      revenue,
      completed,
    }
  }, [bookings])

  const upcomingList = bookings
    .filter((b) => b.status !== 'cancelled' && isAfter(parseISO(b.eventDate), new Date()))
    .slice(0, 5)

  const pendingList = bookings.filter((b) => b.status === 'pending').slice(0, 5)

  return (
    <AdminShell>
      <div className="mb-10">
        <p className="text-[10px] uppercase tracking-[0.3em] text-blush-300">Console</p>
        <h1 className="font-serif text-4xl text-cream mt-1">
          Welcome back, <span style={{ fontFamily: 'var(--font-display)' }} className="text-gradient-rose italic">team.</span>
        </h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard
          icon={<CalendarDays className="h-5 w-5" />}
          label="Upcoming events"
          value={stats.upcoming.toString()}
          accent="from-blush-400 to-blush-600"
        />
        <StatCard
          icon={<Clock className="h-5 w-5" />}
          label="Pending review"
          value={stats.pending.toString()}
          accent="from-gold-400 to-gold-600"
        />
        <StatCard
          icon={<CheckCircle2 className="h-5 w-5" />}
          label="Completed"
          value={stats.completed.toString()}
          accent="from-coral to-blush-500"
        />
        <StatCard
          icon={<DollarSign className="h-5 w-5" />}
          label="Projected revenue"
          value={`$${stats.revenue.toLocaleString()}`}
          accent="from-gold-400 to-blush-400"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <SectionCard
          icon={<TrendingUp className="h-4 w-4" />}
          title="Upcoming events"
          link="/admin/bookings"
        >
          {upcomingList.length === 0 ? (
            <EmptyState label="Nothing scheduled yet — share the booking link!" />
          ) : (
            <ul className="divide-y divide-white/5">
              {upcomingList.map((b) => (
                <li key={b.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-cream truncate">{b.customerName}</p>
                    <p className="text-xs text-cream/50 truncate">
                      {format(parseISO(b.eventDate), 'EEE, MMM d')} · {b.startTime} · {b.venue}
                    </p>
                  </div>
                  <span className="text-xs text-blush-300 whitespace-nowrap">
                    ${b.estimatedTotal.toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>

        <SectionCard
          icon={<Clock className="h-4 w-4" />}
          title="Pending approvals"
          link="/admin/bookings"
        >
          {pendingList.length === 0 ? (
            <EmptyState label="No pending bookings. You're all caught up." />
          ) : (
            <ul className="divide-y divide-white/5">
              {pendingList.map((b) => {
                const pkg = PACKAGES.find((p) => p.id === b.packageId)
                return (
                  <li key={b.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-cream truncate">{b.customerName}</p>
                      <p className="text-xs text-cream/50 truncate">
                        {pkg ? pkg.name + ' · ' : ''}{format(parseISO(b.eventDate), 'MMM d')}
                      </p>
                    </div>
                    <span className="px-2 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] bg-gold-500/15 text-gold-300 whitespace-nowrap">
                      Pending
                    </span>
                  </li>
                )
              })}
            </ul>
          )}
        </SectionCard>
      </div>

      <div className="mt-6 p-6 rounded-3xl border border-white/10 bg-onyx/40">
        <div className="flex items-center gap-2 mb-4">
          <PieChart className="h-4 w-4 text-blush-300" />
          <p className="text-xs uppercase tracking-[0.25em] text-blush-300">
            Service mix
          </p>
        </div>
        <ServiceMix bookings={bookings} />
      </div>
    </AdminShell>
  )
}

function StatCard({
  icon,
  label,
  value,
  accent,
}: {
  icon: React.ReactNode
  label: string
  value: string
  accent: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden p-5 rounded-3xl border border-white/10 bg-onyx/40"
    >
      <div className={`absolute -top-10 -right-10 h-32 w-32 rounded-full blur-2xl bg-gradient-to-br opacity-30 ${accent}`} />
      <div className="relative">
        <span className="inline-flex items-center justify-center h-10 w-10 rounded-2xl bg-white/5 border border-white/10 text-blush-200">
          {icon}
        </span>
        <p className="mt-4 text-[10px] uppercase tracking-[0.25em] text-cream/50">{label}</p>
        <p className="mt-1 font-serif text-3xl text-cream">{value}</p>
      </div>
    </motion.div>
  )
}

function SectionCard({
  icon,
  title,
  link,
  children,
}: {
  icon: React.ReactNode
  title: string
  link?: string
  children: React.ReactNode
}) {
  return (
    <div className="p-6 rounded-3xl border border-white/10 bg-onyx/40">
      <div className="flex items-center justify-between mb-4">
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-blush-300">
          {icon}
          {title}
        </p>
        {link && (
          <Link to={link} className="text-xs uppercase tracking-[0.2em] text-cream/50 hover:text-cream inline-flex items-center gap-1">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        )}
      </div>
      {children}
    </div>
  )
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="py-8 text-center text-cream/40 text-sm">
      {label}
    </div>
  )
}

function ServiceMix({ bookings }: { bookings: Booking[] }) {
  const counts: Record<string, number> = {}
  bookings.forEach((b) => {
    b.productIds.forEach((id) => {
      counts[id] = (counts[id] ?? 0) + 1
    })
    if (b.packageId) counts['__pkg_' + b.packageId] = (counts['__pkg_' + b.packageId] ?? 0) + 1
  })
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6)
  const max = Math.max(...entries.map(([, v]) => v), 1)
  if (entries.length === 0) {
    return <EmptyState label="No data yet — bookings will populate this chart." />
  }
  return (
    <div className="space-y-3">
      {entries.map(([id, count]) => {
        const isPkg = id.startsWith('__pkg_')
        const label = isPkg
          ? PACKAGES.find((p) => '__pkg_' + p.id === id)?.name ?? id
          : id
        return (
          <div key={id} className="grid grid-cols-[160px_1fr_auto] items-center gap-3">
            <span className="text-sm text-cream/80 truncate">{label}</span>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blush-500 via-coral to-gold-500"
                style={{ width: `${(count / max) * 100}%` }}
              />
            </div>
            <span className="text-sm text-cream/60 tabular-nums">{count}</span>
          </div>
        )
      })}
    </div>
  )
}
