import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Search, Hammer, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'

const ICONS = [Search, Hammer, TrendingUp]
const BARS = ['38%', '52%', '78%', '70%']
const STEPS = [
    ['Discover', 'We understand your goals, audience and challenges.'],
    ['Build', 'We craft tailored strategies and bring them to life.'],
    ['Optimise', 'We analyse, refine and optimise for maximum impact.'],
]
const card = 'relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-gradient-to-r from-[#24402a] to-[#3a5237] text-white'
const btn = 'inline-flex items-center gap-2 rounded-full bg-[#c5cfb8] px-7 py-3 text-sm font-bold !text-[#1f3a28] transition hover:bg-white'

// Lehar: 200 wide path, aadha khisakte hi loop bina jhatke ke repeat hota hai
const WAVE = 'M0 6Q25 0 50 6T100 6T150 6T200 6V12H0Z'

function WaterBar({ height, index, reduce }) {
    return (
        <div className="relative h-full w-8 sm:w-12">
            <motion.div
                className="absolute inset-x-0 bottom-0"
                initial={reduce ? false : { height: 0 }}
                whileInView={{ height }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: index * 0.2, ease: 'easeOut' }}
                style={reduce ? { height } : undefined}
            >
                {/* Lehar wala upar ka hissa */}
                <div className="absolute inset-x-0 -top-[11px] h-3 overflow-hidden">
                    {[0, 1].map((layer) => (
                        <motion.svg
                            key={layer}
                            viewBox="0 0 200 12"
                            preserveAspectRatio="none"
                            className={`absolute left-0 top-0 h-3 w-[200%] ${layer ? 'fill-[#dfe8d2]' : 'fill-[#dfe8d2]/50'}`}
                            animate={reduce ? undefined : { x: layer ? ['-50%', '0%'] : ['0%', '-50%'] }}
                            transition={{ duration: layer ? 2.4 : 1.7, repeat: Infinity, ease: 'linear' }}
                        >
                            <path d={WAVE} />
                        </motion.svg>
                    ))}
                </div>
                <div className="size-full bg-gradient-to-b from-[#dfe8d2] to-[#8fb57e]/20" />
                {index === 3 && (
                    <motion.svg
                        viewBox="0 0 60 50"
                        className="absolute -top-14 left-1/2 -ml-6 w-12 origin-bottom fill-[#c5d6b0]"
                        animate={reduce ? undefined : { rotate: [-6, 6, -6] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <path d="M30 50V28C10 32 2 18 4 6c18 0 27 8 26 20C30 10 40 0 58 2c0 18-10 28-26 26v22Z" />
                    </motion.svg>
                )}
            </motion.div>
        </div>
    )
}

export default function GrowthSections() {
    const reduce = useReducedMotion()

    return (
        <div className="bg-[#f5f4ec] px-5 py-6 text-[#24402a]">
            {/* 1. Growth banner */}
            <section className={`${card} flex flex-col md:flex-row md:items-stretch`}>
                <div className="relative z-10 flex-1 px-7 py-10 sm:px-10">
                    <h2 className="font-serif text-3xl font-bold leading-tight sm:text-5xl">
                        One partner. Every stage <br className="hidden sm:block" />
                        of your <em className="text-[#b5c6a4]">digital growth.</em>
                    </h2>
                    <p className="mt-3 sm:text-lg">Strategy. Creativity. Performance. All under one roof.</p>
                    <Link to="/contact" className={`${btn} mt-5`}>Let’s Grow Together <ArrowRight aria-hidden="true" className="size-4" /></Link>
                </div>
                <div aria-hidden="true" className="flex h-52 items-end justify-center gap-4 px-8 md:h-auto md:min-h-64 md:pr-20">
                    {BARS.map((height, i) => (
                        <WaterBar key={i} height={height} index={i} reduce={reduce} />
                    ))}
                </div>
            </section>

            {/* 2. Process */}
            <section className="mx-auto max-w-6xl py-14 text-center">
                <p className="inline-block rounded-full bg-[#d5ddc9] px-4 py-1 text-xs font-bold uppercase tracking-wider">Our process</p>
                <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
                    A simple process. <em className="text-[#6f8a5f]">Better results.</em>
                </h2>

                <ol className="relative mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
                    {/* Steps ko jodne wali line (sirf laptop) */}
                    <motion.span
                        aria-hidden="true"
                        className="absolute left-[16%] right-[16%] top-8 hidden origin-left border-t-2 border-dashed border-[#6f8a5f] md:block"
                        initial={reduce ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2 }}
                    />
                    {STEPS.map(([title, text], i) => {
                        const Icon = ICONS[i]
                        return (
                            <motion.li
                                key={title}
                                className="group relative flex flex-col items-center"
                                initial={reduce ? false : { opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.3 }}
                            >
                                <span className="relative z-10 grid size-16 place-items-center rounded-full border-4 border-[#f5f4ec] bg-[#2f4a33] text-white transition duration-300 group-hover:rotate-12 group-hover:scale-110">
                                    <Icon aria-hidden="true" className="size-6" />
                                </span>
                                <div className="mt-4 w-full flex-1 rounded-2xl border border-[#2f4a33]/15 bg-white p-6 transition duration-300 group-hover:-translate-y-2 group-hover:shadow-lg">
                                    <span className="font-serif text-sm font-bold text-[#6f8a5f]">Step 0{i + 1}</span>
                                    <h3 className="mt-1 text-xl font-bold">{title}</h3>
                                    <p className="mt-2 text-sm text-[#4b5a4e]">{text}</p>
                                </div>
                            </motion.li>
                        )
                    })}
                </ol>
            </section>

            {/* 3. CTA */}
            <motion.section
                className={`${card} px-6 py-14 text-center`}
                initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7 }}
            >
                {/* Ghoomte hue rings */}
                {['-left-16 -top-16', '-bottom-20 -right-12'].map((position) => (
                    <motion.div
                        key={position}
                        aria-hidden="true"
                        className={`absolute size-52 rounded-full border-2 border-dashed border-[#8fb57e]/40 ${position}`}
                        animate={reduce ? undefined : { rotate: 360 }}
                        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                    />
                ))}
                <div className="relative">
                    <h2 className="font-serif text-3xl font-bold sm:text-4xl">Ready to grow with Risezonic?</h2>
                    <p className="mt-2 text-white/80">Let’s turn your ideas into measurable success.</p>
                    <Link to="/contact" className={`${btn} group mt-6`}>
                        Start a Conversation
                        <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>
            </motion.section>
        </div>
    )
}