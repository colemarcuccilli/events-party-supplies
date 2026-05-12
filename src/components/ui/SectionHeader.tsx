import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'

type Props = {
  eyebrow?: string
  title: string
  scriptTitle?: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeader({
  eyebrow,
  title,
  scriptTitle,
  description,
  align = 'center',
  className,
}: Props) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="text-xs uppercase tracking-[0.32em] text-blush-300 mb-4"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="font-serif text-4xl md:text-6xl leading-[1.05] text-cream tracking-tight"
      >
        {title}{' '}
        {scriptTitle && (
          <span
            className="text-gradient-rose italic"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {scriptTitle}
          </span>
        )}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-cream/70 text-lg leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
