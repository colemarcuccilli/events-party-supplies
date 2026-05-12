import { NavLink, useNavigate } from 'react-router-dom'
import {
  CalendarDays,
  LayoutDashboard,
  LogOut,
  Package,
  Sparkles,
} from 'lucide-react'
import { adminSession } from '../../lib/store'
import logo from '../../assets/LogoDarkBackground.png'
import { cn } from '../../lib/cn'

const items = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
  { to: '/admin/bookings', label: 'Bookings', icon: <CalendarDays className="h-4 w-4" /> },
  { to: '/admin/inventory', label: 'Inventory', icon: <Package className="h-4 w-4" /> },
]

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const nav = useNavigate()
  return (
    <div className="min-h-screen grid lg:grid-cols-[260px_1fr]">
      <aside className="hidden lg:flex flex-col gap-2 border-r border-white/5 bg-onyx/60 backdrop-blur-xl p-6 sticky top-0 h-screen">
        <img src={logo} alt="Events Party Supplies" className="h-12 mb-6" />
        <p className="text-[10px] uppercase tracking-[0.3em] text-blush-300 mb-2 px-3">Console</p>
        <nav className="flex flex-col gap-1">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-4 py-3 rounded-2xl text-sm uppercase tracking-[0.18em] transition-all',
                  isActive
                    ? 'bg-gradient-to-r from-blush-500/30 via-coral/20 to-gold-500/30 text-cream border border-blush-400/30'
                    : 'text-cream/60 hover:text-cream hover:bg-white/5',
                )
              }
            >
              {i.icon}
              {i.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto space-y-3">
          <div className="p-4 rounded-2xl border border-blush-400/30 bg-blush-500/10">
            <p className="text-[10px] uppercase tracking-[0.25em] text-blush-300 mb-1 inline-flex items-center gap-1">
              <Sparkles className="h-3 w-3" /> Tip
            </p>
            <p className="text-xs text-cream/70 leading-relaxed">
              Bookings live in this browser's localStorage. Clear storage to reset the demo.
            </p>
          </div>
          <button
            onClick={() => {
              adminSession.signOut()
              nav('/admin')
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border border-white/10 text-cream/70 hover:text-cream hover:border-blush-400/40 text-xs uppercase tracking-[0.25em]"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex flex-col">
        <header className="lg:hidden border-b border-white/5 bg-onyx/60 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
          <img src={logo} alt="Events" className="h-9" />
          <button
            onClick={() => {
              adminSession.signOut()
              nav('/admin')
            }}
            className="text-[10px] uppercase tracking-[0.25em] text-cream/70"
          >
            Sign out
          </button>
        </header>
        <nav className="lg:hidden flex gap-2 px-4 py-3 border-b border-white/5 overflow-x-auto">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              className={({ isActive }) =>
                cn(
                  'shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em]',
                  isActive
                    ? 'bg-gradient-to-r from-blush-500 to-gold-500 text-ink'
                    : 'border border-white/10 text-cream/60',
                )
              }
            >
              {i.icon}
              {i.label}
            </NavLink>
          ))}
        </nav>
        <main className="flex-1 p-6 lg:p-10">{children}</main>
      </div>
    </div>
  )
}
