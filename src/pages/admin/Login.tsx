import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { LockKeyhole, Mail, Sparkles } from 'lucide-react'
import { adminSession } from '../../lib/store'
import logo from '../../assets/LogoDarkBackground.png'
import { cn } from '../../lib/cn'

export default function AdminLogin() {
  const [email, setEmail] = useState('admin@eventsps.com')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  if (adminSession.isSignedIn()) return <Navigate to="/admin/dashboard" replace />

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (adminSession.signIn(email, password)) {
      nav('/admin/dashboard')
    } else {
      setErr('Wrong combo. Try the demo password: partytime')
    }
  }

  return (
    <div className="min-h-[100svh] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-10 rounded-3xl border border-blush-400/30 bg-gradient-to-b from-blush-500/15 via-onyx/60 to-onyx shadow-glow-pink"
      >
        <img src={logo} alt="Events Party Supplies" className="h-12 mx-auto mb-6" />
        <p className="text-center text-[10px] uppercase tracking-[0.3em] text-blush-300">
          Staff console
        </p>
        <h1 className="text-center mt-2 font-serif text-3xl text-cream">
          Welcome <span style={{ fontFamily: 'var(--font-display)' }} className="text-gradient-rose italic">back.</span>
        </h1>

        <form onSubmit={submit} className="mt-8 space-y-4">
          <Field icon={<Mail className="h-4 w-4" />} label="Email">
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
          </Field>
          <Field icon={<LockKeyhole className="h-4 w-4" />} label="Password">
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
          </Field>
          {err && <p className="text-xs text-coral">{err}</p>}

          <button
            type="submit"
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm uppercase tracking-wide font-semibold bg-gradient-to-r from-blush-500 via-coral to-gold-500 text-ink shadow-glow-pink hover:brightness-110 transition-all"
          >
            <Sparkles className="h-4 w-4" />
            Sign in
          </button>
        </form>

        <div className="mt-6 p-4 rounded-2xl border border-white/10 bg-onyx/40">
          <p className="text-[10px] uppercase tracking-[0.25em] text-cream/40 mb-2">Demo credentials</p>
          <p className="text-xs text-cream/70 font-mono">admin@eventsps.com</p>
          <p className="text-xs text-cream/70 font-mono">partytime</p>
        </div>

        <a
          href="/#/"
          className="mt-6 block text-center text-xs uppercase tracking-[0.25em] text-cream/40 hover:text-cream/80"
        >
          ← Back to site
        </a>
      </motion.div>
    </div>
  )
}

function Field({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-blush-300 mb-2">
        {icon}
        {label}
      </span>
      <div className={cn('rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 focus-within:border-blush-400/60')}>
        {children}
      </div>
    </label>
  )
}
