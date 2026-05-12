import { useEffect, useMemo, useRef } from 'react'

/**
 * Animated confetti + foam-bubble background. Uses canvas so we don't ship
 * hundreds of DOM nodes; respects prefers-reduced-motion.
 */
export default function BackgroundFX() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || reduced) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const palette = ['#f6a7b6', '#e57089', '#d4af37', '#f4e4a1', '#ffffff']

    type P = {
      x: number
      y: number
      r: number
      s: number
      vx: number
      vy: number
      a: number
      c: string
      t: 'confetti' | 'bubble' | 'star'
      rot: number
      vr: number
    }

    const particles: P[] = []
    const count = Math.min(60, Math.floor((width * height) / 32000))

    const spawn = (): P => {
      const t = (Math.random() < 0.55 ? 'confetti' : Math.random() < 0.5 ? 'bubble' : 'star') as P['t']
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: t === 'bubble' ? 4 + Math.random() * 14 : 3 + Math.random() * 5,
        s: Math.random() * 0.5 + 0.2,
        vx: (Math.random() - 0.5) * 0.3,
        vy: t === 'bubble' ? -(0.2 + Math.random() * 0.6) : 0.2 + Math.random() * 0.6,
        a: 0.4 + Math.random() * 0.6,
        c: palette[Math.floor(Math.random() * palette.length)],
        t,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.04,
      }
    }

    for (let i = 0; i < count; i++) particles.push(spawn())

    let raf = 0
    const step = () => {
      ctx.clearRect(0, 0, width, height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.rot += p.vr
        if (p.y > height + 40) {
          p.x = Math.random() * width
          p.y = -20
        }
        if (p.y < -40) {
          p.x = Math.random() * width
          p.y = height + 20
        }
        ctx.save()
        ctx.globalAlpha = p.a
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.c

        if (p.t === 'bubble') {
          const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, p.r)
          grd.addColorStop(0, 'rgba(255,255,255,0.5)')
          grd.addColorStop(1, 'rgba(246,167,182,0.05)')
          ctx.fillStyle = grd
          ctx.beginPath()
          ctx.arc(0, 0, p.r, 0, Math.PI * 2)
          ctx.fill()
          ctx.strokeStyle = 'rgba(255,255,255,0.12)'
          ctx.stroke()
        } else if (p.t === 'star') {
          drawStar(ctx, 0, 0, 5, p.r, p.r * 0.4)
          ctx.fill()
        } else {
          ctx.fillRect(-p.r, -p.r * 0.4, p.r * 2, p.r * 0.8)
        }
        ctx.restore()
      })
      raf = requestAnimationFrame(step)
    }
    step()

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [reduced])

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 -z-10 opacity-60"
        aria-hidden
      />
      <div className="pointer-events-none fixed inset-0 -z-20 bg-confetti opacity-60" aria-hidden />
      <div className="pointer-events-none fixed inset-0 -z-30 bg-gradient-to-b from-onyx via-ink to-onyx" aria-hidden />
      <div className="pointer-events-none fixed -top-32 -left-32 -z-10 w-[600px] h-[600px] rounded-full bg-blush-500/15 blur-[160px]" aria-hidden />
      <div className="pointer-events-none fixed -bottom-32 -right-40 -z-10 w-[600px] h-[600px] rounded-full bg-gold-500/15 blur-[160px]" aria-hidden />
    </>
  )
}

function drawStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerR: number, innerR: number) {
  let rot = (Math.PI / 2) * 3
  let x = cx
  let y = cy
  const step = Math.PI / spikes
  ctx.beginPath()
  ctx.moveTo(cx, cy - outerR)
  for (let i = 0; i < spikes; i++) {
    x = cx + Math.cos(rot) * outerR
    y = cy + Math.sin(rot) * outerR
    ctx.lineTo(x, y)
    rot += step
    x = cx + Math.cos(rot) * innerR
    y = cy + Math.sin(rot) * innerR
    ctx.lineTo(x, y)
    rot += step
  }
  ctx.lineTo(cx, cy - outerR)
  ctx.closePath()
}
