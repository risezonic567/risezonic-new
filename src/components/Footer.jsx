// import { ChevronRight, MapPin } from 'lucide-react'

// const links = ['Home', 'About Us', 'Services', 'Blogs', 'Packages', 'Privacy Policy', 'Term & Condition']

// // Ye images public/certificates/ folder mein rakho
// const certificates = [
//   { src: '/certificates/google-partner.png', alt: 'Google Partner' },
//   { src: '/certificates/msme.png', alt: 'MSME' },
//   { src: '/certificates/iso-9001.png', alt: 'ISO 9001 Certified' },
// ]

// const offices = [
//   { name: 'Delhi Office', address: 'RZ11/D, Upper Ground Floor Opp. Palam Metro Station Gate No 3, Palam Dwarka Road, Delhi, 110045' },
//   { name: 'Gurugram Office', address: '07th Floor, Gate No 3 & 4, Ambience Island, DLF Phase 3, NH-8, Gurugram, Haryana 122002' },
// ]

// const socials = [
//   { name: 'Facebook', path: <path fill="currentColor" d="M14 22v-8h3l.5-4H14V8c0-1.1.4-2 2-2h2V2.3C17.500 2.200 16.300 2 15 2c-3 0-5 1.800-5 5.200V10H7v4h3v8z" /> },
//   { name: 'Instagram', path: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.500 6.500h.01" strokeLinecap="round" /></g> },
//   { name: 'LinkedIn', path: <path fill="currentColor" d="M4 9h4v12H4zM6 3a2.200 2.200 0 1 1 0 4.400A2.200 2.200 0 0 1 6 3zm4 6h3.800v1.700C14.400 9.600 15.700 8.700 17.500 8.700c3 0 3.500 2 3.500 4.600V21h-4v-6.800c0-1.300 0-2.700-1.700-2.700S14 12.800 14 14.200V21h-4z" /> },
//   { name: 'YouTube', path: <path fill="currentColor" fillRule="evenodd" d="M2 8c0-2 1-3 3-3h14c2 0 3 1 3 3v8c0 2-1 3-3 3H5c-2 0-3-1-3-3zm8 1v6l5-3z" /> },
// ]

// function Heading({ children, dark }) {
//   return (
//     <div className="mb-6">
//       <h3 className={`text-xl font-bold ${dark ? 'text-[#14240f]' : 'text-white'}`}>{children}</h3>
//       <span className="mt-2 block h-[3px] w-14 bg-[#8fb57e]" />
//     </div>
//   )
// }

// export default function Footer() {
//   return (
//     <footer className="relative overflow-hidden bg-[#2d3f2b] text-white">
//       <div className="relative">
//         {/* Wave background (sirf desktop) */}
//         <svg aria-hidden="true" className="absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 2032 648" preserveAspectRatio="none">
//           <path fill="#263824" d="M2032 55C1890 110 1810 230 1700 330C1600 430 1500 520 1420 648H2032Z" />
//           <path fill="#6f8f63" d="M0 0H1062C960 80 915 150 890 260C860 420 825 540 750 648H0Z" />
//           <path fill="#c3d0b9" d="M0 0H1032C940 75 898 150 874 255C845 400 795 550 690 648H0Z" />
//           <path fill="#a9bc9e" d="M0 530C110 590 200 640 330 648H0Z" />
//         </svg>

//         <div className="relative grid sm:grid-cols-2 lg:grid-cols-[24.2%_23.6%_23.3%_1fr] lg:py-20 lg:pl-[4.2%] lg:pr-[3.4%]">
//           {/* Brand */}
//           <div className="bg-[#c3d0b9] p-6 text-[#1f331c] lg:bg-transparent lg:p-0 lg:pr-10">
//             {/* Apna logo yahan lagao */}
//             <img src="/logo-footer.png" alt="Risezonic" className="h-16 w-auto" />
//             <p className="mt-6 text-[15px] leading-7">
//               We help businesses grow digitally with innovative web development, branding, SEO, and digital marketing solutions that deliver real results.
//             </p>
//             <span className="mt-7 block h-[3px] w-20 bg-[#8fb57e]" />
//             <div className="mt-8 flex gap-4">
//               {socials.map(({ name, path }) => (
//                 <a key={name} href="#" aria-label={name} className="grid size-11 place-items-center rounded-full bg-[#3f5a38] text-white transition hover:bg-[#6f9561]">
//                   <svg viewBox="0 0 24 24" className="size-5">{path}</svg>
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div className="bg-[#c3d0b9] p-6 text-[#1f331c] lg:border-l lg:border-[#8a9d80] lg:bg-transparent lg:py-0 lg:pl-11">
//             <Heading dark>Quick Links</Heading>
//             <ul className="space-y-4">
//               {links.map((link) => (
//                 <li key={link}>
//                   <a href="#" className="group flex items-center gap-4 text-base hover:text-[#4f7a42]">
//                     <ChevronRight size={18} className="text-[#4f7a42] transition group-hover:translate-x-1" />
//                     {link}
//                   </a>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Certificates */}
//           <div className="p-6 lg:p-0 lg:pl-8">
//             <Heading>Certificates</Heading>
//             <div className="grid max-w-[390px] grid-cols-2 gap-x-7 gap-y-10">
//               {certificates.map(({ src, alt }) => (
//                 <div key={alt} className="grid aspect-[6/5] place-items-center rounded-xl bg-[#f7f7f5] p-3">
//                   <img src={src} alt={alt} className="max-h-full max-w-full object-contain" />
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Contact */}
//           <div className="p-6 lg:p-0">
//             <Heading>Contact Us</Heading>
//             <div className="space-y-6">
//               {offices.map(({ name, address }) => (
//                 <address key={name} className="flex gap-4 rounded-xl border border-white/20 bg-white/10 p-5 not-italic">
//                   <MapPin size={34} className="shrink-0 text-[#a9c99a]" />
//                   <div>
//                     <h4 className="font-bold">{name}</h4>
//                     <p className="mt-2 text-sm leading-7 text-white/90">{address}</p>
//                   </div>
//                 </address>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Bottom bar (right padding WhatsApp button ke liye) */}
//       <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-[#8fb57e] bg-[#34482f] px-6 py-8 lg:pl-[3.2%] lg:pr-36">
//         <p>© 2026 Risezonic. All rights reserved.</p>
//         <div className="flex divide-x divide-white/30">
//           {['Twitter', 'AI Risezonic', 'Privacy Policy'].map((item) => (
//             <a key={item} href="#" className="px-6 first:pl-0 last:pr-0 hover:text-[#a9c99a]">{item}</a>
//           ))}
//         </div>
//       </div>
//     </footer>
//   )
// }



