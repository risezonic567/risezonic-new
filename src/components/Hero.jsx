// import { motion, useReducedMotion } from 'framer-motion'
// import { useRef } from 'react'
// import { ArrowRight, ArrowUpRight } from 'lucide-react'
// import ServiceMarquee from './ServiceMarquee.jsx'
// import HeroTileFloor from './HeroTileFloor.jsx'
// // import AboutSection from './AboutSection.jsx'

// export default function Hero() {
//   const sectionRef = useRef(null)
//   const reduceMotion = useReducedMotion()
//   const entrance = (delay) => reduceMotion ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.65, delay, ease: 'easeOut' } }

//   return (
//     <>
//     <section  ref={sectionRef} className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-base px-5 pb-6 pt-28 touch-pan-y sm:px-7 lg:px-8" id="top">
//       {/* <HeroTileFloor sectionRef={sectionRef} /> */}
//       <div aria-hidden="true" className="tile-floor-fade pointer-events-none absolute inset-x-0 top-0 z-[1]" />
//       <div aria-hidden="true" className="hero-text-scrim pointer-events-none absolute inset-0 z-[2]" />
//       <div className="relative z-10 mx-auto grid w-full max-w-screen-2xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
//         <div className="relative z-10 max-w-2xl py-6 lg:py-8">
//           <motion.p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-muted sm:mb-6" {...entrance(0.18)}>DIGITAL MARKETING AGENCY</motion.p>
//           <motion.h1 className="font-heading text-5xl font-bold leading-[1.06] tracking-[-0.065em] text-main sm:text-6xl lg:text-7xl" {...entrance(0.3)}>
//             Marketing that brings you customers, <span className="text-sage-soft">not just clicks.</span>
//           </motion.h1>
//           <motion.p className="hero-subtext mt-4 max-w-xl text-lg leading-7 sm:mt-6 sm:text-xl" {...entrance(0.44)}>
//             SEO, paid ads, social media and web development, built to bring you leads and sales.
//           </motion.p>
//           <motion.div className="mt-6 flex flex-wrap gap-3 sm:mt-8" {...entrance(0.58)}>
//             <a className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-sage px-6 text-sm font-bold text-cream shadow-lg shadow-black/20 transition hover:scale-[1.035] hover:brightness-110 active:scale-[.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage sm:w-auto" href="#services">
//               Book a free consultation <ArrowUpRight size={17} />
//             </a>
//             <a className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border-2 border-sage bg-base px-6 text-sm font-bold text-main transition hover:scale-[1.035] hover:bg-sage hover:text-cream active:scale-[.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage sm:w-auto" href="#work">
//               See our work <ArrowRight className="transition-transform group-hover:translate-x-1" size={17} />
//             </a>
//           </motion.div>
//         </div>
//         <ServiceMarquee />
//       </div>
//       <div className="mx-auto mt-5 h-px w-full max-w-screen-2xl bg-soft sm:mt-7" />
//     </section>
  
//     </>
//   )
// }


import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroDashboard  from '../components/HeroDashboard.jsx'
import HeroTileFloor from './HeroTileFloor.jsx'

// Tile floor background on/off yahin se karo
const SHOW_TILE_FLOOR = true

export default function Hero() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const entrance = (delay) =>
    reduceMotion
      ? {}
      : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.65, delay, ease: 'easeOut' } }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-base px-5 pb-16 pt-28 touch-pan-y sm:px-7 lg:px-8"
    >
      {SHOW_TILE_FLOOR && <HeroTileFloor sectionRef={sectionRef} />}
      <div aria-hidden="true" className="tile-floor-fade pointer-events-none absolute inset-x-0 top-0 z-[1]" />
      <div aria-hidden="true" className="hero-text-scrim pointer-events-none absolute inset-0 z-[2]" />

      <div className="relative z-10 mx-auto grid w-full max-w-screen-2xl grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative z-10 max-w-2xl py-6 lg:py-8">
          <motion.p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted sm:mb-6" {...entrance(0.18)}>
            Digital marketing agency
          </motion.p>

          <motion.h1
            className="font-heading text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-main sm:text-4xl lg:text-6xl"
            {...entrance(0.3)}
          >
            Marketing that brings you customers, <span className="text-sage-soft">not just clicks.</span>
          </motion.h1>

          <motion.p className="hero-subtext mt-4 max-w-xl text-lg leading-7 sm:mt-6 sm:text-xl" {...entrance(0.44)}>
            SEO, paid ads, social media and web development, built to bring you leads and sales.
          </motion.p>

          <motion.div className="mt-6 flex flex-wrap gap-3 sm:mt-8" {...entrance(0.58)}>
            <Link
              to="/contact"
              className="hero-btn-primary inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full px-6 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-soft sm:w-auto"
            >
              Book a free consultation <ArrowUpRight size={17} />
            </Link>
            <Link
              to="/work"
              className="hero-btn-secondary group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full px-6 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-soft sm:w-auto"
            >
              See our work <ArrowRight className="transition-transform group-hover:translate-x-1" size={17} />
            </Link>
          </motion.div>
        </div>

        <HeroDashboard  />
      </div>

      <div className="mx-auto mt-5 h-px w-full max-w-screen-2xl bg-soft sm:mt-7" />
    </section>
  )
}