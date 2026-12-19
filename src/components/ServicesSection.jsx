// import { useEffect, useRef, useState } from 'react'
// import { motion, useInView, useReducedMotion } from 'framer-motion'
// import { ArrowRight } from 'lucide-react'
// import { Link } from 'react-router-dom'
// import services, { shortText } from '../data/services.js'

// // Har kitne ms par agli strip khule. 0 = autoplay band
// const AUTOPLAY_MS = 2800
// const DEFAULT_OPEN = 0

// export default function ServicesSection() {
//   const reduce = useReducedMotion()
//   const stripsRef = useRef(null)
//   const inView = useInView(stripsRef, { amount: 0.2 })
//   const [active, setActive] = useState(DEFAULT_OPEN)
//   const [interacted, setInteracted] = useState(false)

//   useEffect(() => {
//     if (!AUTOPLAY_MS || reduce || interacted || !inView) return undefined
//     const id = setInterval(() => setActive((i) => (i + 1) % services.length), AUTOPLAY_MS)
//     return () => clearInterval(id)
//   }, [inView, interacted, reduce])

//   useEffect(() => {
//     services.forEach((s) => {
//       const im = new Image()
//       im.src = s.image
//       im.decode?.().catch(() => { })
//     })
//   }, [])

//   const choose = (i) => {
//     if (!interacted) setInteracted(true)
//     if (active !== i) setActive(i)
//   }

//   // Active strip ko zyada space, baaki ko kam. Desktop pe columns, mobile pe rows.
//   const track = services.map((_, i) => (i === active ? '5fr' : '1fr')).join(' ')

//   const head = {
//     hidden: {},
//     show: { transition: { staggerChildren: reduce ? 0 : 0.08 } },
//   }

//   const rise = {
//     hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
//     show: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
//     },
//   }

//   return (
//     <section
//       id="services"
//       className="services-section relative overflow-hidden py-20 lg:py-28"
//       aria-labelledby="services-heading"
//     >
//       <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
//         <motion.div
//           className="mx-auto max-w-3xl text-center"
//           variants={head}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true, amount: 0.25 }}
//         >
//           <motion.div variants={rise} className="flex items-center justify-center gap-4">
//             <span className="services-line" aria-hidden="true" />
//             <span className="services-eyebrow text-xs font-semibold uppercase">Our services</span>
//             <span className="services-line" aria-hidden="true" />
//           </motion.div>
//           <motion.h2
//             id="services-heading"
//             variants={rise}
//             className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
//           >
//             Digital Solutions for a Growing Business
//           </motion.h2>
//           <motion.p variants={rise} className="services-muted mt-5 text-base leading-relaxed sm:text-lg">
//             At Risezonic, we combine creativity, technology and strategy to help your business grow online. Explore our range of digital marketing services designed to deliver real results.
//           </motion.p>
//         </motion.div>

//         {/* Poori list ek saath fade-up (per-strip stagger hata diya) */}
//         <motion.ul
//           ref={stripsRef}
//           initial={reduce ? false : { opacity: 0, y: 28 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.15 }}
//           transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
//           style={{ '--track': track }}
//           className="mt-12 grid h-[580px] list-none gap-3 p-0 transition-[grid-template-columns,grid-template-rows] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [grid-template-rows:var(--track)] motion-reduce:transition-none lg:h-[480px] lg:[grid-template-columns:var(--track)] lg:[grid-template-rows:none]"
//         >
//           {services.map((service, i) => {
//             const { Icon, title, image, path, slug } = service
//             const isActive = i === active
//             return (
//               <li
//                 key={slug}
//                 tabIndex={0}
//                 aria-expanded={isActive}
//                 onMouseEnter={() => choose(i)}
//                 onFocus={() => choose(i)}
//                 onClick={() => choose(i)}
//                 className="relative min-h-0 min-w-0 cursor-pointer overflow-hidden rounded-3xl outline-none [contain:layout_paint] focus-visible:ring-2 focus-visible:ring-white/70"
//               >
//                 <img
//                   src={image}
//                   alt=""
//                   loading="lazy"
//                   decoding="async"
//                   draggable={false}
//                   onError={(e) => {
//                     e.currentTarget.style.display = 'none'
//                   }}
//                   className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${isActive ? 'scale-100' : 'scale-110'
//                     }`}
//                 />
//                 {/* <div className="services-strip-shade pointer-events-none absolute inset-0" aria-hidden="true" /> */}
//                 <img
//                   src={image}
//                   alt=""
//                   loading="eager"
//                   decoding="async"
//                   draggable={false}
//                   onError={(e) => {
//                     e.currentTarget.style.display = 'none'
//                   }}
//                   className="absolute left-1/2 top-1/2 h-[420px] w-full max-w-none -translate-x-1/2 -translate-y-1/2 transform-gpu object-cover lg:h-[480px] lg:w-[800px]"
//                 />
//                   <div
//     className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent"
//     aria-hidden="true"
//   />
//                 <span className="services-strip-num absolute left-4 top-4 z-10 text-sm font-semibold">
//                   {String(i + 1).padStart(2, '0')}
//                 </span>

