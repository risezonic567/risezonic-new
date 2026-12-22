// import { motion, MotionConfig } from 'framer-motion'
// import { ArrowRight, ChartNoAxesCombined, Lightbulb, Trophy } from 'lucide-react'
// import { Link } from 'react-router-dom'

// const highlights = [
//   { Icon: ChartNoAxesCombined, label: 'Strategy-led' },
//   { Icon: Lightbulb, label: 'Creative thinking' },
//   { Icon: Trophy, label: 'Measurable results' },
// ]

// const btn = 'inline-flex items-center gap-2 rounded-full border border-[#2f4a33] px-7 py-3 text-sm font-semibold transition hover:-translate-y-1 hover:shadow-lg'

// const container = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } }
// const item = {
//   hidden: { opacity: 0, y: 30 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
// }

// export default function ServicesHero({ image = 'https://images.pexels.com/photos/3182804/pexels-photo-3182804.jpeg?cs=tinysrgb&w=1260' }) {
//   return (
//     <MotionConfig reducedMotion="user">
//       <section className="overflow-hidden bg-[#dfe5d6] text-[#24402a]">
//         <div className="grid lg:h-[640px] lg:grid-cols-[46%_54%]">
//           <motion.div variants={container} initial="hidden" animate="show" className="self-center px-6 pb-16 pt-32 lg:pl-14 lg:pt-24">
//             <motion.p variants={item} className="inline-block rounded-full bg-[#c5cfb8] px-4 py-1 text-xs font-bold uppercase tracking-wider">
//               What we do
//             </motion.p>
//             <motion.h1 variants={item} className="mt-4 font-serif text-4xl font-bold leading-[1.08] sm:text-5xl xl:text-6xl">
//               Digital solutions that help your business{' '}
//               <span className="relative inline-block">
//                 <em className="text-[#6f8a5f]">grow</em>
//                 <motion.span
//                   className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-[#8fb57e]"
//                   initial={{ scaleX: 0 }}
//                   animate={{ scaleX: 1 }}
//                   transition={{ delay: 1.2, duration: 0.8 }}
//                 />
//               </span>
//             </motion.h1>
//             <motion.p variants={item} className="mt-5 max-w-md text-lg text-[#4b5a4e]">
//               From strategy to execution, we craft solutions that build your brand, attract the right audience and drive measurable results.
//             </motion.p>
//             <motion.div variants={item} className="mt-7 flex flex-wrap gap-4">
//               <a href="#services" className={`${btn} group bg-[#2f4a33] !text-white hover:bg-[#1f3a28]`}>
//                 Explore Our Services
//                 <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
//               </a>
//               <Link to="/contact" className={`${btn} hover:bg-white/60`}>Get in Touch</Link>
//             </motion.div>
//           </motion.div>

//           <motion.div
//             className="h-72 overflow-hidden sm:h-96 lg:h-[640px] lg:[clip-path:ellipse(96%_120%_at_96%_62%)]"
//             initial={{ opacity: 0, x: 80 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1, ease: 'easeOut' }}
//           >
//             <motion.img
//               src={image}
//               alt="Team working together on a laptop"
//               className="size-full object-cover"
//               initial={{ scale: 1.25 }}
//               animate={{ scale: 1 }}
//               transition={{ duration: 2, ease: 'easeOut' }}
//             />
//           </motion.div>
//         </div>

//         {/* Curved top of the green strip */}
//         <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="relative -mt-12 block h-12 w-full fill-[#3a5237] sm:-mt-20 sm:h-20">
//           <path d="M0 0C360 70 960 90 1440 10V80H0Z" />
//         </svg>

//         <motion.ul
//           variants={container}
//           initial="hidden"
//           whileInView="show"
//           viewport={{ once: true }}
//           className="-mt-px grid gap-4 bg-[#3a5237] px-6 pb-6 pt-2 text-white sm:grid-cols-3 sm:divide-x sm:divide-white/30"
//         >
//           {highlights.map(({ Icon, label }) => (
//             <motion.li key={label} variants={item} className="flex items-center justify-center gap-4 font-semibold">
//               <motion.span whileHover={{ rotate: 12, scale: 1.2 }}>
//                 <Icon aria-hidden="true" className="size-7" />
//               </motion.span>
//               {label}
//             </motion.li>
//           ))}
//         </motion.ul>
//       </section>
//     </MotionConfig>
//   )
// }



