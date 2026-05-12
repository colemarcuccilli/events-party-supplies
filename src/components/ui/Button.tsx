import { Link } from 'react-router-dom'
import { type ComponentProps, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'ghost' | 'outline'

type CommonProps = {
  variant?: Variant
  size?: 'sm' | 'md' | 'lg'
  icon?: ReactNode
  className?: string
  children: ReactNode
}

const base =
  'inline-flex items-center justify-center gap-2 font-semibold tracking-wide uppercase transition-all duration-300 relative overflow-hidden rounded-full whitespace-nowrap'

const sizes: Record<NonNullable<CommonProps['size']>, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-sm',
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-blush-500 via-coral to-gold-500 text-ink shadow-glow-pink hover:brightness-110 active:scale-[0.98]',
  ghost:
    'text-cream/80 hover:text-cream hover:bg-white/5',
  outline:
    'border border-blush-400/40 text-cream hover:border-blush-400 hover:bg-blush-500/10',
}

export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  ...rest
}: CommonProps & ComponentProps<'button'>) {
  return (
    <button {...rest} className={cn(base, sizes[size], variants[variant], className)}>
      {icon}
      {children}
    </button>
  )
}

export function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  external = false,
}: CommonProps & { to: string; external?: boolean }) {
  const classes = cn(base, sizes[size], variants[variant], className)
  if (external) {
    return (
      <a href={to} target="_blank" rel="noreferrer" className={classes}>
        {icon}
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={classes}>
      {icon}
      {children}
    </Link>
  )
}
