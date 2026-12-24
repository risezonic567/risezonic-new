import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Globe, Handshake, Loader2, Mail, MessageSquare, Phone, ShieldCheck, User, Zap } from 'lucide-react'

const ENDPOINT = 'https://api.web3forms.com/submit'
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

const TRUST = [
  { Icon: Zap, top: 'Quick', bottom: 'Response' },
  { Icon: ShieldCheck, top: '100%', bottom: 'Confidential' },
  { Icon: Handshake, top: 'Personalized', bottom: 'Solution' },
]

const INPUT =
  'w-full rounded-2xl border border-[#d5dfc9] bg-[#fbfcf8] pl-12 pr-4 text-base text-[#1f3a28] shadow-sm outline-none transition placeholder:text-[#7b8a7e] focus:border-[#4f7a52] focus:ring-4 focus:ring-[#4f7a52]/20'

function Reveal({ show, from = 'y', index = 0, className = '', children }) {
  const hidden = from === 'left' ? '-translate-x-8' : from === 'right' ? 'translate-x-8' : 'translate-y-6'
  return (
    <div
      style={{ transitionDelay: `${index * 90}ms` }}
      className={`transition duration-700 ease-out motion-reduce:transition-none ${show ? 'translate-x-0 translate-y-0 opacity-100' : `${hidden} opacity-0`
        } ${className}`}
    >
      {children}
    </div>
  )
}

function Field({ id, label, Icon, tall = false, children }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Icon
        aria-hidden="true"
        className={`pointer-events-none absolute left-4 size-5 text-[#3f5239] ${tall ? 'top-4' : 'top-1/2 -translate-y-1/2'}`}
      />
      {children}
    </div>
  )
}

export default function QuoteSection() {
  const rootRef = useRef(null)
  const formRef = useRef(null)
  const [show, setShow] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [errorText, setErrorText] = useState('')

  useEffect(() => {
    const el = rootRef.current
    if (!el) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) {
      setShow(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return

    if (!ACCESS_KEY) {
      setStatus('error')
      setErrorText('The form is not configured yet. Please contact us on WhatsApp.')
      return
    }

    const data = Object.fromEntries(new FormData(formRef.current))
    if (data.botcheck) return // honeypot: bot ne bhara hai

    setStatus('sending')
    setErrorText('')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          access_key: ACCESS_KEY,
          subject: 'New quote request from Risezonic website',
          from_name: 'Risezonic Website',
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.message || 'Request failed')
      formRef.current.reset()
      setStatus('success')
    } catch {
      setStatus('error')
      setErrorText('Something went wrong. Please try again or message us on WhatsApp.')
    }
  }

  return (
    <section
      ref={rootRef}
      id="quote"
      aria-labelledby="quote-heading"
      className="relative overflow-hidden bg-[#f3f6ec] py-20 lg:py-28"
    >
      {/* Soft decorative circles */}
      <span aria-hidden="true" className="pointer-events-none absolute -left-12 -top-14 size-40 rounded-full bg-[#cfdcc2]/70 lg:-left-24 lg:-top-28 lg:size-80" />
      <span aria-hidden="true" className="pointer-events-none absolute -left-20 -top-24 size-40 rounded-full bg-[#3f5239] lg:-left-40 lg:-top-44 lg:size-80" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-12 size-48 rounded-full bg-[#cfdcc2]/70 lg:-bottom-44 lg:-right-28 lg:size-96" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-24 size-48 rounded-full bg-[#3f5239] lg:-bottom-56 lg:-right-44 lg:size-96" />

      <div className="relative z-10 mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1px_1.15fr] lg:gap-14">
        {/* Left */}
        <div>
          <Reveal show={show} from="left" index={0}>
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#3d5545]">Let’s work together</span>
              <span aria-hidden="true" className="hidden h-px w-24 bg-[#3f5239]/40 sm:block" />
            </div>
          </Reveal>

          <Reveal show={show} from="left" index={1}>
            <h2 id="quote-heading" className="mt-5 text-5xl font-bold leading-[1.05] text-[#1f3a28] lg:text-6xl">
              Get A Free <span className="block">Quote</span>
            </h2>
          </Reveal>

          <Reveal show={show} from="left" index={2}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[#3d5545]">
              Tell us about your project and we’ll get back to you with a tailored solution.
            </p>
          </Reveal>

          <Reveal show={show} from="left" index={3}>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-5">
              {TRUST.map(({ Icon, top, bottom }) => (
                <li key={top} className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-full bg-[#dbe5cf] text-[#3f5239]">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-tight text-[#1f3a28]">
                    {top}
                    <br />
                    {bottom}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Divider */}
        <span aria-hidden="true" className="hidden h-[330px] w-px bg-[#1f3a28]/20 lg:block" />

        {/* Form */}
        <form ref={formRef} onSubmit={onSubmit} noValidate={false} className="space-y-4" aria-label="Free quote request">
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal show={show} from="right" index={0}>
              <Field id="q-name" label="Your name" Icon={User}>
                <input id="q-name" name="name" type="text" required autoComplete="name" placeholder="Your Name" className={`${INPUT} h-14`} />
              </Field>
            </Reveal>
            <Reveal show={show} from="right" index={1}>
              <Field id="q-email" label="Your email" Icon={Mail}>
                <input id="q-email" name="email" type="email" required autoComplete="email" placeholder="Your Email" className={`${INPUT} h-14`} />
              </Field>
            </Reveal>
          </div>

          <Reveal show={show} from="right" index={2}>
            <Field id="q-phone" label="Contact number" Icon={Phone}>
              <input
                id="q-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required
                pattern="[0-9+()\s\-]{8,16}"
                title="Enter a valid phone number"
                autoComplete="tel"
                placeholder="Contact Number"
                className={`${INPUT} h-14`}
              />
            </Field>
          </Reveal>

          <Reveal show={show} from="right" index={3}>
            <Field id="q-website" label="Website name" Icon={Globe}>
              <input id="q-website" name="website" type="text" autoComplete="url" placeholder="Website Name (optional)" className={`${INPUT} h-14`} />
            </Field>
          </Reveal>

          <Reveal show={show} from="right" index={4}>
            <Field id="q-message" label="Your message" Icon={MessageSquare} tall>
              <textarea
                id="q-message"
                name="message"
                required
                rows={4}
                placeholder="Your Message..."
                className={`${INPUT} min-h-[130px] resize-y py-4`}
              />
            </Field>
          </Reveal>

          <Reveal show={show} from="right" index={5}>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#3f5239] text-base font-semibold text-white shadow-[0_10px_24px_rgba(63,82,57,0.3)] transition hover:-translate-y-0.5 hover:bg-[#2c3827] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="size-5 animate-spin" aria-hidden="true" /> Sending...
                </>
              ) : (
                <>
                  Send Message
                  <ArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </>
              )}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`mt-3 min-h-6 text-sm font-medium ${status === 'success' ? 'text-[#2c6e3f]' : 'text-[#b3261e]'}`}
            >
              {status === 'success' && 'Thank you! Your message has been sent. We will get back to you soon.'}
              {status === 'error' && errorText}
            </p>
          </Reveal>
        </form>
      </div>
    </section>
  )
}