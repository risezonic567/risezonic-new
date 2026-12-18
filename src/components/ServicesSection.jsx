import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import services, { shortText } from '../data/services.js'

// Har kitne ms par agli strip khule. 0 = autoplay band
const AUTOPLAY_MS = 2800
const DEFAULT_OPEN = 3

export default function ServicesSection() {
  const reduce = useReducedMotion()
  const stripsRef = useRef(null)
  const inView = useInView(stripsRef, { amount: 0.2 })
  const [active, setActive] = useState(DEFAULT_OPEN)
  const [interacted, setInteracted] = useState(false)

  useEffect(() => {
    if (!AUTOPLAY_MS || reduce || interacted || !inView) return undefined
    const id = setInterval(() => setActive((i) => (i + 1) % services.length), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [inView, interacted, reduce])

  const choose = (i) => {
    if (!interacted) setInteracted(true)
    if (active !== i) setActive(i)
  }

  const head = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
  }

  const rise = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const list = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.05,
        delayChildren: reduce ? 0 : 0.05,
      },
    },
  }

  // clipPath hata kar pure GPU-accelerated transform + opacity
  const strip = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 36, scaleY: 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scaleY: 1,
      transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section
      id="services"
      className="services-section relative overflow-hidden py-20 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          variants={head}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={rise} className="flex items-center justify-center gap-4">
            <span className="services-line" aria-hidden="true" />
            <span className="services-eyebrow text-xs font-semibold uppercase">Our services</span>
            <span className="services-line" aria-hidden="true" />
          </motion.div>
          <motion.h2
            id="services-heading"
            variants={rise}
            className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
          >
            Digital Solutions for a Growing Business
          </motion.h2>
          <motion.p variants={rise} className="services-muted mt-5 text-base leading-relaxed sm:text-lg">
            At Risezonic, we combine creativity, technology and strategy to help your business grow online. Explore our range of digital marketing services designed to deliver real results.
          </motion.p>
        </motion.div>

        <motion.ul
          ref={stripsRef}
          className="services-strips mt-12"
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {services.map((service, i) => {
            const { Icon, title, image, path, slug } = service
            const isActive = i === active
            return (
              <motion.li
                key={slug}
                variants={strip}
                style={{ willChange: 'transform, opacity', transformOrigin: 'bottom center' }}
                className={`services-strip${isActive ? ' is-active' : ''}`}
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => choose(i)}
                onFocus={() => choose(i)}
                onClick={() => choose(i)}
              >
                <img
                  className="services-strip-img"
                  src={image}
                  alt=""
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
                <div className="services-strip-shade" aria-hidden="true" />
                <span className="services-strip-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="services-strip-vtitle">{title}</span>

                <div className="services-strip-body">
                  <span className="services-strip-icon">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <h3>{title}</h3>
                  <p>{service.tagline ?? shortText(service.description, 10)}</p>
                  <Link
                    to={path}
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`Learn more about ${title}`}
                    className="services-strip-link"
                  >
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.li>
            )
          })}
        </motion.ul>

        <motion.div
          className="mt-12 flex items-center justify-center gap-5"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <span className="services-line hidden sm:block" aria-hidden="true" />
          <Link
            to="/services"
            className="services-btn group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
          >
            Explore All Services
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <span className="services-line hidden sm:block" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  )
}