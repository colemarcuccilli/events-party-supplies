import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import SectionHeader from '../components/ui/SectionHeader'
import { cn } from '../lib/cn'

const FILTERS: { id: 'all' | 'foam' | 'inflatable' | 'ice' | 'extras'; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'foam', label: 'Foam' },
  { id: 'inflatable', label: 'Inflatables' },
  { id: 'ice', label: 'Flavored Ice' },
  { id: 'extras', label: 'Extras' },
]

export default function Products() {
  const [filter, setFilter] = useState<typeof FILTERS[number]['id']>('all')
  const filtered = useMemo(
    () => (filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <div className="pt-32">
      <section className="section">
        <SectionHeader
          eyebrow="Browse the lineup"
          title="Every service we"
          scriptTitle="rent, run, & rule."
          description="Six flagship offerings, infinitely combinable. Click any service for full specs, pricing tiers, and the FAQ we get asked most."
        />

        <div className="container-wide mt-12 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                'px-5 py-2.5 text-xs uppercase tracking-[0.25em] rounded-full border transition-all',
                filter === f.id
                  ? 'bg-gradient-to-r from-blush-500 to-gold-500 text-ink border-transparent shadow-glow-pink'
                  : 'border-white/10 text-cream/70 hover:border-blush-400/40 hover:text-cream',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="container-wide mt-12 grid gap-8 md:grid-cols-2">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-onyx/40"
            >
              <Link to={`/products/${p.slug}`} className="grid md:grid-cols-[1fr_1fr] h-full">
                <div className="relative aspect-[5/4] md:aspect-auto overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={cn('absolute inset-0 mix-blend-overlay opacity-50 bg-gradient-to-tr', p.accent)} />
                </div>
                <div className="p-8 md:p-10 flex flex-col">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-blush-300">
                    {p.category}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl text-cream">{p.name}</h3>
                  <p className="mt-3 text-cream/70 leading-relaxed">{p.tagline}</p>

                  <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-cream/50 uppercase tracking-[0.15em]">
                    <div>
                      <p className="text-cream font-medium text-sm normal-case tracking-normal">
                        ${p.pricePerHour}/hr
                      </p>
                      Starting from
                    </div>
                    <div>
                      <p className="text-cream font-medium text-sm normal-case tracking-normal">
                        {p.minHours} hours
                      </p>
                      Minimum booking
                    </div>
                  </div>

                  <span className="mt-auto pt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-blush-200 group-hover:text-cream transition-colors">
                    See details <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="container-tight mt-20">
          <div className="rounded-3xl glass-rose p-10 text-center">
            <Sparkles className="mx-auto h-6 w-6 text-gold-400" />
            <h3 className="mt-4 font-serif text-3xl text-cream">
              Looking for something custom?
            </h3>
            <p className="mt-3 text-cream/70 max-w-xl mx-auto">
              Themed builds, branded installs, multi-day takeovers — we have built it all.
              Send us your inspo board.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-blush-500 via-coral to-gold-500 text-ink text-sm font-semibold uppercase tracking-wide"
            >
              Start the conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
