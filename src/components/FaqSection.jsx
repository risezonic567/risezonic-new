import { useEffect, useId, useRef, useState } from 'react'
import { Plus } from 'lucide-react'

// Yahi array screen aur schema dono ko feed karta hai. Answers apne hisaab se edit karo
export const faqs = [
  {
    q: 'What services does Risezonic offer?',
    a: 'Risezonic is a digital marketing agency offering SEO, paid ads (Google Ads and Meta Ads), social media marketing, web development, content marketing and branding, all built to bring you leads and sales.',
  },
  {
    q: 'Is Risezonic an offshore company?',
    a: 'Risezonic is a Delhi-based team that works with clients across India and abroad. You get a dedicated project manager, clear communication and regular reporting, whichever time zone you are in.',
  },
  {
    q: 'How can digital marketing help my business?',
    a: 'Digital marketing puts your business in front of people who are already searching for what you offer. Through SEO, ads and social media you get more qualified leads, measurable results and better return on every rupee spent.',
  },
  {
    q: 'What is the difference between SEO and PPC?',
    a: 'SEO earns free organic traffic over time by improving your website rankings on Google, while PPC (pay-per-click) gives instant visibility by paying for every click on your ad. SEO builds long-term growth, PPC delivers quick results, and together they work best.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function FaqSection() {
  const rootRef = useRef(null)
  const baseId = useId()
  const [open, setOpen] = useState(null)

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

  // Sirf opacity + transform animate hota hai
  const reveal =
    'motion-safe:opacity-0 motion-safe:translate-y-6 motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-out data-[visible]:opacity-100 data-[visible]:translate-y-0'

  return (
    <section
      ref={rootRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-[#f8f5ec] py-20 text-[#1f3d2b] lg:py-28"
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Corner decorative circles */}
      <div className="pointer-events-none absolute -left-24 -top-28 size-72 rounded-full bg-[#c5cfb8]/60" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-10 -top-36 size-80 rounded-full bg-[#dfe5d3]/50" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 size-80 rounded-full bg-[#c5cfb8]/60" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-44 -right-40 size-[26rem] rounded-full bg-[#dfe5d3]/50" aria-hidden="true" />

      <div className="relative mx-auto max-w-[900px] px-5 sm:px-8">
        <header data-reveal className={`mx-auto max-w-3xl text-center ${reveal}`}>
          <div className="flex items-center justify-center gap-4">
            <span className="block h-px w-12 bg-[#1f3d2b]/20 sm:w-[100px]" aria-hidden="true" />
            <span className="text-sm font-semibold uppercase tracking-[0.3em]">FAQ</span>
            <span className="block h-px w-12 bg-[#1f3d2b]/20 sm:w-[100px]" aria-hidden="true" />
          </div>
          <h2 id="faq-heading" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-[#1f3d2b]/70 sm:text-lg">
            Find answers to common queries about our services.
          </p>
        </header>

        <div data-reveal className={`mt-12 border-t border-[#1f3d2b]/15 ${reveal}`}>
          {faqs.map((f, i) => {
            const isOpen = open === i
            const btnId = `${baseId}-q${i}`
            const panelId = `${baseId}-a${i}`
            return (
              <div key={f.q} className="border-b border-[#1f3d2b]/15">
                <h3>
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-base font-medium outline-none transition-colors hover:text-[#2f5a3f] focus-visible:ring-2 focus-visible:ring-[#1f3d2b]/40 sm:text-lg"
                  >
                    {f.q}
                    <Plus
                      size={22}
                      strokeWidth={1.8}
                      className={`shrink-0 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {/* Text DOM me hamesha rehta hai (SEO). Sirf height animate hoti hai */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-base leading-relaxed text-[#1f3d2b]/75">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}