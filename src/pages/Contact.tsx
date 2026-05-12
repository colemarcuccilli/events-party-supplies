import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Instagram, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import { cn } from '../lib/cn'

type Inquiry = {
  name: string
  email: string
  topic: string
  message: string
}

const INQUIRY_KEY = 'eps.inquiries.v1'

export default function Contact() {
  const [form, setForm] = useState<Inquiry>({ name: '', email: '', topic: 'General inquiry', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const prev = JSON.parse(localStorage.getItem(INQUIRY_KEY) ?? '[]')
      prev.unshift({ ...form, createdAt: new Date().toISOString() })
      localStorage.setItem(INQUIRY_KEY, JSON.stringify(prev))
    } catch {
      /* no-op */
    }
    setSent(true)
  }

  if (sent) {
    return (
      <div className="pt-32 pb-20">
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="container-tight section text-center"
        >
          <div className="mx-auto mb-8 inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blush-500 to-gold-500 shadow-glow-pink">
            <Check className="h-10 w-10 text-ink" strokeWidth={3} />
          </div>
          <h2 className="font-serif text-5xl text-cream">
            Got it. <span style={{ fontFamily: 'var(--font-display)' }} className="text-gradient-rose italic">We'll be in touch.</span>
          </h2>
          <p className="mt-4 text-cream/70 max-w-lg mx-auto">
            We respond to inquiries within 4 business hours. If it's urgent, slide into our Instagram DMs.
          </p>
        </motion.section>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-20">
      <section className="section pb-10">
        <SectionHeader
          eyebrow="Let's chat"
          title="Tell us about the"
          scriptTitle="night you're planning."
          description="We respond same-day, every day. You can also DM us on Instagram — that's where the magic happens fastest."
        />
      </section>

      <section className="section pt-0">
        <div className="container-wide grid lg:grid-cols-[1.2fr_1fr] gap-10">
          <form onSubmit={submit} className="space-y-5">
            <Field label="Your name">
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Maya Robinson"
              />
            </Field>
            <Field label="Email">
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="maya@email.com"
              />
            </Field>
            <Field label="What's this about?">
              <select
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="text-cream"
              >
                {['General inquiry', 'Custom package', 'Wedding / large event', 'Vendor partnership', 'Press', 'Other'].map((t) => (
                  <option key={t} value={t} className="bg-ink">
                    {t}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Tell us everything">
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Date, headcount, venue, the kind of night you want…"
              />
            </Field>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm uppercase tracking-wide font-semibold bg-gradient-to-r from-blush-500 via-coral to-gold-500 text-ink shadow-glow-pink hover:brightness-110 transition-all"
            >
              <Sparkles className="h-4 w-4" /> Send it our way
            </button>
          </form>

          <aside className="space-y-4">
            <InfoCard icon={<Mail />} label="Email" value="hello@eventspartysupplies.com" />
            <InfoCard icon={<Phone />} label="Phone" value="(260) 555-0142" />
            <InfoCard
              icon={<Instagram />}
              label="Instagram"
              value="@eve.ntsupplies"
              href="https://www.instagram.com/eve.ntsupplies/"
            />
            <InfoCard
              icon={<MapPin />}
              label="Service area"
              value="Fort Wayne, IN + 60 mile radius"
            />
            <div className="p-6 rounded-3xl border border-blush-400/30 bg-gradient-to-b from-blush-500/10 to-onyx/40">
              <p className="text-xs uppercase tracking-[0.3em] text-blush-300">Response time</p>
              <p className="mt-2 font-serif text-3xl text-cream">{'< 4 hrs'}</p>
              <p className="text-cream/60 text-sm mt-2">Monday–Saturday. Sundays we are out running someone else's party.</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.25em] text-blush-300 mb-2">
        {label}
      </span>
      <div className={cn('rounded-2xl border border-white/10 bg-onyx/40 px-4 py-3 focus-within:border-blush-400/60 transition-colors')}>
        {children}
      </div>
    </label>
  )
}

function InfoCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href?: string
}) {
  const Tag = (href ? 'a' : 'div') as React.ElementType
  return (
    <Tag
      href={href}
      target={href ? '_blank' : undefined}
      rel={href ? 'noreferrer' : undefined}
      className="flex items-center gap-4 p-5 rounded-2xl border border-white/10 hover:border-blush-400/40 transition-colors"
    >
      <span className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-gradient-to-br from-blush-500/30 to-gold-500/20 text-blush-200">
        {icon}
      </span>
      <div>
        <p className="text-[10px] uppercase tracking-[0.25em] text-cream/50">{label}</p>
        <p className="text-cream">{value}</p>
      </div>
    </Tag>
  )
}
