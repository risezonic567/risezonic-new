// import { motion, MotionConfig } from 'framer-motion'
// import { ArrowRight, Layers, MessageCircle, SlidersHorizontal } from 'lucide-react'
// import { Link } from 'react-router-dom'

// const highlights = [
//   { Icon: Layers, label: 'Plans for every stage' },
//   { Icon: SlidersHorizontal, label: 'Custom packages' },
//   { Icon: MessageCircle, label: 'Quick WhatsApp support' },
// ]

// const btn = 'inline-flex items-center gap-2 rounded-full border border-[#2f4a33] px-7 py-3 text-sm font-semibold transition hover:-translate-y-1 hover:shadow-lg'

// const container = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } }
// const item = {
//   hidden: { opacity: 0, y: 30 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
// }

// export default function PackageHero({ image = 'https://images.pexels.com/photos/3182804/pexels-photo-3182804.jpeg?cs=tinysrgb&w=1260' }) {
//   return (
//     <MotionConfig reducedMotion="user">
//       <section className="overflow-hidden bg-[#dfe5d6] text-[#24402a]">
//         <div className="grid lg:h-[640px] lg:grid-cols-[46%_54%]">
//           <motion.div variants={container} initial="hidden" animate="show" className="self-center px-6 pb-16 pt-32 lg:pl-14 lg:pt-24">
//             <motion.p variants={item} className="inline-block rounded-full bg-[#c5cfb8] px-4 py-1 text-xs font-bold uppercase tracking-wider">
//               Our packages
//             </motion.p>
//             <motion.h1 variants={item} className="mt-4 font-serif text-4xl font-bold leading-[1.08] sm:text-5xl xl:text-6xl">
//               Flexible packages for every{' '}
//               <span className="relative inline-block">
//                 <em className="text-[#6f8a5f]">business</em>
//                 <motion.span
//                   className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-[#8fb57e]"
//                   initial={{ scaleX: 0 }}
//                   animate={{ scaleX: 1 }}
//                   transition={{ delay: 1.2, duration: 0.8 }}
//                 />
//               </span>
//             </motion.h1>
//             <motion.p variants={item} className="mt-5 max-w-md text-lg text-[#4b5a4e]">
//               Choose a plan that fits your goals, from SEO and social media to paid ads and automation.
//             </motion.p>
//             <motion.div variants={item} className="mt-7 flex flex-wrap gap-4">
//               <a href="#plans" className={`${btn} group bg-[#2f4a33] !text-white hover:bg-[#1f3a28]`}>
//                 View Packages
//                 <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
//               </a>
//               <Link to="/contact" className={`${btn} hover:bg-white/60`}>Get a Custom Plan</Link>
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
//               alt="Team discussing a plan on a laptop"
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
import { ArrowRight, Layers, MessageCircle, SlidersHorizontal } from 'lucide-react'
import { Link } from 'react-router-dom'

const highlights = [
  { Icon: Layers, label: 'Plans for every stage' },
  { Icon: SlidersHorizontal, label: 'Custom packages' },
  { Icon: MessageCircle, label: 'Quick WhatsApp support' },
]

const btn = 'inline-flex items-center gap-2 rounded-full border border-[#2f4a33] px-7 py-3 text-sm font-semibold transition hover:-translate-y-1 hover:shadow-lg'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = {
  hidden: { opacity: 0, y: 25 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function PackageHero() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-[#dfe5d6] px-5 pb-10 pt-32 text-center text-[#24402a]">
        {/* Ghoomte rings */}
        {['-left-24 top-16 size-72', '-right-20 -top-10 size-80'].map((position, i) => (
          <motion.span
            key={position}
            aria-hidden="true"
            className={`absolute rounded-full border-2 border-dashed border-[#6f8a5f]/30 ${position}`}
            animate={{ rotate: i ? -360 : 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          />
        ))}

        <motion.div variants={container} initial="hidden" animate="show" className="relative mx-auto max-w-3xl">
          <motion.p variants={item} className="inline-block rounded-full bg-[#c5cfb8] px-4 py-1 text-xs font-bold uppercase tracking-wider">
            Our packages
          </motion.p>
          <motion.h1 variants={item} className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">
            Flexible packages for every <em className="text-[#6f8a5f]">business</em>
          </motion.h1>
          <motion.p variants={item} className="mx-auto mt-4 max-w-xl text-lg text-[#4b5a4e]">
            Choose a plan that fits your goals, from SEO and social media to paid ads and automation.
          </motion.p>
          <motion.div variants={item} className="mt-7 flex flex-wrap justify-center gap-4">
            <a href="#plans" className={`${btn} group bg-[#2f4a33] !text-white hover:bg-[#1f3a28]`}>
              View Packages
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link to="/contact" className={`${btn} hover:bg-white/60`}>Get a Custom Plan</Link>
          </motion.div>
          <motion.ul variants={item} className="mt-8 flex flex-wrap justify-center gap-3">
            {highlights.map(({ Icon, label }) => (
              <li key={label} className="flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-semibold">
                <Icon aria-hidden="true" className="size-4" /> {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </section>
    </MotionConfig>
  )
}