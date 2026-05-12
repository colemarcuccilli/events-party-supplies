import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  Check,
  Cloud,
  Flame,
  IceCreamCone,
  PartyPopper,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react'
import { useRef } from 'react'
import { PRODUCTS, PACKAGES } from '../data/products'
import { LinkButton } from '../components/ui/Button'
import SectionHeader from '../components/ui/SectionHeader'
import { cn } from '../lib/cn'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Signature />
      <WhyUs />
      <Packages />
      <Process />
      <Testimonials />
      <FinalCTA />
    </>
  )
}

/* ============================================================
 * Hero
 * ============================================================ */
function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60])

  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-center pt-32 overflow-hidden bg-grain">
      <div className="container-wide relative px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
        <motion.div style={{ y: y2 }} className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs uppercase tracking-[0.3em] text-blush-200 mb-6"
          >
            <Sparkles className="h-3 w-3 text-gold-400" />
            Fort Wayne · Indiana
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="font-serif text-[clamp(56px,9vw,128px)] leading-[0.95] tracking-tight text-cream"
          >
            The party
            <br />
            doesn't start
            <br />
            <span className="text-gradient-rose italic block mt-2" style={{ fontFamily: 'var(--font-display)', fontSize: '1.05em', lineHeight: '0.85' }}>
              until we arrive.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 max-w-xl text-cream/70 text-lg leading-relaxed"
          >
            Foam-Daddy cannons, inflatable mega-slides, flavored ice bars and 360°
            booths — concierge-level party experiences for backyards, weddings,
            and corporate takeovers across the Midwest.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <LinkButton to="/book" size="lg" icon={<Calendar className="h-4 w-4" />}>
              Book your event
            </LinkButton>
            <LinkButton to="/products" variant="outline" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
              Browse services
            </LinkButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4 text-cream/60 text-sm"
          >
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-gold-400" /> Fully insured
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-gold-400" /> Setup & teardown included
            </span>
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-gold-400" /> 4.9★ from 200+ events
            </span>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: y1 }} className="relative aspect-[4/5] lg:aspect-square">
          {/* Floating product cards */}
          <FloatingCard
            className="absolute top-0 left-0 w-3/4 h-2/3"
            delay={0.2}
            tilt={-6}
            image="https://images.unsplash.com/photo-1533147670608-2a2f9775d72f?auto=format&fit=crop&w=900&q=80"
            label="Foam Daddy"
            sublabel="Signature"
            icon={<Cloud className="h-4 w-4" />}
          />
          <FloatingCard
            className="absolute bottom-0 right-0 w-3/5 h-1/2"
            delay={0.4}
            tilt={5}
            image="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=80"
            label="Mega Slide"
            sublabel="22ft tall"
            icon={<Zap className="h-4 w-4" />}
          />
          <FloatingCard
            className="absolute top-1/3 right-4 w-1/3 h-1/3"
            delay={0.6}
            tilt={-3}
            image="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=500&q=80"
            label="Flavored Ice"
            sublabel="8 syrups"
            icon={<IceCreamCone className="h-4 w-4" />}
          />

          {/* decorative blob */}
          <div className="absolute -z-10 inset-10 bg-gradient-to-br from-blush-500/40 via-coral/30 to-gold-400/30 animate-blob blur-2xl" />
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/40 text-[10px] uppercase tracking-[0.35em]">
        scroll
        <div className="h-10 w-px bg-gradient-to-b from-blush-400/0 via-blush-400 to-blush-400/0" />
      </div>
    </section>
  )
}

function FloatingCard({
  className,
  delay,
  tilt,
  image,
  label,
  sublabel,
  icon,
}: {
  className: string
  delay: number
  tilt: number
  image: string
  label: string
  sublabel: string
  icon: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 0 }}
      animate={{ opacity: 1, y: 0, rotate: tilt }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      className={cn('overflow-hidden rounded-3xl border border-white/10 shadow-card', className)}
    >
      <div className="relative h-full w-full">
        <img src={image} alt={label} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
        <div className="absolute inset-0 p-4 flex flex-col justify-end">
          <span className="inline-flex items-center gap-1.5 self-start text-[10px] uppercase tracking-[0.2em] px-2 py-1 rounded-full glass text-cream">
            {icon}
            {sublabel}
          </span>
          <p className="mt-2 font-serif text-xl text-cream">{label}</p>
        </div>
      </div>
    </motion.div>
  )
}

/* ============================================================
 * Marquee
 * ============================================================ */
