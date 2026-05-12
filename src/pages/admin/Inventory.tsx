import { Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Package, TrendingUp } from 'lucide-react'
import AdminShell from '../../components/layout/AdminShell'
import { adminSession, bookingsStore } from '../../lib/store'
import { PRODUCTS } from '../../data/products'
import { useMemo } from 'react'

export default function AdminInventory() {
  if (!adminSession.isSignedIn()) return <Navigate to="/admin" replace />

  const bookings = bookingsStore.list()
  const productUsage = useMemo(() => {
    const counts: Record<string, number> = {}
    bookings.forEach((b) =>
      b.productIds.forEach((id) => {
        counts[id] = (counts[id] ?? 0) + 1
      }),
    )
    return counts
  }, [bookings])

  return (
    <AdminShell>
      <div className="mb-8">
        <p className="text-[10px] uppercase tracking-[0.3em] text-blush-300">Console</p>
        <h1 className="font-serif text-4xl text-cream mt-1">Inventory & services</h1>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {PRODUCTS.map((p, i) => {
          const used = productUsage[p.id] ?? 0
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-3xl overflow-hidden border border-white/10 bg-onyx/40"
            >
              <div className="relative aspect-[4/3]">
                <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass text-[10px] uppercase tracking-[0.2em]">
                  <Package className="h-3 w-3 text-gold-400" />
                  {p.category}
                </span>
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-blush-500 to-gold-500 text-ink text-[10px] uppercase tracking-[0.2em] font-semibold">
                  <TrendingUp className="h-3 w-3" />
                  {used} booked
                </span>
              </div>
              <div className="p-5">
                <p className="font-serif text-xl text-cream">{p.name}</p>
                <p className="text-cream/50 text-xs mt-1">${p.pricePerHour}/hr · min {p.minHours}h</p>
                <p className="text-cream/70 text-sm mt-3 line-clamp-2">{p.tagline}</p>

                <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] uppercase tracking-[0.2em]">
                  <div className="p-2 rounded-xl bg-white/5">
                    <p className="text-cream/40">Capacity</p>
                    <p className="text-cream text-xs normal-case tracking-normal mt-1">{p.capacity}</p>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5">
                    <p className="text-cream/40">Space</p>
                    <p className="text-cream text-xs normal-case tracking-normal mt-1">{p.spaceRequired}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-10 p-6 rounded-3xl border border-blush-400/30 bg-gradient-to-br from-blush-500/10 to-gold-500/10">
        <p className="text-[10px] uppercase tracking-[0.3em] text-blush-300">Editorial note</p>
        <p className="mt-3 text-cream/80 leading-relaxed">
          Inventory editing (uploading new services, updating pricing, attaching media) is wired
          to read from a static catalog today. In production, swap{' '}
          <code className="text-blush-300 bg-white/5 px-1.5 py-0.5 rounded">src/data/products.ts</code>{' '}
          for a Supabase/Sanity-backed source — the rest of the UI already binds to the same
          shape.
        </p>
      </div>
    </AdminShell>
  )
}
