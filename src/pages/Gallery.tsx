import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import { GALLERY } from '../data/products'
import { cn } from '../lib/cn'

const FILTERS = [
  'all', 'foam', 'inflatable', 'ice', 'wedding', 'corporate', 'birthday',
] as const

type Filter = typeof FILTERS[number]

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const [active, setActive] = useState<string | null>(null)

  const items = useMemo(
    () => (filter === 'all' ? GALLERY : GALLERY.filter((g) => g.category === filter)),
    [filter],
  )
  const open = items.find((i) => i.id === active)

  return (
    <div className="pt-32 pb-20">
      <section className="section pb-10">
        <SectionHeader
          eyebrow="Receipts"
          title="The events we've"
          scriptTitle="set on fire."
          description="200+ events. 60,000 cups of flavored ice. Roughly 14 swimming pools' worth of foam. Here's a taste."
        />

        <div className="container-wide mt-12 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-5 py-2.5 text-xs uppercase tracking-[0.25em] rounded-full border transition-all',
                filter === f
                  ? 'bg-gradient-to-r from-blush-500 to-gold-500 text-ink border-transparent'
                  : 'border-white/10 text-cream/70 hover:border-blush-400/40 hover:text-cream',
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="container-wide px-6">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {items.map((g, i) => (
            <motion.button
              key={g.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: (i % 9) * 0.05 }}
              onClick={() => setActive(g.id)}
              className="group relative mb-6 block w-full break-inside-avoid overflow-hidden rounded-3xl border border-white/10 bg-onyx text-left"
            >
              <img
                src={g.image}
                alt={g.title}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent opacity-80" />
              <div className="absolute bottom-0 inset-x-0 p-5">
                <p className="text-[10px] uppercase tracking-[0.25em] text-blush-300">{g.category}</p>
                <p className="font-serif text-xl text-cream mt-1">{g.title}</p>
                <p className="text-cream/60 text-xs mt-1">{g.blurb}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              layoutId={`card-${open.id}`}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="relative max-w-4xl w-full max-h-[90vh] rounded-3xl overflow-hidden border border-blush-400/30"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={open.image} alt={open.title} className="w-full h-full object-cover max-h-[78vh]" />
              <button
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full glass text-cream hover:bg-white/20"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-ink to-transparent">
                <p className="text-[10px] uppercase tracking-[0.25em] text-blush-300">{open.category}</p>
                <p className="font-serif text-3xl text-cream mt-1">{open.title}</p>
                <p className="text-cream/70 mt-1">{open.blurb}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
