import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles } from 'lucide-react'
import logo from '../../assets/LogoDarkBackground.png'
import { cn } from '../../lib/cn'

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-ink/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent',
      )}
    >
      <nav className="container-wide flex items-center justify-between gap-6 px-6 py-4">
        <Link to="/" className="group flex items-center gap-3">
          <img
            src={logo}
            alt="Events Party Supplies"
            className="h-12 w-auto transition-transform group-hover:rotate-[-2deg]"
          />
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative px-4 py-2 text-sm font-medium tracking-wide uppercase transition-colors',
                    'text-cream/70 hover:text-cream',
                    isActive && 'text-cream',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-blush-500/30 via-coral/20 to-gold-500/30 border border-blush-400/30"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/book"
            className="group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide uppercase overflow-hidden bg-gradient-to-r from-blush-500 via-coral to-gold-500 text-ink shadow-glow-pink"
          >
            <Sparkles className="h-4 w-4" />
            Book your event
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-white/10 text-cream"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-white/5 bg-ink/95 backdrop-blur-xl"
          >
            <ul className="flex flex-col gap-1 px-6 py-6">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'block px-4 py-3 rounded-2xl text-sm font-medium tracking-wide uppercase',
                        isActive
                          ? 'bg-gradient-to-r from-blush-500/30 via-coral/20 to-gold-500/30 text-cream'
                          : 'text-cream/70 hover:bg-white/5',
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-4">
                <Link
                  to="/book"
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold tracking-wide uppercase bg-gradient-to-r from-blush-500 via-coral to-gold-500 text-ink"
                >
                  <Sparkles className="h-4 w-4" /> Book your event
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
