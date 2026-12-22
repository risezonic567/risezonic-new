import { ArrowRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const btn =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export default function CtaSection({
    title = 'Let’s talk about your project',
    text = 'Tell us your goal and we will suggest the next step.',
    whatsapp, // country code ke saath sirf digits, jaise 91XXXXXXXXXX
}) {
    return (
        <section className="bg-[#f8f5ec] px-5 py-14">
            <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[#1f3d2b] px-6 py-12 text-center text-white">
                <div aria-hidden="true" className="absolute -left-20 -top-24 -z-10 size-64 rounded-full bg-[#4a6247]/60" />
                <div aria-hidden="true" className="absolute -bottom-28 -right-16 -z-10 size-72 rounded-full bg-[#9be3b0]/15" />

                <h2 className="text-2xl font-bold sm:text-4xl">{title}</h2>
                <p className="mx-auto mt-3 max-w-xl text-white/80">{text}</p>

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link to="/contact" className={`${btn} bg-[#9be3b0] text-[#1f3d2b] `}>
                        Get Free Quote <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                    {whatsapp && (
                        <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer" className={`${btn} border border-white/50 hover:bg-white/10`}>
                            <MessageCircle aria-hidden="true" className="size-4" /> WhatsApp Us
                        </a>
                    )}
                </div>
            </div>
        </section>
    )
}