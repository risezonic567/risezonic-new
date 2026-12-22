import { useState } from 'react'
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'

// Apni asli details yahan daalo
const EMAIL = 'hello@risezonic.com'
const PHONE = '+91 98765 43210'
const ADDRESS = 'RZ11/D, Upper Ground Floor Opp. Palam Metro Station Gate No 3, Palam Dwarka Road, Delhi, 110045'
// web3forms.com se free access key lo
const ACCESS_KEY = 'YOUR_ACCESS_KEY'
const MAP_QUERY = encodeURIComponent(ADDRESS)

const info = [
  { Icon: Mail, title: 'Email Us', text: EMAIL, href: `mailto:${EMAIL}` },
  { Icon: Phone, title: 'Call Us', text: PHONE, href: `tel:${PHONE.replace(/\s/g, '')}` },
  { Icon: MapPin, title: 'Our Office', text: ADDRESS },
  { Icon: Clock, title: 'Business Hours', text: 'Mon – Fri: 9:00 AM – 6:00 PM (GMT +5:30)' },
]

const field = 'mt-2 w-full rounded-xl border border-[#d5d9cc] bg-transparent px-4 py-2.5 text-sm font-normal outline-none focus:border-[#2f4a33] focus:ring-2 focus:ring-[#2f4a33]/20'
const pill = 'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5'

export default function ContactSection({ officeImage = '/office.jpg' }) {
  const [status, setStatus] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const data = new FormData(form)
      data.append('access_key', ACCESS_KEY)
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      if (!(await res.json()).success) throw new Error()
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="bg-[#f8f8f2] px-4 py-6 text-[#1f3523] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {info.map(({ Icon, title, text, href }) => (
            <li key={title} className="flex items-center gap-4 rounded-2xl border border-[#e0e2d8] p-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#dfe5d6]">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold">{title}</h3>
                {href ? <a href={href} className="break-words text-sm hover:underline">{text}</a> : <p className="text-sm">{text}</p>}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid gap-3 lg:grid-cols-[58fr_42fr]">
          <div id="contact-form" className="scroll-mt-24 overflow-hidden rounded-2xl border border-[#e0e2d8]">
            <div className="relative overflow-hidden bg-[#263d29] px-8 pb-9 pt-6 text-white">
              <span aria-hidden="true" className="absolute -right-24 top-6 size-80 rounded-full bg-white/5" />
              <p className="text-xs font-semibold uppercase tracking-widest">Send us a message</p>
              <h2 className="mt-3 max-w-sm font-serif text-3xl leading-tight sm:text-4xl">Let’s Build Something Great Together</h2>
              <p className="mt-3 text-sm">Fill out the form below and we’ll get back to you as soon as possible.</p>
            </div>

            <form onSubmit={handleSubmit} className="relative -mt-4 grid gap-5 rounded-t-2xl bg-[#f8f8f2] p-8 text-sm font-semibold sm:grid-cols-2">
              <label>Full Name *<input name="name" required maxLength={100} autoComplete="name" placeholder="Enter your name" className={field} /></label>
              <label>Email Address *<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} /></label>
              <label className="sm:col-span-2">Subject *
                <select name="subject" required defaultValue="" className={`${field} `}>
                  <option value="" disabled>Select a subject</option>
                  {['SEO', 'Social Media Marketing', 'Google Ads', 'Website Development', 'Other'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <label className="sm:col-span-2">Your Message *<textarea name="message" required rows={3} maxLength={3000} placeholder="Tell us about your project..." className={field} /></label>
              <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" />
              <div className="sm:col-span-2">
                <button disabled={status === 'sending'} className={`${pill} bg-[#263d29] text-white disabled:opacity-60`}>
                  {status === 'sending' ? 'Sending...' : 'Send Message'} <ArrowRight aria-hidden="true" className="size-4" />
                </button>
                <p role="status" className="mt-3">
                  {status === 'sent' && 'Message sent. We will get back to you soon.'}
                  {status === 'error' && `Message not sent. Please email us at ${EMAIL}.`}
                </p>
              </div>
            </form>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-[#e0e2d8] bg-[#e9ece1]">
            <div className="relative">
              <img src={officeImage} alt="Office building" loading="lazy" className="h-52 w-full object-cover" />
              <svg aria-hidden="true" viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute -bottom-px h-9 w-full fill-[#e9ece1]">
                <path d="M0 22C80-8 190 18 270 34S370 30 400 14V40H0Z" />
              </svg>
            </div>
            <div className="flex flex-1 flex-col items-start px-8 pb-6 pt-2">
              <p className="rounded-full bg-[#cfd9c3] px-3 py-1 text-xs font-bold uppercase">Our office</p>
              <h2 className="mt-2 font-serif text-3xl">Visit Our Office</h2>
              <p className="mt-2 text-sm">We’d be happy to meet you in person. Here’s where you can find us.</p>
              <p className="mt-4 flex items-center gap-4 text-sm">
                <MapPin aria-hidden="true" className="size-6 shrink-0 text-[#5d7a4c]" />{ADDRESS}
              </p>
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`} target="_blank" rel="noreferrer" className={`${pill} mt-4 border border-[#2f4a33]`}>
                <MapPin aria-hidden="true" className="size-4" /> Get Directions <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <iframe title="Office location map" loading="lazy" src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`} className="mt-5 min-h-28 w-full flex-1 rounded-xl border border-[#d5d9cc]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}