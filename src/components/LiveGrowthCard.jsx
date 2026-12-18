import { useEffect } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'

export default function LiveGrowthCard({ value = 240 }) {
  const reduceMotion = useReducedMotion()
  const count = useMotionValue(reduceMotion ? value : 0)
  const countLabel = useTransform(count, (current) => `+${Math.round(current)}%`)

  useEffect(() => {
    if (reduceMotion) {
      count.set(value)
      return undefined
    }
    const controls = animate(count, value, { duration: 1.3, ease: 'easeOut' })
    return () => controls.stop()
  }, [count, reduceMotion, value])

  return (
    <aside className={`live-card-float absolute -left-8 bottom-7 z-10 w-56 rounded-2xl border border-soft bg-deep p-4 shadow-2xl max-sm:left-2 max-sm:bottom-2 max-sm:w-48 max-sm:p-3${reduceMotion ? ' motion-still' : ''}`} aria-label={`Live growth, up ${value} percent traffic`}>
      <div className="flex items-center gap-2 text-xs font-medium text-main">
        <span className="growth-pulse-dot size-2 rounded-full bg-sage-soft" />
        <span>Live growth</span>
      </div>
      <svg className="my-2 h-10 w-full overflow-visible" viewBox="0 0 180 42" fill="none" aria-hidden="true">
        <path className="stroke-border-soft" d="M1 33.5H179" />
        <path className="growth-sparkline-path" pathLength="1" d="M2 31C18 29 20 34 34 25C47 17 53 28 66 19C79 10 88 21 101 14C115 6 124 17 137 11C151 4 161 10 178 2" stroke="var(--color-sage-soft)" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div className="flex items-baseline gap-2">
        <motion.strong className="font-heading text-3xl leading-none tracking-tight text-main">{countLabel}</motion.strong>
        <span className="text-xs text-muted">traffic</span>
      </div>
    </aside>
  )
}
