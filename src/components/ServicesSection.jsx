import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import services, { shortText } from '../data/services.js'

// Har kitne ms par agli strip khule. 0 = autoplay band
const AUTOPLAY_MS = 2800
const DEFAULT_OPEN = 0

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

  useEffect(() => {
    services.forEach((s) => {
      const im = new Image()
      im.src = s.image
      im.decode?.().catch(() => { })
    })
  }, [])

  const choose = (i) => {
    if (!interacted) setInteracted(true)
    if (active !== i) setActive(i)
  }

  // Active strip ko zyada space, baaki ko kam. Desktop pe columns, mobile pe rows.
  const track = services.map((_, i) => (i === active ? '5fr' : '1fr')).join(' ')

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

        {/* Poori list ek saath fade-up (per-strip stagger hata diya) */}
        <motion.ul
          ref={stripsRef}
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ '--track': track }}
          className="mt-12 grid h-[580px] list-none gap-3 p-0 transition-[grid-template-columns,grid-template-rows] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [grid-template-rows:var(--track)] motion-reduce:transition-none lg:h-[480px] lg:[grid-template-columns:var(--track)] lg:[grid-template-rows:none]"
        >
          {services.map((service, i) => {
            const { Icon, title, image, path, slug } = service
            const isActive = i === active
            return (
              <li
                key={slug}
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => choose(i)}
                onFocus={() => choose(i)}
                onClick={() => choose(i)}
                className="relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-3xl outline-none [contain:layout_paint] focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${isActive ? 'scale-100' : 'scale-110'
                    }`}
                />
                {/* <div className="services-strip-shade pointer-events-none absolute inset-0" aria-hidden="true" /> */}
                <img
                  src={image}
                  alt=""
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                  className="absolute left-1/2 top-1/2 h-[420px] w-full max-w-none -translate-x-1/2 -translate-y-1/2 transform-gpu object-cover lg:h-[480px] lg:w-[800px]"
                />
                  <div
    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent"
    aria-hidden="true"
  />
                <span className="services-strip-num absolute left-4 top-4 z-10 text-sm font-semibold">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Inactive strip ka title: desktop pe vertical, mobile pe horizontal */}
                <span
                  className={`services-strip-vtitle absolute left-14 top-1/2 z-10 -translate-y-1/2 whitespace-nowrap text-base font-semibold text-white transition-opacity duration-300 lg:bottom-6 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:[writing-mode:vertical-rl] ${isActive ? 'opacity-0' : 'opacity-100 delay-200'
                    }`}
                >
                  {title}
                </span>

                {/* Fixed width => strip resize hote waqt text reflow nahi hota */}
                <div
                  className={`absolute bottom-0 left-0 z-10 flex w-full flex-col items-start gap-3 p-5 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none lg:w-[340px] lg:p-7 ${isActive
                      ? 'translate-y-0 opacity-100 delay-200'
                      : 'pointer-events-none translate-y-4 opacity-0'
                    }`}
                >
                  <span className="services-strip-icon grid size-11 place-items-center rounded-full">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <h3 className="text-xl font-bold leading-snug text-white lg:text-2xl">{title}</h3>
                  <p className="line-clamp-3 text-sm leading-relaxed text-white/85">
                    {service.tagline ?? shortText(service.description, 10)}
                  </p>
                  <Link
                    to={path}
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`Learn more about ${title}`}
                    className="services-strip-link inline-flex items-center gap-1.5 text-sm font-semibold"
                  >
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </li>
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