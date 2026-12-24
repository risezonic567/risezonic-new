import { motion, MotionConfig } from 'framer-motion'
import { ArrowRight, FileText, MapPin, MessageCircle, PhoneCall } from 'lucide-react'
import { PHONE } from '../data/packagesData'

const options = [
  { Icon: PhoneCall, title: 'Call us', text: 'Talk to our team', href: `tel:+${PHONE}` },
  { Icon: MessageCircle, title: 'WhatsApp', text: 'Send us a quick message', href: `https://wa.me/${PHONE}`, external: true },
  { Icon: FileText, title: 'Send an enquiry', text: 'Discuss your goals', href: '#contact-form' },
]

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function ContactHero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#dfe5d6] px-6 pb-12 pt-32 text-[#24402a]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[55%_1fr]">
          <div>
            <motion.p {...fadeUp(0)} className="inline-block rounded-full bg-[#c5cfb8] px-4 py-1 text-xs font-bold uppercase tracking-wider">
              Contact us
            </motion.p>
            <motion.h1 {...fadeUp(0.1)} className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-5xl">
              Contact our digital marketing team in Delhi and let’s <em className="text-[#6f8a5f]">talk</em>
            </motion.h1>
            <motion.p {...fadeUp(0.2)} className="mt-4 max-w-md text-lg text-[#4b5a4e]">
              Whether you need SEO, social media, ads or a new website, we’re here to help you plan the next step.
            </motion.p>
            <motion.p {...fadeUp(0.3)} className="mt-5 flex items-center gap-2 font-semibold">
              <MapPin aria-hidden="true" className="size-5" /> Based in Delhi
            </motion.p>
          </div>

          <ul className="space-y-4">
            {options.map(({ Icon, title, text, href, external }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
              >
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-2xl bg-white p-5 transition duration-300 hover:-translate-x-2  hover:text-white hover:shadow-lg"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#d5ddc9] text-[#24402a]">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-lg font-bold">{title}</span>
                    <span className="block text-sm opacity-75">{text}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  )
}