// import { motion, MotionConfig } from 'framer-motion'
// import { ArrowRight } from 'lucide-react'
// import { Link } from 'react-router-dom'
// import services from '../data/services'

// const btn = 'inline-flex items-center gap-2 rounded-full border border-[#c5cfb8] px-6 py-2.5 text-sm font-semibold transition hover:-translate-y-1'

// const fadeLeft = (delay) => ({
//   initial: { opacity: 0, x: -50 },
//   animate: { opacity: 1, x: 0 },
//   transition: { duration: 0.7, delay, ease: 'easeOut' },
// })

// export default function ServicesHero({ image = 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?cs=tinysrgb&w=1260' }) {
//   return (
//     <MotionConfig reducedMotion="user">
//       <section className="flex flex-col overflow-hidden bg-[#2f4a33] pt-28 text-white lg:h-svh lg:min-h-[640px]">
//         <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 pb-8 lg:min-h-0 lg:grid-cols-2">
//           <div>
//             <motion.p {...fadeLeft(0)} className="inline-block rounded-full border border-[#c5cfb8]/50 px-4 py-1 text-xs font-bold uppercase tracking-wider">
//               What we do
//             </motion.p>
//             <motion.h1 {...fadeLeft(0.1)} className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">
//               Digital solutions that help your business <em className="text-[#b5c6a4]">grow</em>
//             </motion.h1>
//             <motion.p {...fadeLeft(0.2)} className="mt-4 max-w-md text-white/80">
//               From strategy to execution, we craft solutions that build your brand, attract the right audience and drive measurable results.
//             </motion.p>
//             <motion.div {...fadeLeft(0.3)} className="mt-7 flex flex-wrap gap-4">
//               <a href="#services" className={`${btn} group bg-[#c5cfb8] !text-[#1f3a28] hover:bg-white`}>
//                 Explore Our Services
//                 <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
//               </a>
//               <Link to="/contact" className={`${btn} !text-white hover:bg-white/10`}>Get in Touch</Link>
//             </motion.div>
//           </div>

//           {/* Patte jaisa photo frame */}
//           <motion.div
//             className="relative mx-auto h-72 w-full max-w-md sm:h-96 lg:h-full lg:max-h-[460px]"
//             initial={{ opacity: 0, scale: 0.7, rotate: 8 }}
//             animate={{ opacity: 1, scale: 1, rotate: 0 }}
//             transition={{ duration: 1, ease: 'easeOut' }}
//           >
//             <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[45%_0] border-2 border-[#8fb57e]" />
//             <img src={image} alt="Team planning a project" className="relative size-full rounded-[45%_0] object-cover" />
//           </motion.div>
//         </div>

//         {/* Chalti hui services patti */}
//         <div className="overflow-hidden bg-[#dfe5d6] py-4 text-[#24402a]">
//           <motion.div
//             className="flex w-max"
//             animate={{ x: ['0%', '-50%'] }}
//             transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
//           >
//             {[0, 1].map((copy) => (
//               <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-10 pr-10">
//                 {services.map(({ id, title, Icon, path }) => (
//                   <li key={id}>
//                     <Link to={path} tabIndex={copy ? -1 : undefined} className="flex items-center gap-2 whitespace-nowrap font-semibold hover:text-[#6f8a5f]">
//                       <Icon aria-hidden="true" className="size-5" /> {title}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             ))}
//           </motion.div>
//         </div>
//       </section>
//     </MotionConfig>
//   )
// }



import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChartColumnIncreasing, Lightbulb, Search, ThumbsUp } from 'lucide-react'
import { Link } from 'react-router-dom'

// Sirf sahi (real) numbers daalo
const STATS = [['100+', 'Happy Clients'], ['250+', 'Projects Delivered'], ['95%', 'Client Satisfaction']]

