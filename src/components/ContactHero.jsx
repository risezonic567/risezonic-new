// import { motion, MotionConfig } from 'framer-motion'
// import { ArrowRight, MapPin, MessageCircle, PhoneCall } from 'lucide-react'

// // Apna phone number yahan daalo
// const PHONE = '+91XXXXXXXXXX'

// const highlights = [
//   { Icon: PhoneCall, label: 'Talk to our team' },
//   { Icon: MessageCircle, label: 'Discuss your goals' },
//   { Icon: MapPin, label: 'Based in Delhi' },
// ]

// const btn = 'inline-flex items-center gap-2 rounded-full border border-[#2f4a33] px-7 py-3 text-sm font-semibold transition hover:-translate-y-1 hover:shadow-lg'

// const container = { hidden: {}, show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } } }
// const item = {
//   hidden: { opacity: 0, y: 30 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
// }

// export default function ContactHero({ image = 'https://images.pexels.com/photos/3182804/pexels-photo-3182804.jpeg?cs=tinysrgb&w=1260' }) {
//   return (
//     <MotionConfig reducedMotion="user">
//       <section className="overflow-hidden bg-[#dfe5d6] text-[#24402a]">
//         <div className="grid lg:h-[640px] lg:grid-cols-[46%_54%]">
//           <motion.div variants={container} initial="hidden" animate="show" className="self-center px-6 pb-16 pt-32 lg:pl-14 lg:pt-24">
//             <motion.p variants={item} className="inline-block rounded-full bg-[#c5cfb8] px-4 py-1 text-xs font-bold uppercase tracking-wider">
//               Contact us
//             </motion.p>
//             <motion.h1 variants={item} className="mt-4 font-serif text-4xl font-bold leading-[1.08] sm:text-5xl xl:text-6xl">
//               Contact our digital marketing team in Delhi and let’s{' '}
//               <span className="relative inline-block">
//                 <em className="text-[#6f8a5f]">talk</em>
//                 <motion.span
//                   className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-[#8fb57e]"
//                   initial={{ scaleX: 0 }}
//                   animate={{ scaleX: 1 }}
//                   transition={{ delay: 1.2, duration: 0.8 }}
//                 />
//               </span>
//             </motion.h1>
//             <motion.p variants={item} className="mt-5 max-w-md text-lg text-[#4b5a4e]">
//               Tell us about your business and goals. Whether you need SEO, social media, ads or a new website, we’re here to help you plan the next step.
//             </motion.p>
//             <motion.div variants={item} className="mt-7 flex flex-wrap gap-4">
//               <a href="#contact-form" className={`${btn} group bg-[#2f4a33] !text-white hover:bg-[#1f3a28]`}>
//                 Send an Enquiry
//                 <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
//               </a>
//               <a href={`tel:${PHONE}`} className={`${btn} hover:bg-white/60`}>Call Us</a>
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
//               alt="People discussing work around a laptop"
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
                  className="group flex items-center gap-4 rounded-2xl bg-white p-5 transition duration-300 hover:-translate-x-2 hover:bg-[#2f4a33] hover:text-white hover:shadow-lg"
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