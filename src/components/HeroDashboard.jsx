import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { dashboard } from '../data/heroDashboard.js'

const dotColors = ['#4b6bff', '#4b6bff', '#4b9bff', '#2dd4a8', '#2dd4a8', '#2dd4a8']

function smoothPath(pts) {
  return pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`
    const [px, py] = pts[i - 1]
    const mx = (px + x) / 2
    return `${d} C${mx} ${py} ${mx} ${y} ${x} ${y}`
  }, '')
}

function CountUp({ to, decimals = 0, delay = 0.6, duration = 1.4, reduce }) {
  const [value, setValue] = useState(reduce ? to : 0)

  useEffect(() => {
    if (reduce) {
      setValue(to)
      return undefined
    }
    let raf = 0
    let start = null
    const timer = setTimeout(() => {
      const tick = (now) => {
        if (start === null) start = now
        const p = Math.min((now - start) / (duration * 1000), 1)
        setValue(to * (1 - Math.pow(1 - p, 3)))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delay * 1000)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [to, delay, duration, reduce])

  return <span className="tabular-nums">{value.toFixed(decimals)}</span>
}

function PerfChart({ reduce }) {
  const pts = dashboard.points
  const line = smoothPath(pts)
  const first = pts[0]
  const last = pts[pts.length - 1]
  const area = `${line} L${last[0]} 160 L${first[0]} 160 Z`

  return (
    <svg className="hero-dash-chart" viewBox="0 0 400 160" role="img" aria-label="Campaign performance trending upward">
      <defs>
        <linearGradient id="dash-line" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#b9c9a6" />
          <stop offset="0.5" stopColor="#7f9b6b" />
          <stop offset="1" stopColor="#4f7a52" />
        </linearGradient>
        <linearGradient id="dash-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7f9b6b" stopOpacity="0.28" />
          <stop offset="1" stopColor="#7f9b6b" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[40, 80, 120].map((y) => (
        <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="rgba(255,255,255,0.07)" />
      ))}

      <motion.path
        d={area}
        fill="url(#dash-area)"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="url(#dash-line)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, delay: 0.5, ease: 'easeInOut' }}
      />
      {pts.map(([x, y], i) => (
        <motion.circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="5"
          fill={dotColors[i % dotColors.length]}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          initial={reduce ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.5 + 1.4 * (x / 400) }}
        />
      ))}
    </svg>
  )
}

export default function HeroDashboard() {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className="hero-dash w-full max-w-[580px] lg:justify-self-end"
      initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="hero-dash-card">
        <div className="flex items-start justify-between gap-3">
          <p className="hero-dash-title">{dashboard.title}</p>
          <span className="hero-dash-badge">
            +<CountUp to={dashboard.roi} reduce={reduce} />% ROI
          </span>
        </div>

        <PerfChart reduce={reduce} />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="hero-dash-label">Conversion Rate</p>
            <p className="hero-dash-stat">
              +<CountUp to={dashboard.conversion} decimals={1} delay={0.8} reduce={reduce} />%
            </p>
          </div>
          <div>
            <p className="hero-dash-label">ROAS</p>
            <p className="hero-dash-stat">
              <CountUp to={dashboard.roas} decimals={1} delay={0.9} reduce={reduce} />x <small>Avg</small>
            </p>
          </div>
        </div>

        <ul className="hero-dash-chips">
          {dashboard.platforms.map((platform, i) => (
            <motion.li
              key={platform.name}
              className="hero-dash-chip"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 1.3 + i * 0.1 }}
            >
              <i style={{ background: platform.color }} aria-hidden="true" />
              {platform.name}
            </motion.li>
          ))}
        </ul>

        <div className="hero-dash-live">
          <span className="hero-dash-live-dot" aria-hidden="true" /> LIVE
        </div>
      </div>
    </motion.div>
  )
}