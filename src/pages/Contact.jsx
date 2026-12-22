// import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
// import { Link } from 'react-router-dom'
// import useReveal from '../hooks/useReveal.js'
// import FaqSection from '../components/FaqSection.jsx'
// import QuoteSection from '../components/QuoteSection.jsx'
// import { faqs } from '../data/FaqData.js'

// // Sab details yahin se badlo. Ye placeholders hain, apni asli details daalo
// const SITE = {
//   phone: '+91 98765 43210',
//   phoneHref: 'tel:+919876543210',
//   whatsapp: 'https://wa.me/919876543210',
//   email: 'hello@risezonic.com',
//   address: 'Your office address, New Delhi, India',
//   hours: 'Mon - Sat, 10:00 AM - 7:00 PM',
//   // Google Maps > Share > Embed a map > src="..." wala link yahan paste karo
//   mapSrc: '',
//   socials: [
//     { label: 'Instagram', href: '#' },
//     { label: 'LinkedIn', href: '#' },
//     { label: 'Facebook', href: '#' },
//     { label: 'YouTube', href: '#' },
//   ],
// }

// const infoCards = [
//   { Icon: Phone, title: 'Call us', text: SITE.phone, href: SITE.phoneHref },
//   { Icon: Mail, title: 'Email us', text: SITE.email, href: `mailto:${SITE.email}` },
//   { Icon: MapPin, title: 'Visit us', text: SITE.address },
//   { Icon: Clock, title: 'Working hours', text: SITE.hours },
// ]

// const reveal =
//   'motion-safe:opacity-0 motion-safe:translate-y-6 motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-out data-[visible]:opacity-100 data-[visible]:translate-y-0'

// export default function Contact() {
//   const rootRef = useReveal()

//   return (
//     <div ref={rootRef}>
//       {/* Banner */}
//       <section
//         aria-labelledby="contact-heading"
//         className="relative overflow-hidden bg-[#16211a] px-5 pb-28 pt-40 text-center text-white sm:px-8 lg:pb-36"
//       >
//         <div className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-[#3f5a45]/30 blur-3xl" aria-hidden="true" />
//         <div className="pointer-events-none absolute -bottom-28 -right-20 size-80 rounded-full bg-[#3f5a45]/25 blur-3xl" aria-hidden="true" />

//         <div data-reveal className={`relative mx-auto max-w-3xl ${reveal}`}>
//           <nav aria-label="Breadcrumb" className="text-sm text-white/60">
//             <Link to="/" className="transition-colors hover:text-white">Home</Link>
//             <span className="mx-2" aria-hidden="true">/</span>
//             <span className="text-sage-soft">Contact</span>
//           </nav>
//           <div className="mt-6 flex items-center justify-center gap-4">
//             <span className="block h-px w-12 bg-white/25 sm:w-[60px]" aria-hidden="true" />
//             <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage-soft">Contact us</span>
//             <span className="block h-px w-12 bg-white/25 sm:w-[60px]" aria-hidden="true" />
//           </div>
//           <h1 id="contact-heading" className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
//             Let&apos;s grow your business together
//           </h1>
//           <p className="mt-5 text-base text-white/70 sm:text-lg">
//             Tell us about your goals and we&apos;ll reply within one working day with a plan, not a sales pitch.
//           </p>
//         </div>
//       </section>

//       {/* Info cards: banner ke upar overlap */}
//       <section className="relative z-10 -mt-16 px-5 sm:px-8 lg:-mt-20" aria-label="Contact details">
//         <ul className="mx-auto grid max-w-[1200px] list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
//           {infoCards.map(({ Icon, title, text, href }, i) => {
//             const body = (
//               <>
//                 <span className="grid size-14 place-items-center rounded-full bg-[#16211a] text-yellow-400">
//                   <Icon size={24} strokeWidth={1.8} />
//                 </span>
//                 <h2 className="mt-4 text-lg font-bold text-[#16211a]">{title}</h2>
//                 <p className="mt-1 break-words text-sm leading-relaxed text-[#16211a]/70">{text}</p>
//               </>
//             )
//             const cls =
//               'flex h-full flex-col items-center rounded-3xl border border-[#16211a]/10 bg-[#f8f5ec] p-7 text-center shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-1'
//             return (
//               <li key={title} data-reveal className={reveal} style={{ transitionDelay: `${i * 80}ms` }}>
//                 {href ? (
//                   <a href={href} className={`${cls} outline-none focus-visible:ring-2 focus-visible:ring-[#16211a]/40`}>
//                     {body}
//                   </a>
//                 ) : (
//                   <div className={cls}>{body}</div>
//                 )}
//               </li>
//             )
//           })}
//         </ul>
//       </section>

//       {/* Tumhara QuoteSection: full width, apne heading ke saath */}
//       <QuoteSection />

//       {/* Quick connect strip */}
//       {/* Quick connect strip */}
//       <section className="bg-[#f8f5ec] px-5 pb-12 pt-4 text-[#1f3d2b] sm:px-8 lg:pb-16" aria-label="Quick contact">
//         <div
//           data-reveal
//           className={`mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 rounded-[2rem] bg-[#16211a] px-6 py-8 text-white sm:px-10 lg:flex-row ${reveal}`}
//         >
//           <div className="text-center lg:text-left">
//             <h2 className="text-xl font-bold sm:text-2xl">Prefer a quick chat?</h2>
//             <p className="mt-1 text-sm text-white/70">Free consultation, reply within one working day.</p>
//           </div>

//           <div className="flex flex-wrap items-center justify-center gap-3">
//             <a
//               href={SITE.whatsapp}
//               target="_blank"
//               rel="noopener noreferrer"
//               style={{ color: '#16211a' }}
//               className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold transition hover:scale-[1.03] active:scale-[.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
//             >
//               <MessageCircle size={18} /> WhatsApp
//             </a>
//             <a
//               href={SITE.phoneHref}
//               style={{ color: '#fff' }}
//               className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-white/40 px-6 text-sm font-bold transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
//             >
//               <Phone size={18} /> Call now
//             </a>
//           </div>

//           <ul className="flex list-none flex-wrap justify-center gap-2 p-0">
//             {SITE.socials.map((s) => (
//               <li key={s.label}>
//                 <a
//                   href={s.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   style={{ color: '#fff' }}
//                   className="inline-block rounded-full border border-white/20 px-4 py-2 text-sm font-medium transition-colors hover:bg-white/10"
//                 >
//                   {s.label}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       {/* Map */}
//       {SITE.mapSrc && (
//         <section className="bg-[#f8f5ec] px-5 pb-20 sm:px-8 lg:pb-28" aria-label="Our location">
//           <div data-reveal className={`mx-auto max-w-[1200px] overflow-hidden rounded-[2rem] border border-[#1f3d2b]/10 shadow-lg shadow-black/10 ${reveal}`}>
//             <iframe
//               title="Risezonic office location"
//               src={SITE.mapSrc}
//               width="600"
//               height="420"
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//               className="block h-[320px] w-full border-0 sm:h-[420px]"
//               allowFullScreen
//             />
//           </div>
//         </section>
//       )}

//       <FaqSection {...faqs.home} />
//     </div>
//   )
// }


import React from 'react'
import FaqSection from '../components/FaqSection.jsx'
import { faqs } from '../data/FaqData.js'
import ContactHero from '../components/ContactHero.jsx'
import ContactSection from '../components/ContactSection.jsx'


export default function Contact() {
  return (
    <div>
    <ContactHero />
    <ContactSection/>
    <FaqSection {...faqs.home} />
    </div>
  )
}