//                 {/* Inactive strip ka title: desktop pe vertical, mobile pe horizontal */}
//                 <span
//                   className={`services-strip-vtitle absolute left-14 top-1/2 z-10 -translate-y-1/2 whitespace-nowrap text-base font-semibold text-white transition-opacity duration-300 lg:bottom-6 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:[writing-mode:vertical-rl] ${isActive ? 'opacity-0' : 'opacity-100 delay-200'
//                     }`}
//                 >
//                   {title}
//                 </span>

//                 {/* Fixed width => strip resize hote waqt text reflow nahi hota */}
//                 <div
//                   className={`absolute bottom-0 left-0 z-10 flex w-full flex-col items-start gap-3 p-5 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none lg:w-[340px] lg:p-7 ${isActive
//                       ? 'translate-y-0 opacity-100 delay-200'
//                       : 'pointer-events-none translate-y-4 opacity-0'
//                     }`}
//                 >
//                   <span className="services-strip-icon grid size-11 place-items-center rounded-full">
//                     <Icon size={20} strokeWidth={2} />
//                   </span>
//                   <h3 className="text-xl font-bold leading-snug text-white lg:text-2xl">{title}</h3>
//                   <p className="line-clamp-3 text-sm leading-relaxed text-white/85">
//                     {service.tagline ?? shortText(service.description, 10)}
//                   </p>
//                   <Link
//                     to={path}
//                     tabIndex={isActive ? 0 : -1}
//                     aria-label={`Learn more about ${title}`}
//                     className="services-strip-link inline-flex items-center gap-1.5 text-sm font-semibold"
//                   >
//                     Learn More <ArrowRight size={14} />
//                   </Link>
//                 </div>
//               </li>
//             )
//           })}
//         </motion.ul>

//         <motion.div
//           className="mt-12 flex items-center justify-center gap-5"
//           initial={reduce ? false : { opacity: 0, y: 16 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, amount: 0.6 }}
//           transition={{ duration: 0.45, ease: 'easeOut' }}
//         >
//           <span className="services-line hidden sm:block" aria-hidden="true" />
//           <Link
//             to="/services"
//             className="services-btn group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
//           >
//             Explore All Services
//             <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
//           </Link>
//           <span className="services-line hidden sm:block" aria-hidden="true" />
//         </motion.div>
//       </div>
//     </section>
//   )
// }


import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import services, { shortText } from '../data/services.js'

// Har kitne ms par agli service khule. 0 = autoplay band
const AUTOPLAY_MS = 3500

function Progress({ ms }) {
  const [go, setGo] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setGo(true)))
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    <span
      aria-hidden="true"
      style={{ transitionDuration: `${ms}ms` }}
      className={`absolute inset-x-5 bottom-1.5 h-0.5 origin-left rounded-full bg-[#b9c9a6] transition-transform ease-linear ${
        go ? 'scale-x-100' : 'scale-x-0'
      }`}
    />
  )
}

