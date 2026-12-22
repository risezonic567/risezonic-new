import { motion, MotionConfig } from 'framer-motion'
import { ArrowRight, ChartColumnIncreasing, Check, Gem, Headset, MessageCircle, Phone, Settings, ShieldCheck, Sprout } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PACKAGES, PHONE } from '../data/packagesData'

// Card ke order ke hisaab se icon
const ICONS = [Sprout, ChartColumnIncreasing, Gem]

const waLink = (name) => `https://wa.me/${PHONE}?text=${encodeURIComponent(`Hi Risezonic, I am interested in the ${name} package.`)}`

const PERKS = [
  [Headset, 'Dedicated Support', 'Get expert assistance whenever you need it.'],
  [ChartColumnIncreasing, 'Proven Results', 'Drive measurable growth with our strategies.'],
  [Settings, 'Flexible Plans', 'Choose what works best for your business.'],
  [ShieldCheck, 'Transparent Pricing', 'No hidden costs. No surprises.'],
]

const tag = 'inline-block rounded-full bg-[#d5ddc9] px-4 py-1 text-xs font-bold uppercase tracking-wider'
const title = 'mt-3 font-serif text-3xl font-bold sm:text-4xl'
const btn = 'group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition'
const arrow = <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function PackagesSections() {
  const [active, setActive] = useState(PACKAGES[0].id)
  const { plans } = PACKAGES.find((c) => c.id === active)

  return (
    <MotionConfig reducedMotion="user">
      <div id="plans" className="scroll-mt-24 overflow-hidden bg-[#f5f4ec] px-5 py-12 text-[#24402a]">
        <div className="mx-auto max-w-6xl space-y-10">
          {/* Plans */}
          <section>
            <motion.header {...reveal()} className="text-center">
              <p className={tag}>Our plans</p>
              <h2 className={title}>Packages Tailored To Your <em className="text-[#6f8a5f]">Business Needs</em></h2>
              <p className="mx-auto mt-2 max-w-2xl text-[#4b5a4e]">Need something different? We can customize packages specifically according to your business goals and requirements.</p>
            </motion.header>

            {/* Category tabs */}
            <div className="mt-7 flex flex-wrap justify-center gap-2">
              {PACKAGES.map(({ id, label }) => (
                <button key={id} type="button" onClick={() => setActive(id)} aria-pressed={active === id} className={`cursor-pointer rounded-full border border-[#24402a]/30 px-5 py-2 text-sm font-semibold transition ${active === id ? 'bg-[#24402a] text-white' : 'hover:bg-[#d5ddc9]'}`}>
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-5">
              {plans.map(({ name, text, price, monthly, startingAt, popular, features }, i) => {
                const Icon = ICONS[i % ICONS.length]
                return (
                  <motion.article
                    key={name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.12 }}
                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                    className={`group/card relative flex flex-col rounded-2xl border p-7 hover:shadow-xl ${popular ? 'border-[#6f8a5f] bg-[#e8ebdd]' : 'border-[#24402a]/20 bg-white/50'}`}
                  >
                    {popular && <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#24402a] px-6 py-1 text-sm font-semibold text-white">Most Popular</span>}
                    <div className="flex items-center gap-4">
                      <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#d5ddc9] transition-transform duration-500 group-hover/card:rotate-12">
                        <Icon aria-hidden="true" className="size-7" />
                      </span>
                      <div>
                        <h3 className="font-serif text-xl font-bold">{name}</h3>
                        <p className="mt-1 text-sm text-[#4b5a4e]">{text}</p>
                      </div>
                    </div>

                    <p className="mt-6 border-b border-[#24402a]/15 pb-4 text-center font-serif text-4xl font-bold">
                      {startingAt && <span className="block text-sm font-normal">Starting at</span>}
                      {price}
                      {monthly && <span className="text-base"> /month</span>}
                    </p>

                    <ul className="mt-5 flex-1 space-y-3 text-sm">
                      {features.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-[#4a6247] text-white">
                            <Check aria-hidden="true" strokeWidth={4} className="size-2.5" />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>

                    <a href={waLink(name)} target="_blank" rel="noopener noreferrer" className={`${btn} mt-7 bg-[#3a5237] !text-white hover:bg-[#24402a]`}>
                      <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp Us
                    </a>
                    <a href={`tel:+${PHONE}`} className={`${btn} mt-3 border border-[#24402a] hover:bg-white`}>
                      <Phone aria-hidden="true" className="size-4" /> Call Now
                    </a>
                  </motion.article>
                )
              })}
            </div>
          </section>

          {/* Perks */}
          <motion.section {...reveal()} className="grid gap-6 rounded-2xl bg-[#e4e8da] p-6 text-center sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#24402a]/20">
            {PERKS.map(([Icon, heading, text]) => (
              <div key={heading} className="group px-4">
                <Icon aria-hidden="true" className="mx-auto size-8 transition-transform duration-300 group-hover:scale-125" />
                <h3 className="mt-3 font-serif font-bold">{heading}</h3>
                <p className="mt-1 text-sm text-[#4b5a4e]">{text}</p>
              </div>
            ))}
          </motion.section>

          {/* CTA */}
          <motion.section {...reveal()} className="relative flex flex-col items-start justify-between gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#24402a] to-[#3a5237] px-7 py-8 text-white sm:flex-row sm:items-center sm:px-16">
            <motion.div aria-hidden="true" className="absolute -bottom-6 left-0 origin-bottom text-white/15" animate={{ rotate: [-6, 6, -6] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
              <Sprout strokeWidth={1.5} className="size-28" />
            </motion.div>
            <div className="relative">
              <h2 className="font-serif text-2xl font-bold sm:text-3xl">Ready to choose your plan?</h2>
              <p className="mt-1 text-sm text-white/80">Let’s create a strategy that works for you.</p>
            </div>
            <Link to="/contact" className={`${btn} relative bg-[#d5ddc9] !text-[#1f3a28] hover:bg-white`}>Get in Touch {arrow}</Link>
          </motion.section>
        </div>
      </div>
    </MotionConfig>
  )
}