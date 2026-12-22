// import { motion, MotionConfig } from 'framer-motion'
// import { ArrowRight, ChartNoAxesCombined, Lightbulb, Trophy } from 'lucide-react'
// import { Link } from 'react-router-dom'

// const highlights = [
//   { Icon: ChartNoAxesCombined, label: 'Data-driven approach' },
//   { Icon: Lightbulb, label: 'Creative team' },
//   { Icon: Trophy, label: 'Focused on results' },
// ]

// const btn = 'inline-flex items-center gap-2 rounded-full border border-[#2f4a33] px-7 py-3 text-sm font-semibold transition hover:-translate-y-1 hover:shadow-lg'

// const container = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } }
// const item = {
//   hidden: { opacity: 0, y: 30 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
// }

// export default function AboutHero({ image = 'https://images.pexels.com/photos/3182804/pexels-photo-3182804.jpeg?cs=tinysrgb&w=1260' }) {
//   return (
//     <MotionConfig reducedMotion="user">
//       <section className="overflow-hidden bg-[#dfe5d6] text-[#24402a]">
//         <div className="grid lg:h-[640px] lg:grid-cols-[46%_54%]">
//           <motion.div variants={container} initial="hidden" animate="show" className="self-center px-6 pb-16 pt-32 lg:pl-14 lg:pt-24">
//             <motion.p variants={item} className="inline-block rounded-full bg-[#c5cfb8] px-4 py-1 text-xs font-bold uppercase tracking-wider">
//               About us
//             </motion.p>
//             <motion.h1 variants={item} className="mt-4 font-serif text-4xl font-bold leading-[1.08] sm:text-4xl xl:text-5xl">
//               We’re the team that helps your business grow{' '}
//               <span className="relative inline-block">
//                 <em className="text-[#6f8a5f]">together</em>
//                 <motion.span
//                   className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-[#8fb57e]"
//                   initial={{ scaleX: 0 }}
//                   animate={{ scaleX: 1 }}
//                   transition={{ delay: 1.2, duration: 0.8 }}
//                 />
//               </span>
//             </motion.h1>
//             <motion.p variants={item} className="mt-5 max-w-md text-lg text-[#4b5a4e]">
//               Risezonic is a digital marketing agency in Delhi NCR. We combine strategy, creativity and technology to help businesses build a stronger online presence and achieve sustainable growth.
//             </motion.p>
//             <motion.div variants={item} className="mt-7 flex flex-wrap gap-4">
//               <Link to="/services" className={`${btn} group bg-[#2f4a33] !text-white hover:bg-[#1f3a28]`}>
//                 View Our Services
//                 <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
//               </Link>
//               <Link to="/contact" className={`${btn} hover:bg-white/60`}>Talk to Us</Link>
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
//               alt="Risezonic team working together on a laptop"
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




import { motion, MotionConfig } from 'framer-motion'
import { ArrowRight, ChartNoAxesCombined, Lightbulb, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'

const highlights = [
  { Icon: ChartNoAxesCombined, label: 'Data-driven approach' },
  { Icon: Lightbulb, label: 'Creative team' },
  { Icon: Trophy, label: 'Focused on results' },
]

// Apni office / team ki photos se badlo
const img = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?cs=tinysrgb&w=800`
const PHOTOS = [
  { src: img(3184291), size: 'h-44 sm:h-64 lg:h-[75%]' },
  { src: img(3182804), size: 'h-60 sm:h-80 lg:h-full' },
  { src: img(1181686), size: 'h-44 sm:h-64 lg:h-[75%]' },
]

const btn = 'inline-flex items-center gap-2 rounded-full border border-[#2f4a33] px-6 py-2.5 text-sm font-semibold transition hover:-translate-y-1 hover:shadow-lg'

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function AboutHero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="flex flex-col overflow-hidden bg-[#dfe5d6] px-5 pb-5 pt-28 text-center text-[#24402a] lg:h-svh lg:min-h-[640px]">
        <div className="mx-auto max-w-3xl">
          <motion.p {...fadeUp(0)} className="inline-block rounded-full bg-[#c5cfb8] px-4 py-1 text-xs font-bold uppercase tracking-wider">
            About us
          </motion.p>
          <motion.h1 {...fadeUp(0.1)} className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl xl:text-5xl">
            We’re the team that helps your business grow <em className="text-[#6f8a5f]">together</em>
          </motion.h1>
          <motion.p {...fadeUp(0.2)} className="mx-auto mt-3 max-w-xl text-[#4b5a4e]">
            Risezonic is a digital marketing agency in Delhi NCR. We combine strategy, creativity and technology to help businesses achieve sustainable growth.
          </motion.p>
          <motion.div {...fadeUp(0.3)} className="mt-5 flex flex-wrap justify-center gap-4">
            <Link to="/services" className={`${btn} group bg-[#2f4a33] !text-white hover:bg-[#1f3a28]`}>
              View Our Services
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/contact" className={`${btn} hover:bg-white/60`}>Talk to Us</Link>
          </motion.div>
        </div>

        {/* Photos: bachi hui height bharti hain */}
        <div className="mx-auto mt-6 flex w-full max-w-4xl items-end gap-3 sm:gap-5 lg:min-h-0 lg:flex-1">
          {PHOTOS.map(({ src, size }, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4 + i * 0.15, ease: 'easeOut' }}
              className={`flex-1 overflow-hidden rounded-t-[999px] ${size}`}
            >
              <img src={src} alt="Team at work" className="size-full object-cover transition duration-700 hover:scale-110" />
            </motion.div>
          ))}
        </div>

        <ul className="relative mx-auto flex w-full max-w-4xl flex-col gap-2 rounded-b-2xl bg-[#3a5237] px-6 py-3 text-white sm:flex-row sm:justify-around">
          {highlights.map(({ Icon, label }) => (
            <li key={label} className="flex items-center justify-center gap-3 text-sm font-semibold">
              <Icon aria-hidden="true" className="size-5" /> {label}
            </li>
          ))}
        </ul>
      </section>
    </MotionConfig>
  )
}