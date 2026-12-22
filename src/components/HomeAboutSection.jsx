import { useRef } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import { aboutContent, floatingCards } from '../data/aboutData.js'
import '../styles/about.css'

function FloatingCard({ card, index, mx, my, reduce }) {
  const x = useTransform(mx, (v) => v * card.depth)
  const y = useTransform(my, (v) => v * card.depth)
  const Icon = card.icon

  return (
    <motion.div className={`absolute z-20 ${card.position}`} style={reduce ? undefined : { x, y }}>
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.8, y: 24 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.3 + index * 0.12, ease: 'easeOut' }}
      >
        <motion.div
          className="about-card flex items-center gap-3 px-3 py-2.5 sm:px-4 sm:py-3"
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 4 + index * 0.7, delay: index * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.06 }}
        >
          <Icon className="about-accent size-6 shrink-0 sm:size-7" strokeWidth={2} />
          <span className="about-ink text-xs font-semibold leading-tight sm:text-sm">{card.label}</span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function HomeAboutSection() {
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 80, damping: 18 })
  const my = useSpring(rawY, { stiffness: 80, damping: 18 })

  const ringRotate = useMotionValue(0)
  const ringHover = useRef(false)
  const ringDrag = useRef(null)

  useAnimationFrame((_, delta) => {
    if (reduce || ringHover.current || ringDrag.current) return
    ringRotate.set(ringRotate.get() + delta * 0.009) // 0.009 deg/ms = 360deg in 40s
  })

  const angleOf = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI
  }

  const ringDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    ringDrag.current = { start: angleOf(e), base: ringRotate.get() }
  }
  const ringMove = (e) => {
    if (!ringDrag.current) return
    ringRotate.set(ringDrag.current.base + (angleOf(e) - ringDrag.current.start))
  }
  const ringUp = (e) => {
    ringDrag.current = null
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const decoY1 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const decoY2 = useTransform(scrollYProgress, [0, 1], [-40, 40])

  const topScale = useTransform(scrollYProgress, [0, 0.3, 1], [0.35, 1, 1.08])
  const topY = useTransform(scrollYProgress, [0, 0.3, 1], [-40, 0, 40])
  const topOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 0.7])

  // Neeche wala circle: neeche se upar uthta hai
  const bottomScale = useTransform(scrollYProgress, [0, 0.35, 1], [0.5, 1, 1.05])
  const bottomY = useTransform(scrollYProgress, [0, 0.35, 1], [200, 0, -50])
  const bottomOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 0.9])

  const handleMove = (e) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width - 0.5)
    rawY.set((e.clientY - r.top) / r.height - 0.5)
  }
  const handleLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const container = { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.12 } } }
  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about-section relative z-10 -mt-10 overflow-hidden rounded-t-[2.5rem] py-20 lg:py-28"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-labelledby="about-heading"
    >
      <motion.div
        className="about-deco about-deco-top"
        style={reduce ? undefined : { scale: topScale, y: topY, opacity: topOpacity, originX: 1, originY: 0 }}
        aria-hidden="true"
      />
      <motion.div
        className="about-deco about-deco-bottom max-lg:!hidden"
        style={reduce ? undefined : { scale: bottomScale, y: bottomY, opacity: bottomOpacity, originX: 1, originY: 1 }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1300px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Left: visual */}
        <div className="relative mx-auto aspect-square w-full max-w-[560px]">
          <motion.div
            className="about-blob absolute inset-x-[10%] bottom-0 top-[12%]"
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 60, damping: 16 }}
          />

          <motion.div
            className="about-ring absolute inset-[3%] cursor-grab touch-none select-none rounded-full active:cursor-grabbing"
            style={{ rotate: ringRotate }}
            onPointerEnter={() => { ringHover.current = true }}
            onPointerLeave={() => { ringHover.current = false }}
            onPointerDown={ringDown}
            onPointerMove={ringMove}
            onPointerUp={ringUp}
            onPointerCancel={ringUp}
            aria-hidden="true"
          >
            <span className="about-orbit-dot absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          </motion.div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex h-[96%] justify-center">
            <motion.img
              src="https://i.postimg.cc/657y6Ch0/Image-4-2.png"
              alt="Risezonic digital marketing consultant holding a tablet"
              className="h-full w-auto object-contain"
              loading="lazy"
              decoding="async"
              initial={reduce ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            />
          </div>
          {/* 
          {floatingCards.map((card, i) => (
            <FloatingCard key={card.label} card={card} index={i} mx={mx} my={my} reduce={reduce} />
          ))} */}
        </div>

        {/* Right: content */}
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          <motion.p variants={item} className="about-ink text-base sm:text-lg">
            {aboutContent.eyebrow}
          </motion.p>
          <motion.span
            variants={{ hidden: { scaleX: reduce ? 1 : 0 }, show: { scaleX: 1, transition: { duration: 0.7 } } }}
            className="about-rule mt-3 block h-0.5 w-20 origin-left"
          />

          <motion.h2
            id="about-heading"
            variants={item}
            className="about-heading mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]"
          >
            {aboutContent.title}
          </motion.h2>

          <motion.p variants={item} className="about-muted mt-6 text-base leading-relaxed sm:text-lg">
            {aboutContent.body}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex items-center gap-5">
            <motion.span
              className="about-trophy grid size-16 shrink-0 place-items-center rounded-full"
              whileInView={reduce ? undefined : { rotate: [0, -10, 10, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.5 }}
            >
              <Trophy className="size-8" strokeWidth={1.8} />
            </motion.span>
            <span className="about-divider h-14 w-px" aria-hidden="true" />
            <div>
              <p className="about-heading text-sm font-bold uppercase tracking-wide sm:text-base">{aboutContent.award.title}</p>
              <p className="about-accent text-sm font-semibold uppercase tracking-wide sm:text-base">{aboutContent.award.subtitle}</p>
              <p className="about-muted mt-1 text-sm">{aboutContent.award.text}</p>
            </div>
          </motion.div>

          <motion.div variants={item} className="mt-8">
            <Link to={aboutContent.cta.path} className="about-btn group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold">
              {aboutContent.cta.label}
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}