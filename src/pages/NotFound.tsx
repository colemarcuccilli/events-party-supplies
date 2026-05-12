import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section text-center pt-40">
      <p className="text-xs uppercase tracking-[0.3em] text-blush-300">404</p>
      <h1 className="mt-4 font-serif text-7xl text-cream">
        That page got <span style={{ fontFamily: 'var(--font-display)' }} className="text-gradient-rose italic">foamed.</span>
      </h1>
      <p className="mt-5 text-cream/70 max-w-md mx-auto">
        We can't find what you were looking for — but we can find the foam cannon. Try one of these instead.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-blush-500 via-coral to-gold-500 text-ink text-sm font-semibold uppercase tracking-wide"
        >
          Home
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-white/15 text-cream/80 hover:border-blush-400/40 text-sm uppercase tracking-wide"
        >
          Browse services
        </Link>
      </div>
    </section>
  )
}