const CARDS = [
  { Icon: ChartColumnIncreasing, title: 'Digital Marketing', position: 'left-[8%] top-[12%]' },
  { Icon: Search, title: 'SEO Optimization', position: 'right-0 top-[32%]' },
  { Icon: ThumbsUp, title: 'Social Media Marketing', position: 'left-0 top-[55%]' },
  { Icon: Lightbulb, title: 'Brand Strategy', position: 'right-[4%] top-[72%]' },
]

const ORBIT = 'M40 340a220 90 -25 1 0 420 -180a220 90 -25 1 0 -420 180'

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function ServicesHero() {
  const reduce = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex items-center overflow-hidden bg-[#f5f4ec] px-6 pb-12 pt-28 text-[#1f3a28] lg:min-h-svh">
        {/* Dark green curve */}
        <div aria-hidden="true" className="absolute -right-40 -top-24 hidden h-[115%] w-[34%] rounded-[50%] bg-gradient-to-b from-[#1f3a28] via-[#3a5237] to-transparent lg:block" />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
          <div>
            <motion.p {...fadeUp(0)} className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em]">
              Our services <span className="h-px w-32 bg-[#1f3a28]/40" />
            </motion.p>
            <motion.h1 {...fadeUp(0.1)} className="mt-5 text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
  Services That Drive <em className="not-italic text-[#6f8a5f]">Growth</em>
</motion.h1>
            <motion.p {...fadeUp(0.2)} className="mt-5 max-w-md text-[#4b5a4e]">
              From strategy to execution, we provide data-driven digital marketing services to help your business grow, engage and succeed.
            </motion.p>
            <motion.div {...fadeUp(0.3)}>
              <a href="#services" className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#1f3a28] px-7 py-3 text-sm font-semibold !text-white transition hover:-translate-y-1 hover:shadow-lg">
                Explore Our Services
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
            <motion.dl {...fadeUp(0.4)} className="mt-9 flex divide-x divide-[#1f3a28]/20">
              {STATS.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse px-4 first:pl-0 sm:px-7">
                  <dt className="text-xs text-[#4b5a4e] sm:text-sm">{label}</dt>
                  <dd className="font-serif text-2xl font-bold sm:text-3xl">{value}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Ring + orbit + glass cards */}
          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 500 500"
              className="absolute inset-0 size-full overflow-visible"
              initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
            >
              <defs>
                <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#c5cfb8" />
                  <stop offset="0.45" stopColor="#3a5237" />
                  <stop offset="1" stopColor="#14281b" />
                </linearGradient>
              </defs>
              <ellipse cx="250" cy="455" rx="150" ry="14" fill="#1f3a28" opacity="0.15" />
              <motion.g animate={reduce ? undefined : { y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
                <ellipse cx="250" cy="250" rx="100" ry="180" transform="rotate(40 250 250)" fill="none" stroke="url(#ring)" strokeWidth="46" />
                <ellipse cx="250" cy="250" rx="118" ry="198" transform="rotate(40 250 250)" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
              </motion.g>
              <path d={ORBIT} fill="none" stroke="#6f8a5f" strokeOpacity="0.5" />
              <circle r="11" fill="#2f4a33" cx={reduce ? 40 : 0} cy={reduce ? 340 : 0}>
                {!reduce && <animateMotion dur="10s" repeatCount="indefinite" path={ORBIT} />}
              </circle>
            </motion.svg>

            {CARDS.map(({ Icon, title, position }, i) => (
              <motion.div
                key={title}
                className={`absolute ${position}`}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.2, type: 'spring' }}
              >
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3.5 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}>
                  <Link to="/services" className="group flex items-center gap-3 rounded-2xl border border-white/70 bg-white/50 px-3 py-3 shadow-xl backdrop-blur-md transition hover:scale-105 hover:bg-white sm:px-5 sm:py-4">
                    <Icon aria-hidden="true" className="size-5 shrink-0 sm:size-7" />
                    <span className="max-w-24 text-xs font-bold leading-tight sm:max-w-28 sm:text-sm">{title}</span>
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}