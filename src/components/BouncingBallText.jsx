import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const RADIUS = 62
const GRAVITY = 1800 // px/s²
const BOUNCE = 0.72 // 1 = kabhi nahi rukegi
const COLORS = { light: '#d9f2c4', mid: '#7fb08a', dark: '#2f5a3f' } // ball ke colors
const RING_TEXT = 'DIGITAL MARKETING AGENCY • '

// Asli logo chahiye to /public/logo-r.png rakho, warna R text dikhega
const logo = new Image()
logo.src = '/logo-r.png'

export default function BouncingBallText() {
  const reduce = useReducedMotion()
  const canvasRef = useRef(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (reduce || !visible) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')

    let W = 0
    let H = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    // Ball state: upar se girna shuru hogi
    const ball = { x: W * 0.62, y: -RADIUS * 3, vx: 180, vy: 0, squash: 0, rot: 0, grabbed: false }
    const mouse = { x: -999, y: -999, vx: 0, vy: 0, inside: false, t: 0 }

    const onMove = (e) => {
      const now = performance.now()
      const dt = Math.max((now - mouse.t) / 1000, 0.001)
      if (mouse.inside) {
        // smooth velocity (jitter kam karne ke liye)
        mouse.vx = mouse.vx * 0.6 + ((e.clientX - mouse.x) / dt) * 0.4
        mouse.vy = mouse.vy * 0.6 + ((e.clientY - mouse.y) / dt) * 0.4
      }
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.t = now
      mouse.inside = true
    }
    const onLeave = () => {
      mouse.inside = false
      mouse.vx = 0
      mouse.vy = 0
    }
    const onDown = (e) => {
      const d = Math.hypot(e.clientX - ball.x, e.clientY - ball.y)
      if (e.pointerType === 'touch') {
        // Touch pe scroll block na ho, isliye sirf tap se kick
        if (d < RADIUS + 30) {
          ball.vy = -1100
          ball.vx = (Math.random() - 0.5) * 700
        }
        return
      }
      if (d < RADIUS + 6) ball.grabbed = true
    }
    const onUp = () => {
      ball.grabbed = false
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('pointercancel', onUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    window.addEventListener('resize', resize)

    let raf = 0
    let last = performance.now()
    const start = last + 500 // page khulne ke 0.5s baad girna shuru

    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      if (now < start) {
        last = now
        return
      }
      const dt = Math.min((now - last) / 1000, 0.033)
      last = now

      if (ball.grabbed) {
        // Cursor ke saath chipki hui, velocity track hoti hai (throw ke liye)
        ball.vx = (mouse.x - ball.x) / Math.max(dt, 0.001)
        ball.vy = (mouse.y - ball.y) / Math.max(dt, 0.001)
        ball.vx = Math.max(-2500, Math.min(2500, ball.vx))
        ball.vy = Math.max(-2500, Math.min(2500, ball.vy))
        ball.x = mouse.x
        ball.y = mouse.y
      } else {
        ball.vy += GRAVITY * dt
        ball.x += ball.vx * dt
        ball.y += ball.vy * dt

        // Cursor se dhakka
        if (mouse.inside) {
          const dx = ball.x - mouse.x
          const dy = ball.y - mouse.y
          const dist = Math.hypot(dx, dy) || 1
          const reach = RADIUS + 12
          if (dist < reach) {
            const nx = dx / dist
            const ny = dy / dist
            ball.x = mouse.x + nx * reach
            ball.y = mouse.y + ny * reach
            ball.vx += nx * 320 + mouse.vx * 0.45
            ball.vy += ny * 320 + mouse.vy * 0.45
          }
        }

        // Floor
        if (ball.y > H - RADIUS) {
          ball.y = H - RADIUS
          if (Math.abs(ball.vy) > 200) ball.squash = Math.min(0.28, Math.abs(ball.vy) / 4200)
          ball.vy = -ball.vy * BOUNCE
          ball.vx *= 0.985
          if (Math.abs(ball.vy) < 60) ball.vy = 0
        }
        // Ceiling (jab ball poori site se bahar upar se aa rahi ho tab ignore)
        if (ball.y < RADIUS && ball.vy < 0 && ball.y > -RADIUS * 2) {
          ball.y = RADIUS
          ball.vy = -ball.vy * BOUNCE
        }
        // Walls
        if (ball.x < RADIUS) {
          ball.x = RADIUS
          ball.vx = -ball.vx * BOUNCE
        } else if (ball.x > W - RADIUS) {
          ball.x = W - RADIUS
          ball.vx = -ball.vx * BOUNCE
        }
      }

      // Ball ludhakti hai: x-speed ke hisaab se text ghumta hai
      ball.rot += (ball.vx * dt) / RADIUS

      ball.squash *= 0.86

      // ---- Draw ----
      ctx.clearRect(0, 0, W, H)

      // Floor shadow (ball jitni upar, shadow utni chhoti)
      const height = Math.max(0, H - RADIUS - ball.y)
      const k = Math.max(0.35, 1 - height / 600)
      ctx.save()
      ctx.globalAlpha = 0.28 * k
      ctx.fillStyle = '#000'
      ctx.beginPath()
      ctx.ellipse(ball.x, H - 6, RADIUS * 0.95 * k, 6 * k, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // Ball (impact par squash)
      ctx.save()
      ctx.translate(ball.x, ball.y + RADIUS * ball.squash)
      ctx.scale(1 + ball.squash, 1 - ball.squash)
      const g = ctx.createRadialGradient(-RADIUS * 0.35, -RADIUS * 0.4, RADIUS * 0.1, 0, 0, RADIUS)
      g.addColorStop(0, COLORS.light)
      g.addColorStop(0.45, COLORS.mid)
      g.addColorStop(1, COLORS.dark)
      ctx.fillStyle = g
      ctx.shadowColor = 'rgba(0,0,0,0.35)'
      ctx.shadowBlur = 14
      ctx.beginPath()
      ctx.arc(0, 0, RADIUS, 0, Math.PI * 2)
      ctx.fill()

      // Shadow band karo, warna text pe bhi aayegi
      ctx.shadowColor = 'transparent'
      ctx.shadowBlur = 0

      // Ring text: ball ke saath ghumta hai
      const chars = RING_TEXT.split('')
      const step = (Math.PI * 2) / chars.length
      const ringR = RADIUS * 0.76
      ctx.save()
      ctx.rotate(ball.rot)
      ctx.font = '700 9px Inter, system-ui, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = 'rgba(255,255,255,0.92)'
      chars.forEach((ch, idx) => {
        ctx.save()
        ctx.rotate(idx * step)
        ctx.translate(0, -ringR)
        ctx.fillText(ch, 0, 0)
        ctx.restore()
      })
      ctx.restore()

      // Beech me R logo (seedha rehta hai)
      if (logo.complete && logo.naturalWidth) {
        ctx.drawImage(logo, -26, -26, 52, 52)
      } else {
        ctx.font = '800 46px Inter, system-ui, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = '#ffffff'
        ctx.shadowColor = 'rgba(0,0,0,0.35)'
        ctx.shadowBlur = 6
        ctx.fillText('R', 0, 3)
      }
      ctx.restore()
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('resize', resize)
    }
  }, [reduce, visible])

  if (reduce) return null

  return (
    <>
      {visible && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] size-full"
        />
      )}
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-pressed={visible}
        className="fixed bottom-4 left-4 z-[61] rounded-full bg-black/50 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {visible ? 'Hide ball' : 'Show ball'}
      </button>
    </>
  )
}