export default function ServicesSection() {
  const rootRef = useRef(null)
  const [reduce] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [inView, setInView] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [active, setActive] = useState(0)
  const [interacted, setInteracted] = useState(false)
  const [seen, setSeen] = useState(() => new Set([0, 1]))

  // Ek hi observer: reveal + autoplay pause/resume
  useEffect(() => {
    const el = rootRef.current
    if (!el) return undefined
    if (reduce || !('IntersectionObserver' in window)) {
      setRevealed(true)
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting) setRevealed(true)
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  // Sirf active aur agli image render hoti hai (baaki network/decode nahi)
  useEffect(() => {
    setSeen((prev) => {
      const next = new Set(prev)
      next.add(active)
      next.add((active + 1) % services.length)
      return next.size === prev.size ? prev : next
    })
  }, [active])

  const playing = AUTOPLAY_MS > 0 && !reduce && !interacted && inView

  useEffect(() => {
    if (!playing) return undefined
    const id = setTimeout(() => setActive((i) => (i + 1) % services.length), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [playing, active])

  const choose = (i) => {
    setInteracted(true)
    setActive(i)
  }

  return (
    <section
      ref={rootRef}
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#e6eddb] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Header */}
        <div
          className={`mx-auto max-w-3xl text-center transition duration-700 ease-out motion-reduce:transition-none ${
            revealed ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-14 bg-[#1f3a28]/20" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#4f7a52]">Our services</span>
            <span className="h-px w-14 bg-[#1f3a28]/20" aria-hidden="true" />
          </div>
          <h2 id="services-heading" className="mt-4 text-3xl font-bold leading-tight text-[#1f3a28] sm:text-4xl lg:text-5xl">
            Digital Solutions for a Growing Business
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#3d5545] sm:text-lg">
            At Risezonic, we combine creativity, technology and strategy to help your business grow online. Explore our
            range of digital marketing services designed to deliver real results.
          </p>
        </div>

        {/* Preview + list */}
        <div
          className={`mt-12 grid gap-6 transition duration-700 ease-out motion-reduce:transition-none lg:grid-cols-[1.15fr_1fr] lg:gap-8 ${
            revealed ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
          style={{ transitionDelay: '150ms' }}
        >
          {/* Preview card */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-[#3f5239] shadow-[0_8px_24px_rgba(31,58,40,0.15)] lg:aspect-auto lg:min-h-[480px]">
            {services.map((service, i) => {
              const { Icon, title, image, path, slug } = service
              const isActive = i === active
              return (
                <div
                  key={slug}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
                    isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                >
                  {(isActive || seen.has(i)) && (
                    <img
                      src={image}
                      alt=""
                      width="900"
                      height="600"
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none'
                      }}
                      className={`h-full w-full object-cover transition-transform duration-[1400ms] ease-out motion-reduce:transition-none ${
                        isActive ? 'scale-100' : 'scale-105'
                      }`}
                    />
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f2b21]/90 via-[#1f2b21]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className={`absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-6 text-white transition duration-500 ease-out motion-reduce:transition-none sm:p-8 ${
                      isActive ? 'translate-y-0 opacity-100 delay-200' : 'translate-y-3 opacity-0'
                    }`}
                  >
                    <span className="grid size-11 place-items-center rounded-full bg-[#b9c9a6] text-[#1f3a28]">
                      <Icon size={20} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <h3 className="text-2xl font-bold leading-snug">{title}</h3>
                    <p className="line-clamp-2 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                      {service.tagline ?? shortText(service.description, 12)}
                    </p>
                    <Link
                      to={path}
                      tabIndex={isActive ? 0 : -1}
                      aria-label={`Learn more about ${title}`}
                      className="inline-flex items-center gap-1.5 border-b border-[#b9c9a6] pb-0.5 text-sm font-semibold text-[#b9c9a6] transition-colors hover:text-white"
                    >
                      Learn More <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Service list */}
          <ul className="flex list-none flex-col justify-between gap-1 p-0" aria-label="Services">
            {services.map((service, i) => {
              const isActive = i === active
              return (
                <li key={service.slug}>
                  <button
                    type="button"
                    aria-current={isActive}
                    onMouseEnter={() => choose(i)}
                    onFocus={() => choose(i)}
                    onClick={() => choose(i)}
                    className={`relative flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#4f7a52] ${
                      isActive ? 'bg-[#3f5239] text-white' : 'text-[#1f3a28] hover:bg-white/60'
                    }`}
                  >
                    <span className="w-6 text-sm tabular-nums opacity-60">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex-1 text-base font-semibold sm:text-lg">{service.title}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={`size-5 transition duration-300 ${
                        isActive ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                      }`}
                    />
                    {isActive && playing && <Progress key={active} ms={AUTOPLAY_MS} />}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* CTA */}
        <div
          className={`mt-12 flex items-center justify-center gap-5 transition duration-700 ease-out motion-reduce:transition-none ${
            revealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          <span className="hidden h-px w-14 bg-[#1f3a28]/20 sm:block" aria-hidden="true" />
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-[#3f5239] px-7 py-3.5 text-sm font-semibold text-[#f3f6ec] transition hover:-translate-y-0.5 hover:bg-[#2c3827]"
          >
            Explore All Services
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <span className="hidden h-px w-14 bg-[#1f3a28]/20 sm:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}