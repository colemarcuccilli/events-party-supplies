import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Calendar, Check, Ruler, Users } from 'lucide-react'
import { PRODUCTS } from '../data/products'
import { LinkButton } from '../components/ui/Button'
import { cn } from '../lib/cn'

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>()
  const product = PRODUCTS.find((p) => p.slug === slug)

  if (!product) return <Navigate to="/products" replace />

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3)

  return (
    <div className="pt-32 pb-20">
      <section className="container-wide px-6">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-cream/60 hover:text-cream"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All services
        </Link>

        <div className="mt-10 grid lg:grid-cols-[1.1fr_1fr] gap-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10"
          >
            <img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
            <div className={cn('absolute inset-0 mix-blend-overlay opacity-40 bg-gradient-to-br', product.accent)} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-blush-300">{product.category}</p>
            <h1 className="mt-3 font-serif text-5xl md:text-6xl text-cream leading-[1.05]">
              {product.name}
            </h1>
            <p className="mt-5 text-cream/70 text-lg leading-relaxed">{product.tagline}</p>
            <p className="mt-4 text-cream/60 leading-relaxed">{product.description}</p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl glass">
                <p className="text-[10px] uppercase tracking-[0.25em] text-cream/50">From</p>
                <p className="mt-1 font-serif text-2xl text-cream">${product.pricePerHour}</p>
                <p className="text-xs text-cream/50">/hour</p>
              </div>
              <div className="p-4 rounded-2xl glass">
                <p className="text-[10px] uppercase tracking-[0.25em] text-cream/50">Minimum</p>
                <p className="mt-1 font-serif text-2xl text-cream">{product.minHours}</p>
                <p className="text-xs text-cream/50">hours</p>
              </div>
              <div className="p-4 rounded-2xl glass">
                <p className="text-[10px] uppercase tracking-[0.25em] text-cream/50">Attendant</p>
                <p className="mt-1 font-serif text-2xl text-cream">Yes</p>
                <p className="text-xs text-cream/50">included</p>
              </div>
            </div>

            <ul className="mt-8 space-y-3">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-cream/80">
                  <Check className="h-4 w-4 mt-1 text-gold-400" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-2xl border border-white/10">
                <Users className="h-5 w-5 text-blush-300 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-cream/50">Capacity</p>
                  <p className="text-sm text-cream">{product.capacity}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-2xl border border-white/10">
                <Ruler className="h-5 w-5 text-blush-300 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-cream/50">Space</p>
                  <p className="text-sm text-cream">{product.spaceRequired}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <LinkButton
                to={`/book?product=${product.id}`}
                size="lg"
                icon={<Calendar className="h-4 w-4" />}
              >
                Book {product.name}
              </LinkButton>
              <LinkButton to="/contact" variant="outline" size="lg">
                Ask a question
              </LinkButton>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-wide px-6 mt-24">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-serif text-3xl md:text-4xl text-cream">You'll also love</h2>
          <Link to="/products" className="text-xs uppercase tracking-[0.25em] text-cream/60 hover:text-cream inline-flex items-center gap-2">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.id}
              to={`/products/${r.slug}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10"
            >
              <img src={r.image} alt={r.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className={cn('absolute inset-0 mix-blend-overlay opacity-40 bg-gradient-to-tr', r.accent)} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6">
                <p className="text-[10px] uppercase tracking-[0.25em] text-blush-300">{r.category}</p>
                <p className="mt-1 font-serif text-2xl text-cream">{r.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
