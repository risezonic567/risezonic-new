import { useEffect, useRef, useState } from 'react'
import { Quote } from 'lucide-react'

// Photos /public/testimonials/ me rakho. Photo na mile to initials dikhenge
const testimonials = [
  {
    name: 'Amit Sharma',
    role: 'CEO, TechVision',
    text: 'Working with this team has been an absolute pleasure. Their creativity, professionalism, and dedication helped us achieve outstanding results.',
  },
  {
    name: 'Priya Mehta',
    role: 'Founder, GrowthHub',
    text: 'Their approach is truly client-focused. They understood our goals and delivered a solution that exceeded our expectations. Highly recommended!',
  },
  {
    name: 'Rohan Kapoor',
    role: 'Director, InnovateX',
    text: 'A reliable and innovative partner. Their expertise and support have been instrumental in our business growth journey.',
  },
]

const initials = (name) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')

export default function TestimonialsSection() {
  const rootRef = useRef(null)
  const [active, setActive] = useState(1)
  const [failed, setFailed] = useState({})

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const targets = root.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.setAttribute('data-visible', ''))
      return undefined
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute('data-visible', '')
          io.unobserve(entry.target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Sirf opacity + transform animate hota hai, smooth rehta hai
  const reveal =
    'motion-safe:opacity-0 motion-safe:translate-y-6 motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-out data-[visible]:opacity-100 data-[visible]:translate-y-0'

  return (
    <section
      ref={rootRef}
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden bg-[#e6eddb] py-20 text-white lg:py-28"
    >
      {/* Halke decorative blobs */}
      <div
        className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-[#3f5a45]/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -right-20 size-80 rounded-full bg-[#3f5a45]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
        <header data-reveal className={`mx-auto max-w-3xl text-center ${reveal}`}>
          <div className="flex items-center justify-center gap-4">
            <span className="block h-px w-12 bg-white/25 sm:w-[60px]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#3d5545]">
              Testimonials
            </span>
            <span className="block h-px w-12 bg-white/25 sm:w-[60px]" aria-hidden="true" />
          </div>
          <h2
            id="testimonials-heading"
            className="mt-4 text-3xl text-base text-[#3d5545] font-bold leading-tight sm:text-4xl lg:text-5xl"
          >
            What Our Customers Say
          </h2>
          <p className="mt-4 text-base text-[#3d5545] sm:text-lg">
            Real stories. Real results. Hear from our valued clients.
          </p>
          <span className="mx-auto mt-5 block h-0.5 w-16 bg-sage-soft" aria-hidden="true" />
        </header>

        <ul className="mt-24 grid list-none grid-cols-1 gap-x-6 gap-y-20 p-0 md:grid-cols-3">
          {testimonials.map((t, i) => {
            const isActive = i === active
            return (
              <li
                key={t.name}
                data-reveal
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                tabIndex={0}
                className={`relative outline-none ${reveal}`}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                {/* Avatar: card se bahar nikla hua */}
                <div className="absolute -top-14 right-6 z-10 size-[104px] overflow-hidden rounded-full border-4 border-[#e8eddc] bg-[#2a3d2f] shadow-xl shadow-black/30">
                  {failed[i] ? (
                    <span className="grid size-full place-items-center text-2xl font-bold text-sage-soft">
                      {initials(t.name)}
                    </span>
                  ) : (
                    <img
                      src={t.image}
                      alt={t.name}
                      width="104"
                      height="104"
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="size-full object-cover"
                      onError={() => setFailed((f) => ({ ...f, [i]: true }))}
                    />
                  )}
                </div>

                <div
                  className={`flex h-full flex-col rounded-[2rem] border px-7 pb-8 pt-7 text-center transition-[transform,background-color,border-color] duration-300 ease-out md:min-h-[330px] ${
                    isActive
                      ? 'border-white/20 bg-[#2a3d2f] md:-translate-y-2'
                      : 'border-white/10 bg-[#223127]'
                  }`}
                >
                  <span className="grid size-12 place-items-center rounded-full bg-white/10 text-sage-soft">
                    <Quote size={20} strokeWidth={2.2} className="fill-current" />
                  </span>

                  <p className="mt-6 text-base leading-relaxed text-white/85">{t.text}</p>

                  <span className="mx-auto mb-4 mt-auto block h-px w-16 bg-sage-soft/70 pt-0" aria-hidden="true" />
                  <h3 className="text-lg font-bold">{t.name}</h3>
                  <p className="text-sm text-white/60">{t.role}</p>
                </div>
              </li>
            )
          })}
        </ul>

        {/* Dots */}
        <div className="mt-12 flex items-center justify-center gap-3" role="tablist" aria-label="Testimonials">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show testimonial from ${t.name}`}
              onClick={() => setActive(i)}
              className={`size-3 rounded-full transition-colors duration-300 ${
                i === active ? 'bg-sage-soft' : 'bg-white/25 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}