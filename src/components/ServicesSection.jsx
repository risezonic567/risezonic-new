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
      className={`absolute inset-x-5 bottom-1.5 h-0.5 origin-left rounded-full bg-[#b9c9a6] transition-transform ease-linear ${go ? 'scale-x-100' : 'scale-x-0'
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
          className={`mx-auto max-w-3xl text-center transition duration-700 ease-out motion-reduce:transition-none ${revealed ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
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
          className={`mt-12 grid gap-6 transition duration-700 ease-out motion-reduce:transition-none lg:grid-cols-[1.15fr_1fr] lg:gap-8 ${revealed ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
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
                  className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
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
                      className={`h-full w-full object-cover transition-transform duration-[1400ms] ease-out motion-reduce:transition-none ${isActive ? 'scale-100' : 'scale-105'
                        }`}
                    />
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f2b21]/90 via-[#1f2b21]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className={`absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-6 text-white transition duration-500 ease-out motion-reduce:transition-none sm:p-8 ${isActive ? 'translate-y-0 opacity-100 delay-200' : 'translate-y-3 opacity-0'
                      }`}
                  >
                    <span className="grid size-11 place-items-center rounded-full bg-[#b9c9a6] text-[#1f3a28]">
                      <Icon size={20} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <h3 className="text-2xl font-bold leading-snug">{title}</h3>
                    <p className="line-clamp-2 max-w-md text-sm leading-relaxed !text-white/85 sm:text-base">
                      {service.tagline ?? shortText(service.description, 12)}
                    </p>
                    <Link
                      to={path}
                      tabIndex={isActive ? 0 : -1}
                      aria-label={`Learn more about  ${title}`}
                      className="inline-flex items-center gap-1.5 border-b border-[#b9c9a6] pb-0.5 text-sm font-semibold transition-colors "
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
                    className={`relative flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#4f7a52] ${isActive ? 'bg-[#3f5239] text-white' : 'text-[#1f3a28] hover:bg-white/60'
                      }`}
                  >
                    <span className="w-6 text-sm tabular-nums opacity-60">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex-1 text-base font-semibold sm:text-lg">{service.title}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className={`size-5 transition duration-300 ${isActive ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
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
          className={`mt-12 flex items-center justify-center gap-5 transition duration-700 ease-out motion-reduce:transition-none ${revealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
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