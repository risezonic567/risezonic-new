import { motion, MotionConfig } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import services, { shortText } from '../data/services'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
}

export default function ServicesGrid() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="services" className="scroll-mt-24 bg-[#f5f4ec] px-5 py-12 text-[#24402a]">
        <motion.header {...fadeUp} transition={{ duration: 0.6 }} className="text-center">
          <p className="inline-block rounded-full bg-[#d5ddc9] px-4 py-1 text-xs font-bold uppercase tracking-wider">Our services</p>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-5xl">
            Services designed for <em className="block text-[#6f8a5f]">meaningful growth</em>
          </h2>
          <p className="mt-3 text-[#4b5a4e] sm:text-lg">A comprehensive suite of digital services to help you build, grow and succeed.</p>
        </motion.header>

        <div className="mx-auto mt-7 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, title, Icon, description, path }, i) => (
            <motion.div
              key={id}
              {...fadeUp}
              transition={{ duration: 0.5, delay: (i % 3) * 0.12 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="last:col-span-full"
            >
              <Link
                to={path}
                className="group flex h-full gap-5 rounded-xl border border-[#2f4a33]/25 p-6 transition hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#2f4a33]"
              >
                <Icon aria-hidden="true" strokeWidth={1.5} className="size-10 shrink-0 text-[#4a6247] transition duration-300 group-hover:-rotate-6 group-hover:scale-110" />
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-[#4b5a4e]">{shortText(description, 10)}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold">
                    Learn more <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </MotionConfig>
  )
}