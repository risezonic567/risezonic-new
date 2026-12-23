
const links = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Blog', path: '/blog' },
  { label: 'About Us', path: '/about' },
  { label: 'Packages', path: '/packages' },
]

const socials = [
  { label: 'Facebook', path: 'https://www.facebook.com/risezonicofficial' },
  { label: 'Instagram', path: 'https://www.instagram.com/risezonicofficial/' },
  { label: 'LinkedIn', path: 'https://www.linkedin.com/company/risezonic' },
  { label: 'YouTube', path: 'https://www.youtube.com/@risezonic' },
  { label: 'Twitter', path: 'https://twitter.com/risezonicLLP' }
]

const certificates = [
  { name: 'Google Partner', image: '/certificates/google certificate1.webp' },
  { name: 'MSME Registered', image: '/certificates/miiscertificate.webp' },
  { name: 'ISO 9001 Certified', image: '/certificates/iso9001.webp' },
]

const offices = [
  { name: 'Delhi Office', bg: 'bg-[#ecebe5]', address: 'RZ11/D, Upper Ground Floor, Opp. Palam Metro Station Gate No 3, Palam Dwarka Road, Delhi 110045' },
  { name: 'Gurugram Office', bg: 'bg-[#b5c6a4]', address: '7th Floor, Gate No 3 & 4, Ambience Island, DLF Phase 3, NH-8, Gurugram, Haryana 122002' },
]

const title = 'mb-5 text-lg font-semibold text-[#cfdcc0] font-heading'

export default function FooterNew() {
  return (
    <footer className="relative overflow-hidden bg-[#22321f] text-[#ecede8]">
      <svg aria-hidden="true" viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-36 w-full fill-black/10">
        <path d="M0 90C240 20 480 40 720 70s480 30 720-40v130H0Z" />
      </svg>

      <div className="relative mx-auto max-w-[1200px] px-6 pt-12">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-[#86a070] px-9 py-6">
          <h2 className="font-heading text-3xl font-bold text-[#1e2f1a]">Ready to get more customers?</h2>
          <a href="/contact" className="rounded-full border px-7 py-4 font-semibold text-[#1e2f1a] ">Get free audit →</a>
        </div>

        <div className="mt-11 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_.9fr_1.2fr_1.2fr]">
          <div>
            <img src="/logo.png" alt="Risezonic" className="h-12 w-auto" />
            <p className="mt-5 max-w-[280px] text-[15px] leading-6 text-[#dfe4da]">SEO, paid ads, social media and web development, built to bring you leads and sales.</p>
            <div className="mt-5 flex max-w-[280px] flex-wrap gap-2">
              {socials.map(({ label, path }) => (
                <a key={path} href={path} className="rounded-full border border-white/20 px-4 py-2.5 text-[13px] hover:border-[#b5c6a4] hover:text-[#b5c6a4]">{label}</a>
              ))}
            </div>
          </div>

          <div>
            <h3 className={title}>Quick links</h3>
            <ul className="space-y-3 text-[15px]">
              {links.map(({ label, path }) => (
                <li key={path}><a href={path} className="hover:text-[#b5c6a4]">{label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={title}>Certifications</h3>
            <div className="grid max-w-[250px] grid-cols-2 gap-2">
              {certificates.map(({ name, image }) => (
                <div key={name} className="rounded-xl border border-white/10 bg-white/5 p-2">
                  <div className="flex h-24 items-center justify-center rounded-lg bg-white p-1.5">
                    <img src={image} alt={name} className="h-full w-full object-contain" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {offices.map(({ name, bg, address }) => (
              <address key={name} className={`rounded-2xl p-4 text-sm not-italic leading-6 text-[#1e2f1a] ${bg}`}>
                <strong className="font-heading text-base">{name}</strong>
                <p>{address}</p>
              </address>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-white/20 py-6 pb-16 text-[13px]">
          <span>© 2026 Risezonic. All rights reserved.</span>
          <div className="flex gap-6 lg:pr-20">
            <a href="/privacy-policy" className="underline">Privacy Policy</a>
            <a href="/terms-condition" className="underline">Terms &amp; Conditions</a>
            <a href="/sitemap" className="underline">SiteMap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}