const tiles = ['#7f9c6c', '#e8a15c', '#63a193', '#d9d27a', '#c9786a', '#b5c6a4']
const links = ['Home', 'Services', 'Work', 'Process', 'Blog', 'About Us', 'Packages']
const socials = ['Facebook', 'Instagram', 'LinkedIn', 'YouTube', 'Twitter']
const certificates = ['Google Partner', 'MSME Registered', 'ISO 9001 Certified']
const offices = [
  { name: 'Delhi Office', bg: 'bg-[#ecede8]', address: 'RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road, Delhi 110045' },
  { name: 'Gurugram Office', bg: 'bg-[#b5c6a4]', address: '7th Floor, Gate No 3 & 4, Ambience Island, DLF Phase 3, NH-8, Gurugram, Haryana 122002' },
]

const title = 'mb-4 text-lg font-semibold text-[#b5c6a4] font-heading'

export default function FooterNew() {
  return (
    <footer className="bg-[#2b3826]/10 text-[#ecede8]">
      <div aria-hidden="true" className="flex gap-1">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} className="h-3.5 flex-1 rounded" style={{ background: tiles[i % tiles.length] }} />
        ))}
      </div>

      <div className="mx-auto max-w-[1200px] px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-[#7f9c6c]/10 px-9 py-8 text-[#dce8d7]">
          <h2 className="font-heading text-3xl font-bold">Ready to get more customers?</h2>
          <a href="#" className="rounded-full hover:text-[#ecede8]/10 border   px-7 py-4 font-semibold text-[#243020]">Get free audit ↗</a>
        </div>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_.8fr_1fr_1.3fr]">
          <div>
            <img src="/logo.png" alt="Risezonic" className="h-12 w-auto" />
            <span className="mt-6 block h-[3px] w-14 rounded bg-[#8fb57e]" />
            <p className="mt-4 text-[15px] leading-7 text-[#cfd6c8]">We help businesses grow digitally with innovative web development, branding, SEO, and digital marketing solutions that deliver real results.</p>
            <p className="mt-4 text-[15px] leading-7 text-[#cfd6c8]">SEO, paid ads, social media and web development, built to bring you leads and sales.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {socials.map((item) => (
                <a key={item} href="#" className="rounded-full border border-[#62735a] px-4 py-3 text-[13px] hover:text-[#b5c6a4]">{item}</a>
              ))}
            </div>
          </div>

          <div>
            <h3 className={title}>Quick links</h3>
            <ul className="space-y-3 text-[15px]">
              {links.map((item) => (
                <li key={item}><a href="#" className="hover:text-[#b5c6a4]">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={title}>Certificates</h3>
            <div className="space-y-3">
              {certificates.map((item) => (
                <div key={item} className="rounded-2xl border border-[#62735a] px-5 py-4 font-semibold">{item}</div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {offices.map(({ name, bg, address }) => (
              <address key={name} className={`rounded-2xl p-5 text-sm not-italic leading-6 text-[#243020] ${bg}`}>
                <strong className="font-heading text-base">{name}</strong>
                <p>{address}</p>
              </address>
            ))}
          </div>
        </div>
      </div>

      {/* White line */}
      <div aria-hidden="true" className="h-px w-full bg-white/70" />

      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-6 py-6 pr-24 text-[13px]">
        <span>© 2026 Risezonic. All rights reserved.</span>
        <div className="flex gap-6">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  )
}