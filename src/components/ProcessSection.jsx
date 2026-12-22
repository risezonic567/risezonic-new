import { useEffect, useRef } from 'react'
import { processContent, processSteps } from '../data/processSteps.js'

export default function ProcessSection() {
  const rootRef = useRef(null)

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

  // Sirf opacity + transform animate hota hai (GPU par chalta hai, smooth rehta hai)
  const reveal =
    'motion-safe:opacity-0 motion-safe:translate-y-6 motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-out data-[visible]:opacity-100 data-[visible]:translate-y-0'

  return (
    <section
      ref={rootRef}
      id="process"
      aria-labelledby="process-heading"
      className="bg-[#f3f6ec] py-20 text-slate-900 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <header data-reveal className={`mx-auto max-w-3xl text-center ${reveal}`}>
          <div className="flex items-center justify-center gap-4">
            <span className="block h-px w-[60px] bg-[#0f172a]/30" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4f7a52]">
              {processContent.eyebrow}
            </span>
            <span className="block h-px w-[60px] bg-[#0f172a]/30" aria-hidden="true" />
          </div>
          <h2 id="process-heading" className="mt-4 text-3xl text-[#1f3a28] font-bold leading-tight sm:text-4xl lg:text-5xl">
            {processContent.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#3d5545] sm:text-lg">{processContent.text}</p>
        </header>

        <ol className="mx-auto mt-14 flex max-w-[1140px] list-none flex-col gap-6 p-0 lg:mt-20">
          {processSteps.map((step, i) => {
            const { Icon } = step
            const reversed = i % 2 === 1
            return (
              <li
                key={step.number}
                data-reveal
                className={`relative flex flex-col [contain-intrinsic-size:auto_230px] [content-visibility:auto] lg:h-[230px] ${
                  reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
                } ${reveal}`}
              >
                {/* Text card (image ke upar overlap karta hai) */}
                <div className="relative z-10 order-2 -mt-8 flex w-full items-center rounded-[2rem] bg-white px-6 py-8 lg:order-none lg:mt-0 lg:w-[56%] lg:px-11 lg:py-0">
                  <div className="flex items-center gap-5">
                    <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#0f172a] text-yellow-400">
                      <Icon size={28} strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold leading-snug text-[#3d5545] lg:text-2xl">
                        <span className="text-[#1f3a28]">{step.number}.</span> {step.title}
                      </h3>
                      <span className="my-3 block h-0.5 w-10 bg-[#0f172a]" aria-hidden="true" />
                      <p className="max-w-md text-[15px] leading-relaxed text-[#3d5545]">{step.text}</p>
                    </div>
                  </div>
                </div>

                {/* Image (card ke peeche thoda sa chhupi hui) */}
                <div
                  className={`order-1 h-56 w-full lg:order-none lg:h-full lg:w-[47%] ${
                    reversed ? 'lg:-mr-[3%]' : 'lg:-ml-[3%]'
                  }`}
                >
                  <img
                    src={step.image}
                    alt={step.alt}
                    width="800"
                    height="520"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full rounded-[2rem] object-cover"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}