function Marquee() {
  const items = [
    'Foam parties',
    '★',
    'Inflatable slides',
    '★',
    'Flavored ice',
    '★',
    'Balloon arches',
    '★',
    '360° photo booths',
    '★',
    'Custom installations',
    '★',
    'Castle bouncers',
    '★',
    'Glow walls',
    '★',
  ]
  return (
    <section className="relative border-y border-white/5 py-6 overflow-hidden bg-onyx/60">
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: '-50%' }}
        transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
        className="flex gap-10 whitespace-nowrap text-2xl md:text-4xl font-serif text-cream/80"
      >
        {[...items, ...items].map((label, i) => (
          <span
            key={i}
            className={cn('inline-flex items-center', label === '★' && 'text-gold-400')}
          >
            {label === '★' ? <Star className="h-5 w-5 fill-current" /> : <em className="italic font-light">{label}</em>}
          </span>
        ))}
      </motion.div>
    </section>
  )
}

/* ============================================================
 * Signature
 * ============================================================ */
function Signature() {
  const top4 = PRODUCTS.slice(0, 4)
  return (
    <section className="section">
      <SectionHeader
        eyebrow="Signature experiences"
        title="The lineup that"
        scriptTitle="steals the show."
        description="Four flagship party experiences. Mix and match them — or hand us the calendar and we'll build the whole night."
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4 container-wide">
        {top4.map((p, idx) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-onyx/40 hover:bg-onyx/60 transition-colors"
          >
            <Link to={`/products/${p.slug}`} className="block h-full">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={cn('absolute inset-0 mix-blend-overlay opacity-50 bg-gradient-to-tr', p.accent)} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute top-4 left-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full glass text-[10px] uppercase tracking-[0.2em]">
                  <Flame className="h-3 w-3 text-gold-400" />
                  {p.category}
                </div>
              </div>

              <div className="p-6 absolute bottom-0 left-0 right-0">
                <p className="text-[10px] uppercase tracking-[0.25em] text-blush-300 mb-2">
                  from ${p.pricePerHour}/hr · {p.minHours} hr min
                </p>
                <h3 className="font-serif text-2xl text-cream group-hover:text-gradient-rose transition-colors">
                  {p.name}
                </h3>
                <p className="mt-2 text-sm text-cream/60 line-clamp-2">{p.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-[0.25em] text-cream/70 group-hover:text-blush-300 transition-colors">
                  Discover <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <LinkButton to="/products" variant="outline" size="lg">
          See the full lineup
        </LinkButton>
      </div>
    </section>
  )
}

/* ============================================================
 * Why us
 * ============================================================ */
function WhyUs() {
  const reasons = [
    {
      icon: <PartyPopper className="h-6 w-6" />,
      title: 'Concierge-style production',
      body: 'You sign once. We deliver, set up, run, and break down — your job is to enjoy your event.',
    },
    {
      icon: <Check className="h-6 w-6" />,
      title: 'Fully insured + permitted',
      body: 'COI provided for any venue. Hypoallergenic foam. Background-checked staff. Sanitized inflatables.',
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: 'Designed, not just rented',
      body: 'Every install is color-matched to your event. We send a moodboard before we send a truck.',
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Late-notice friendly',
      body: 'Same-week bookings welcomed — our fleet stays on standby. Ask about our weekend openings.',
    },
  ]

  return (
    <section className="section bg-onyx/30 border-y border-white/5 relative">
      <SectionHeader
        eyebrow="Why Events Party Supplies"
        title="Not your average"
        scriptTitle="party rental."
        description="We're a full production house. Inflatables and foam are just the most fun way to introduce ourselves."
      />

      <div className="container-tight mt-16 grid md:grid-cols-2 gap-6">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative p-8 rounded-3xl glass overflow-hidden"
          >
            <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blush-500/10 blur-3xl group-hover:bg-blush-500/30 transition-colors" />
            <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-blush-500/30 to-gold-500/20 border border-blush-400/30 text-blush-200 mb-5">
              {r.icon}
            </div>
            <h3 className="font-serif text-2xl text-cream">{r.title}</h3>
            <p className="mt-2 text-cream/70 leading-relaxed">{r.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
 * Packages
 * ============================================================ */
function Packages() {
  return (
    <section className="section">
      <SectionHeader
        eyebrow="Curated packages"
        title="Three ways to"
        scriptTitle="be the moment."
        description="Hand-curated combos that get booked over and over. Need something custom? We do that too."
      />

      <div className="container-wide mt-16 grid lg:grid-cols-3 gap-6">
        {PACKAGES.map((pkg, idx) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={cn(
              'relative p-8 rounded-3xl border overflow-hidden',
              pkg.highlight
                ? 'border-blush-400/40 bg-gradient-to-b from-blush-500/15 via-onyx/60 to-onyx/60 shadow-glow-pink'
                : 'border-white/10 bg-onyx/40',
            )}
          >
            {pkg.highlight && (
              <div className="absolute top-5 right-5 px-3 py-1 rounded-full bg-gradient-to-r from-blush-500 to-gold-500 text-ink text-[10px] uppercase tracking-[0.2em] font-bold">
                Most booked
              </div>
            )}
            <p className="text-xs uppercase tracking-[0.3em] text-blush-300">{pkg.name}</p>
            <p className="mt-3 font-serif text-3xl text-cream">{pkg.tagline}</p>
            <p className="mt-6 text-5xl font-light text-cream">
              <span className="text-blush-300">$</span>
              {pkg.price.toLocaleString()}
              <span className="text-cream/40 text-base align-top ml-1">/event</span>
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-cream/40">{pkg.best_for}</p>

            <ul className="mt-8 space-y-3">
              {pkg.includes.map((inc) => (
                <li key={inc} className="flex items-start gap-3 text-sm text-cream/80">
                  <Check className="h-4 w-4 mt-0.5 text-gold-400" />
                  {inc}
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <LinkButton
                to={`/book?package=${pkg.id}`}
                variant={pkg.highlight ? 'primary' : 'outline'}
                size="md"
                className="w-full"
              >
                Book {pkg.name}
              </LinkButton>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
 * Process
 * ============================================================ */
function Process() {
  const steps = [
    {
      step: '01',
      title: 'Pick your vibe',
      body: 'Browse the lineup, pick a package, or DM us your Pinterest board. We respond same-day.',
    },
    {
      step: '02',
      title: 'Lock the date',
      body: 'A 25% deposit holds your day. We send a full moodboard within 48 hours for sign-off.',
    },
    {
      step: '03',
      title: 'We show up. Set up. Pop off.',
      body: 'Our crew rolls in 2 hours early, runs the gear, posts the night, then disappears like a hangover.',
    },
  ]

  return (
    <section className="section bg-onyx/30 border-y border-white/5">
      <SectionHeader
        eyebrow="How it works"
        title="From DM to"
        scriptTitle="dance floor."
      />

      <div className="container-tight mt-16 grid md:grid-cols-3 gap-10 relative">
        <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-blush-400/50 to-transparent" />
        {steps.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative text-center"
          >
            <div className="relative mx-auto mb-6 inline-flex items-center justify-center h-24 w-24 rounded-full glass border-blush-400/30">
              <span
                className="text-gradient-rose italic"
                style={{ fontFamily: 'var(--font-display)', fontSize: '46px' }}
              >
                {s.step}
              </span>
            </div>
            <h3 className="font-serif text-2xl text-cream">{s.title}</h3>
            <p className="mt-3 text-cream/70 max-w-sm mx-auto">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
 * Testimonials
 * ============================================================ */
function Testimonials() {
  const quotes = [
    {
      name: 'Maya R.',
      role: 'Birthday host · Fort Wayne',
      body: 'The foam cannon was unreal. My friends were so wet by hour two that we had to issue refunds on outfits.',
    },
    {
      name: 'Marcus & Priya',
      role: 'Couple · The Patel wedding',
      body: 'They built a 16-foot balloon arch on-site, ran our flavored ice bar, then helped break down the dance floor. Worth every penny.',
    },
    {
      name: 'Ashleigh K.',
      role: 'Senior PM · Northgate Logistics',
      body: 'Booked them for our corporate summer party. The 360 booth video clips were on every team Slack within an hour.',
    },
  ]
  return (
    <section className="section">
      <SectionHeader
        eyebrow="Word on the street"
        title="What past guests"
        scriptTitle="keep texting us."
      />

      <div className="container-wide mt-16 grid lg:grid-cols-3 gap-6">
        {quotes.map((q, i) => (
          <motion.figure
            key={q.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="relative p-8 rounded-3xl glass-rose"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-4 w-4 fill-gold-400 text-gold-400" />
              ))}
            </div>
            <blockquote className="font-serif text-xl text-cream leading-snug italic">
              "{q.body}"
            </blockquote>
            <figcaption className="mt-6 text-sm">
              <span className="text-cream font-medium">{q.name}</span>
              <span className="block text-cream/50 text-xs uppercase tracking-[0.2em] mt-1">
                {q.role}
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}

/* ============================================================
 * Final CTA
 * ============================================================ */
function FinalCTA() {
  return (
    <section className="section">
      <div className="container-tight relative overflow-hidden rounded-[40px] bg-gradient-to-br from-blush-500 via-coral to-gold-500 p-12 md:p-20 text-center text-ink">
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-white/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-ink/20 blur-3xl" />

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative font-serif text-5xl md:text-7xl leading-[0.95]"
        >
          Ready to throw the kind of party
          <br />
          <span style={{ fontFamily: 'var(--font-display)' }} className="italic">
            people remember?
          </span>
        </motion.h2>

        <p className="relative mt-6 max-w-xl mx-auto text-ink/80">
          Tell us the date, the vibe, and the headcount. We'll do everything else.
        </p>

        <div className="relative mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-ink text-cream text-sm font-semibold tracking-wide uppercase shadow-card hover:scale-[1.02] transition-transform"
          >
            <Calendar className="h-4 w-4" />
            Book your event
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-ink/30 text-ink text-sm font-semibold tracking-wide uppercase hover:bg-ink/10 transition-colors"
          >
            <ArrowRight className="h-4 w-4" />
            Just ask us a question
          </Link>
        </div>
      </div>
    </section>
  )
}
