import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  addMonths,
  endOfMonth,
  format,
  isBefore,
  isSameDay,
  startOfDay,
  startOfMonth,
} from 'date-fns'
import {
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Mail,
  Phone,
  Sparkles,
  User,
  Users,
} from 'lucide-react'
import SectionHeader from '../components/ui/SectionHeader'
import { PACKAGES, PRODUCTS } from '../data/products'
import { bookingsStore, newId } from '../lib/store'
import { cn } from '../lib/cn'
import type { Booking } from '../lib/types'

const TIMES = ['12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '8:00 PM', '10:00 PM']

export default function BookingPage() {
  const [params] = useSearchParams()
  const initialPackageId = params.get('package') ?? ''
  const initialProductId = params.get('product') ?? ''

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  const [packageId, setPackageId] = useState<string>(initialPackageId)
  const [productIds, setProductIds] = useState<string[]>(
    initialProductId ? [initialProductId] : [],
  )
  const [eventDate, setEventDate] = useState<Date | null>(null)
  const [startTime, setStartTime] = useState<string>(TIMES[2])
  const [hours, setHours] = useState<number>(3)
  const [form, setForm] = useState({
    customerName: '',
    email: '',
    phone: '',
    venue: '',
    guestCount: 50,
    notes: '',
  })
  const [submitted, setSubmitted] = useState<Booking | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const taken = useMemo(() => new Set(bookingsStore.list().filter((b) => b.status !== 'cancelled').map((b) => b.eventDate)), [submitted])

  const estimatedTotal = useMemo(() => {
    const pkg = PACKAGES.find((p) => p.id === packageId)
    const productsTotal = productIds.reduce((sum, id) => {
      const prod = PRODUCTS.find((p) => p.id === id)
      return prod ? sum + prod.pricePerHour * Math.max(prod.minHours, hours) : sum
    }, 0)
    return (pkg?.price ?? 0) + productsTotal
  }, [packageId, productIds, hours])

  const togglePackage = (id: string) => setPackageId((cur) => (cur === id ? '' : id))
  const toggleProduct = (id: string) =>
    setProductIds((cur) => (cur.includes(id) ? cur.filter((p) => p !== id) : [...cur, id]))

  const validate = (): boolean => {
    const next: Record<string, string> = {}
    if (!form.customerName.trim()) next.customerName = 'Please share your name'
    if (!form.email.trim()) next.email = 'We need an email to send your confirmation'
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) next.email = 'That email looks off'
    if (!form.phone.trim()) next.phone = 'A phone number helps us coordinate on the day'
    if (!form.venue.trim()) next.venue = 'Where is the party?'
    if (form.guestCount < 5) next.guestCount = 'We require at least 5 guests'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = () => {
    if (!eventDate) return
    if (!validate()) return
    const booking: Booking = {
      id: newId(),
      createdAt: new Date().toISOString(),
      status: 'pending',
      customerName: form.customerName,
      email: form.email,
      phone: form.phone,
      eventDate: format(eventDate, 'yyyy-MM-dd'),
      startTime,
      hours,
      packageId: packageId || undefined,
      productIds,
      guestCount: form.guestCount,
      venue: form.venue,
      notes: form.notes,
      estimatedTotal,
    }
    bookingsStore.create(booking)
    setSubmitted(booking)
    setStep(4)
  }

  return (
    <div className="pt-32 pb-20">
      <section className="section pb-10">
        <SectionHeader
          eyebrow="Book your event"
          title="Three steps to"
          scriptTitle="the best night ever."
          description="Pick a package or build à la carte, lock in your date, and tell us where to roll up. We respond within 4 hours."
        />
      </section>

      <section className="container-wide px-6">
        <Stepper step={step} />

        {step === 1 && (
          <Step1
            packageId={packageId}
            productIds={productIds}
            togglePackage={togglePackage}
            toggleProduct={toggleProduct}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <Step2
            eventDate={eventDate}
            setEventDate={setEventDate}
            taken={taken}
            startTime={startTime}
            setStartTime={setStartTime}
            hours={hours}
            setHours={setHours}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
          />
        )}
        {step === 3 && (
          <Step3
            form={form}
            setForm={setForm}
            errors={errors}
            estimatedTotal={estimatedTotal}
            packageId={packageId}
            productIds={productIds}
            eventDate={eventDate}
            startTime={startTime}
            hours={hours}
            onBack={() => setStep(2)}
            onSubmit={submit}
          />
        )}
        {step === 4 && submitted && <Step4 booking={submitted} />}
      </section>
    </div>
  )
}

/* ============================================================ */
function Stepper({ step }: { step: number }) {
  const labels = ['What you want', 'When you want it', 'Your details', 'Confirmed']
  return (
    <ol className="mb-12 grid grid-cols-4 gap-2 max-w-3xl mx-auto">
      {labels.map((label, i) => {
        const n = i + 1
        const active = n === step
        const done = n < step
        return (
          <li
            key={label}
            className={cn(
              'flex flex-col items-center gap-2 text-center text-[10px] uppercase tracking-[0.25em]',
              active ? 'text-cream' : done ? 'text-gold-400' : 'text-cream/40',
            )}
          >
            <div
              className={cn(
                'h-10 w-10 rounded-full flex items-center justify-center font-serif text-lg border transition-all',
                active && 'bg-gradient-to-br from-blush-500 to-gold-500 text-ink border-transparent shadow-glow-pink',
                done && 'border-gold-400/60 text-gold-300',
                !active && !done && 'border-white/10',
              )}
            >
              {done ? <Check className="h-4 w-4" /> : n}
            </div>
            <span className="hidden sm:inline">{label}</span>
          </li>
        )
      })}
    </ol>
  )
}

/* ============================================================ */
function Step1({
  packageId,
  productIds,
  togglePackage,
  toggleProduct,
  onNext,
}: {
  packageId: string
  productIds: string[]
  togglePackage: (id: string) => void
  toggleProduct: (id: string) => void
  onNext: () => void
}) {
  const canProceed = packageId || productIds.length > 0
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
      <div>
        <h3 className="font-serif text-3xl text-cream mb-6">Pick a package</h3>
        <div className="grid lg:grid-cols-3 gap-6">
          {PACKAGES.map((p) => {
            const active = p.id === packageId
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => togglePackage(p.id)}
                className={cn(
                  'group relative text-left p-6 rounded-3xl border transition-all',
                  active
                    ? 'border-blush-400/60 bg-gradient-to-b from-blush-500/15 to-onyx/60 shadow-glow-pink'
                    : 'border-white/10 bg-onyx/40 hover:border-blush-400/30',
                )}
              >
                {active && (
                  <div className="absolute top-4 right-4 h-7 w-7 rounded-full bg-gradient-to-br from-blush-500 to-gold-500 text-ink inline-flex items-center justify-center">
                    <Check className="h-4 w-4" />
                  </div>
                )}
                <p className="text-xs uppercase tracking-[0.25em] text-blush-300">{p.name}</p>
                <p className="mt-3 font-serif text-2xl text-cream">{p.tagline}</p>
                <p className="mt-4 text-3xl text-cream">
                  <span className="text-blush-300">$</span>
                  {p.price.toLocaleString()}
                </p>
                <p className="text-xs text-cream/50 mt-1">{p.best_for}</p>
                <ul className="mt-5 space-y-2 text-sm text-cream/70">
                  {p.includes.map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-4 w-4 mt-0.5 text-gold-400" />
                      {i}
                    </li>
                  ))}
                </ul>
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <h3 className="font-serif text-3xl text-cream mb-2">Add à la carte</h3>
        <p className="text-cream/60 text-sm mb-6">Mix anything in — extra hours, more cannons, custom installs. Final pricing confirmed in our reply.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRODUCTS.map((p) => {
            const active = productIds.includes(p.id)
            return (
              <button
                key={p.id}
                onClick={() => toggleProduct(p.id)}
                className={cn(
                  'group relative text-left p-4 rounded-2xl border transition-all flex gap-4',
                  active
                    ? 'border-blush-400/60 bg-blush-500/10'
                    : 'border-white/10 bg-onyx/30 hover:border-blush-400/30',
                )}
              >
                <img src={p.image} alt={p.name} className="h-16 w-16 rounded-xl object-cover" />
                <div className="flex-1">
                  <p className="text-cream text-sm font-medium">{p.name}</p>
                  <p className="text-cream/50 text-xs mt-1">${p.pricePerHour}/hr · {p.minHours}h min</p>
                </div>
                <div
                  className={cn(
                    'h-6 w-6 rounded-full border flex items-center justify-center transition-colors',
                    active ? 'bg-gold-400 border-transparent text-ink' : 'border-white/20',
                  )}
                >
                  {active && <Check className="h-3.5 w-3.5" />}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={cn(
            'inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm uppercase tracking-wide font-semibold transition-all',
            canProceed
              ? 'bg-gradient-to-r from-blush-500 via-coral to-gold-500 text-ink shadow-glow-pink hover:brightness-110'
              : 'bg-white/5 text-cream/30 cursor-not-allowed',
          )}
        >
          Continue
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  )
}

/* ============================================================ */
function Step2({
  eventDate,
  setEventDate,
  taken,
  startTime,
  setStartTime,
  hours,
  setHours,
  onBack,
  onNext,
}: {
  eventDate: Date | null
  setEventDate: (d: Date) => void
  taken: Set<string>
  startTime: string
  setStartTime: (t: string) => void
  hours: number
  setHours: (h: number) => void
  onBack: () => void
  onNext: () => void
}) {
  const [cursorMonth, setCursorMonth] = useState<Date>(startOfMonth(new Date()))
  const today = startOfDay(new Date())

  const grid = useMemo(() => {
    const first = startOfMonth(cursorMonth)
    const last = endOfMonth(cursorMonth)
    const pad: (Date | null)[] = Array.from({ length: first.getDay() }, () => null)
    const days: Date[] = Array.from(
      { length: last.getDate() },
      (_, i) => new Date(first.getFullYear(), first.getMonth(), i + 1),
    )
    return [...pad, ...days]
  }, [cursorMonth])

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid lg:grid-cols-[1.2fr_1fr] gap-10">
      <div className="p-6 rounded-3xl border border-white/10 bg-onyx/30">
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={() => setCursorMonth((m) => addMonths(m, -1))}
            className="h-10 w-10 rounded-full inline-flex items-center justify-center border border-white/10 text-cream"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <p className="font-serif text-2xl text-cream">{format(cursorMonth, 'MMMM yyyy')}</p>
          <button
            type="button"
            onClick={() => setCursorMonth((m) => addMonths(m, 1))}
            className="h-10 w-10 rounded-full inline-flex items-center justify-center border border-white/10 text-cream"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-7 text-[10px] uppercase tracking-[0.2em] text-cream/40 mb-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <span key={i} className="text-center py-1">{d}</span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {grid.map((d, i) => {
            if (!d) return <div key={`pad-${i}`} />
            const past = isBefore(d, today)
            const isTaken = taken.has(format(d, 'yyyy-MM-dd'))
            const isSelected = eventDate && isSameDay(d, eventDate)
            const disabled = past || isTaken
            return (
              <button
                key={i}
                type="button"
                disabled={disabled}
                onClick={() => setEventDate(d)}
                className={cn(
                  'aspect-square rounded-xl text-sm transition-all relative',
                  disabled
                    ? 'text-cream/20 cursor-not-allowed'
                    : isSelected
                      ? 'bg-gradient-to-br from-blush-500 to-gold-500 text-ink font-semibold shadow-glow-pink'
                      : 'text-cream/80 hover:bg-blush-500/10',
                )}
              >
                {d.getDate()}
                {isTaken && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-coral" />
                )}
              </button>
            )
          })}
        </div>
        <div className="mt-6 flex items-center gap-4 text-xs text-cream/50">
          <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-coral inline-block" /> Booked</span>
          <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-gold-400 inline-block" /> Available</span>
        </div>
      </div>

      <div className="space-y-6">
        <div className="p-6 rounded-3xl border border-white/10 bg-onyx/30">
          <p className="text-xs uppercase tracking-[0.25em] text-blush-300 mb-4 inline-flex items-center gap-2">
            <Clock className="h-3.5 w-3.5" /> Start time
          </p>
          <div className="grid grid-cols-3 gap-2">
            {TIMES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setStartTime(t)}
                className={cn(
                  'px-3 py-2 rounded-xl text-sm transition-all',
                  startTime === t
                    ? 'bg-gradient-to-r from-blush-500 to-gold-500 text-ink font-medium'
                    : 'border border-white/10 text-cream/70 hover:border-blush-400/40',
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-3xl border border-white/10 bg-onyx/30">
          <p className="text-xs uppercase tracking-[0.25em] text-blush-300 mb-4">
            How many hours?
          </p>
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setHours(Math.max(2, hours - 1))}
              className="h-10 w-10 rounded-full border border-white/10 text-cream inline-flex items-center justify-center"
              aria-label="Decrease hours"
            >
              -
            </button>
            <div className="text-center">
              <p className="font-serif text-5xl text-cream">{hours}</p>
              <p className="text-cream/50 text-xs uppercase tracking-[0.25em] mt-1">hours</p>
            </div>
            <button
              type="button"
              onClick={() => setHours(Math.min(10, hours + 1))}
              className="h-10 w-10 rounded-full border border-white/10 text-cream inline-flex items-center justify-center"
              aria-label="Increase hours"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-cream/80 hover:border-blush-400/40 text-sm uppercase tracking-wide"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>
          <button
            onClick={onNext}
            disabled={!eventDate}
            className={cn(
              'inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm uppercase tracking-wide font-semibold transition-all',
              eventDate
                ? 'bg-gradient-to-r from-blush-500 via-coral to-gold-500 text-ink shadow-glow-pink hover:brightness-110'
                : 'bg-white/5 text-cream/30 cursor-not-allowed',
            )}
          >
            Continue
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

/* ============================================================ */
function Step3({
  form,
  setForm,
  errors,
  estimatedTotal,
  packageId,
  productIds,
  eventDate,
  startTime,
  hours,
  onBack,
  onSubmit,
}: {
  form: {
    customerName: string
    email: string
    phone: string
    venue: string
    guestCount: number
    notes: string
  }
  setForm: React.Dispatch<React.SetStateAction<{
    customerName: string
    email: string
    phone: string
    venue: string
    guestCount: number
    notes: string
  }>>
  errors: Record<string, string>
  estimatedTotal: number
  packageId: string
  productIds: string[]
  eventDate: Date | null
  startTime: string
  hours: number
  onBack: () => void
  onSubmit: () => void
}) {
  const pkg = PACKAGES.find((p) => p.id === packageId)
  const addons = productIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean)

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid lg:grid-cols-[1.2fr_1fr] gap-10">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
        className="space-y-5"
      >
        <Field label="Your name" icon={<User className="h-4 w-4" />} error={errors.customerName}>
          <input
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            placeholder="Maya Robinson"
          />
        </Field>
        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Email" icon={<Mail className="h-4 w-4" />} error={errors.email}>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="maya@email.com"
            />
          </Field>
          <Field label="Phone" icon={<Phone className="h-4 w-4" />} error={errors.phone}>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="(260) 555-0142"
            />
          </Field>
        </div>
        <Field label="Venue / address" icon={<MapPin className="h-4 w-4" />} error={errors.venue}>
          <input
            value={form.venue}
            onChange={(e) => setForm({ ...form, venue: e.target.value })}
            placeholder="123 Lake Ave, Fort Wayne, IN"
          />
        </Field>
        <Field label="Approx guest count" icon={<Users className="h-4 w-4" />} error={errors.guestCount}>
          <input
            type="number"
            min={5}
            value={form.guestCount}
            onChange={(e) => setForm({ ...form, guestCount: Number(e.target.value) })}
          />
        </Field>
        <Field label="Anything else?">
          <textarea
            rows={4}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Tell us about the vibe, the theme, parking, power outlets, surprises…"
          />
        </Field>

        <div className="flex items-center justify-between gap-3 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-cream/80 hover:border-blush-400/40 text-sm uppercase tracking-wide"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm uppercase tracking-wide font-semibold bg-gradient-to-r from-blush-500 via-coral to-gold-500 text-ink shadow-glow-pink hover:brightness-110 transition-all"
          >
            <Sparkles className="h-4 w-4" />
            Submit booking
          </button>
        </div>
      </form>

      <aside className="p-6 rounded-3xl border border-blush-400/30 bg-gradient-to-b from-blush-500/10 to-onyx/40 h-fit lg:sticky lg:top-32">
        <p className="text-xs uppercase tracking-[0.3em] text-blush-300">Your event</p>
        <p className="mt-3 font-serif text-2xl text-cream inline-flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 text-gold-400" />
          {eventDate ? format(eventDate, 'EEE, MMM d, yyyy') : '—'}
        </p>
        <p className="text-cream/60 text-sm mt-1">{startTime} · {hours} hours</p>

        <div className="my-6 h-px bg-white/10" />

        {pkg && (
          <div className="mb-4">
            <p className="text-xs uppercase tracking-[0.2em] text-cream/40">Package</p>
            <div className="flex justify-between mt-1">
              <p className="text-cream">{pkg.name}</p>
              <p className="text-cream">${pkg.price.toLocaleString()}</p>
            </div>
          </div>
        )}

        {addons.length > 0 && (
          <div className="mb-4">
            <p className="text-xs uppercase tracking-[0.2em] text-cream/40 mb-2">Add-ons</p>
            <ul className="space-y-1 text-sm">
              {addons.map((a) =>
                a ? (
                  <li key={a.id} className="flex justify-between text-cream/80">
                    <span>{a.name}</span>
                    <span>${(a.pricePerHour * Math.max(a.minHours, hours)).toLocaleString()}</span>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        )}

        <div className="my-6 h-px bg-white/10" />

        <div className="flex justify-between items-baseline">
          <p className="text-xs uppercase tracking-[0.2em] text-cream/40">Estimated total</p>
          <p className="font-serif text-3xl text-cream">${estimatedTotal.toLocaleString()}</p>
        </div>
        <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-cream/40">
          25% deposit due to confirm · Final invoice within 24h
        </p>
      </aside>
    </motion.div>
  )
}

function Field({
  label,
  icon,
  error,
  children,
}: {
  label: string
  icon?: React.ReactNode
  error?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-blush-300 mb-2">
        {icon}
        {label}
      </span>
      <div
        className={cn(
          'rounded-2xl border bg-onyx/40 px-4 py-3 transition-colors',
          error ? 'border-coral/60' : 'border-white/10 focus-within:border-blush-400/60',
        )}
      >
        {children}
      </div>
      {error && <p className="mt-1.5 text-xs text-coral">{error}</p>}
    </label>
  )
}

/* ============================================================ */
function Step4({ booking }: { booking: Booking }) {
  useEffect(() => {
    const html = document.documentElement
    html.classList.add('pointer-events-auto')
  }, [])
  const pkg = PACKAGES.find((p) => p.id === booking.packageId)
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto text-center"
    >
      <div className="mx-auto mb-8 inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blush-500 to-gold-500 shadow-glow-pink">
        <Check className="h-10 w-10 text-ink" strokeWidth={3} />
      </div>
      <h2 className="font-serif text-5xl text-cream">
        You're <span style={{ fontFamily: 'var(--font-display)' }} className="text-gradient-rose italic">on the list.</span>
      </h2>
      <p className="mt-5 text-cream/70 text-lg">
        Booking <span className="text-blush-300 font-mono">{booking.id.slice(0, 8)}</span> received.
        We'll reply within 4 hours to confirm and send your invoice.
      </p>

      <div className="mt-10 p-6 rounded-3xl glass text-left">
        <p className="text-xs uppercase tracking-[0.25em] text-blush-300">Summary</p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <dt className="text-cream/50">Event date</dt>
          <dd className="text-cream text-right">{format(new Date(booking.eventDate), 'EEE, MMM d, yyyy')}</dd>
          <dt className="text-cream/50">Time</dt>
          <dd className="text-cream text-right">{booking.startTime} · {booking.hours} hr</dd>
          <dt className="text-cream/50">Venue</dt>
          <dd className="text-cream text-right">{booking.venue}</dd>
          <dt className="text-cream/50">Guests</dt>
          <dd className="text-cream text-right">{booking.guestCount}</dd>
          {pkg && (
            <>
              <dt className="text-cream/50">Package</dt>
              <dd className="text-cream text-right">{pkg.name}</dd>
            </>
          )}
          <dt className="text-cream/50">Estimated total</dt>
          <dd className="text-cream text-right font-semibold">${booking.estimatedTotal.toLocaleString()}</dd>
        </dl>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-white/15 text-cream/80 hover:border-blush-400/40 text-sm uppercase tracking-wide"
        >
          Back to home
        </Link>
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-blush-500 to-gold-500 text-ink text-sm font-semibold uppercase tracking-wide"
        >
          See past events
        </Link>
      </div>
    </motion.div>
  )
}
