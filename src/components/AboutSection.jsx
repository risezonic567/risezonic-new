import { motion, MotionConfig } from 'framer-motion'
import { ArrowRight, ChartColumnIncreasing, Eye, Handshake, Lightbulb, Rocket, ShieldCheck, Target, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

// Apni real office / team photos se badlo
const img = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?cs=tinysrgb&w=900`
const CULTURE_IMG = img(3184291)
const TEAM = [img(2379004), img(774909), img(220453), img(1181686), img(1222271)]

// Sirf sahi (real) numbers daalo
const STATS = [['250+', 'Happy clients'], ['5+', 'Years of excellence'], ['15+', 'Countries served']]

const PURPOSE = [
  [Target, 'Our Mission', 'To empower businesses with innovative digital solutions that drive growth, efficiency and a better tomorrow.'],
  [Eye, 'Our Vision', 'To be a global leader in digital innovation, known for our creativity, integrity and positive impact.'],
]

const VALUES = [
  [Lightbulb, 'Innovation', 'Always exploring better ways.'],
  [Handshake, 'Collaboration', 'Growing together.'],
  [ShieldCheck, 'Integrity', 'Doing what’s right.'],
  [Users, 'Customer First', 'Your success, our goal.'],
  [ChartColumnIncreasing, 'Impact', 'Creating a positive change.'],
]

const tag = 'inline-block rounded-full bg-[#d5ddc9] px-4 py-1 text-xs font-bold uppercase tracking-wider'
const title = 'mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl'
const btn = 'group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition'
const arrow = <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />

// Scroll par aane wala common motion
const reveal = (delay = 0, x = 0, y = 30) => ({
  initial: { opacity: 0, x, y },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function AboutSections() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="overflow-hidden bg-[#f5f4ec] px-5 py-12 text-[#24402a]">
        <div className="mx-auto max-w-6xl space-y-14">
          {/* Story */}
          <section className="grid items-center gap-10 lg:grid-cols-2">
            <motion.div {...reveal(0, -40, 0)} className="relative overflow-hidden rounded-3xl">
              <img src={CULTURE_IMG} alt="Team working in the office" loading="lazy" className="h-72 w-full object-cover sm:h-80" />
              <a href="#team" className={`${btn} absolute bottom-4 left-4 bg-[#24402a] !text-white`}>
                <Users aria-hidden="true" className="size-4" /> Our Culture {arrow}
              </a>
            </motion.div>

            <motion.div {...reveal(0.15, 40, 0)}>
              <p className={tag}>Our story</p>
              <h2 className={title}>From a simple idea to a growing family</h2>
              <p className="mt-4 text-[#4b5a4e]">
                Risezonic was born with a simple belief: technology can do more. It can solve real problems, create opportunities and help businesses thrive. What started as a small team with big dreams is now a trusted digital partner for growing brands.
              </p>
              <dl className="mt-7 grid grid-cols-3 divide-x divide-[#24402a]/20">
                {STATS.map(([value, label], i) => (
                  <motion.div key={label} {...reveal(0.3 + i * 0.15)} className="flex flex-col-reverse px-3 first:pl-0">
                    <dt className="text-sm text-[#4b5a4e]">{label}</dt>
                    <dd className="text-3xl font-bold">{value}</dd>
                  </motion.div>
                ))}
              </dl>
            </motion.div>
          </section>

          {/* Mission & Vision */}
          <motion.section {...reveal()} className="grid divide-y divide-[#24402a]/25 rounded-3xl bg-[#dfe5d6] px-6 sm:px-10 md:grid-cols-2 md:divide-x md:divide-y-0">
            {PURPOSE.map(([Icon, heading, text]) => (
              <div key={heading} className="group flex items-center gap-6 py-8 md:px-6">
                <Icon aria-hidden="true" strokeWidth={1.5} className="size-14 shrink-0 transition duration-500 group-hover:rotate-12 group-hover:scale-110" />
                <div>
                  <h3 className="font-serif text-xl font-bold">{heading}</h3>
                  <p className="mt-1 text-sm text-[#4b5a4e]">{text}</p>
                </div>
              </div>
            ))}
          </motion.section>

          {/* Values */}
          <section className="text-center">
            <motion.header {...reveal()}>
              <p className={tag}>Our values</p>
              <h2 className={title}>What Drives Us</h2>
              <p className="mt-2 text-[#4b5a4e]">Our values shape who we are and guide everything we do.</p>
            </motion.header>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {VALUES.map(([Icon, heading, text], i) => (
                <motion.li key={heading} {...reveal(i * 0.1)} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="group rounded-2xl border border-[#24402a]/15 bg-white/70 p-5 hover:shadow-lg last:sm:col-span-2 last:lg:col-span-1">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="mx-auto size-9 transition-transform duration-300 group-hover:scale-125" />
                  <h3 className="mt-3 font-bold">{heading}</h3>
                  <p className="mt-1 text-sm text-[#4b5a4e]">{text}</p>
                </motion.li>
              ))}
            </ul>
          </section>

          {/* Team */}
          <section id="team" className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-[2fr_3fr]">
            <motion.div {...reveal(0, -40, 0)}>
              <p className={tag}>Our team</p>
              <h2 className={title}>A Creative Team with a Shared Vision</h2>
              <p className="mt-4 text-[#4b5a4e]">Our team brings together diverse talent, fresh ideas and deep expertise to turn your ideas into reality.</p>
              <Link to="/contact" className={`${btn} mt-6 bg-[#24402a] !text-white hover:bg-[#1a2f1f]`}>Work With Us {arrow}</Link>
            </motion.div>
            <div className="grid auto-rows-[9rem] grid-cols-2 gap-2 sm:auto-rows-[8rem] sm:grid-cols-4">
              {TEAM.map((src, i) => (
                <motion.div key={src} {...reveal(i * 0.1)} className={`overflow-hidden rounded-xl ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                  <img src={src} alt="Risezonic team member" loading="lazy" className="size-full object-cover transition duration-500 hover:scale-110" />
                </motion.div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <motion.section {...reveal()} className="flex flex-col items-start gap-5 rounded-2xl bg-gradient-to-r from-[#1f3a28] to-[#3a5237] px-7 py-8 text-white md:flex-row md:items-center">
            <motion.div aria-hidden="true" animate={{ y: [0, -8, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}>
              <Rocket strokeWidth={1.5} className="size-11" />
            </motion.div>
            <div className="flex-1">
              <h2 className="font-serif text-2xl font-bold">Let’s Build Something Extraordinary Together</h2>
              <p className="mt-1 text-sm text-white/80">Partner with Risezonic and turn your ideas into measurable success.</p>
            </div>
            <Link to="/contact" className={`${btn} bg-[#c5cfb8] !text-[#1f3a28] hover:bg-white`}>Get in Touch {arrow}</Link>
          </motion.section>
        </div>
      </div>
    </MotionConfig>
  )
}