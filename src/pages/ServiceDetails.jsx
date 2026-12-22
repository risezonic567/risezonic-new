import { useEffect } from 'react'
import { Check } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import services from '../data/services'
import { faqs } from '../data/FaqData'
import FaqSection from '../components/FaqSection'
// import WhyChooseUs from '../components/WhyChooseUs'
import CtaSection from '../components/CtaSection'

export default function ServiceDetails() {
    const { slug } = useParams()
    const service = services.find((s) => s.slug === slug)

    useEffect(() => {
        if (!service) return
        window.scrollTo(0, 0)
        document.title = `${service.title} Services | Risezonic`
        let meta = document.querySelector('meta[name="description"]')
        if (!meta) {
            meta = document.createElement('meta')
            meta.name = 'description'
            document.head.appendChild(meta)
        }
        meta.content = service.description
    }, [service])

    if (!service) return <Navigate to="/services" replace />

    const { title, Icon, description, image, points } = service

    return (
        <main>
            <section className="bg-[#1f3d2b] px-5 pb-16 pt-28 text-white">
                <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
                    <div>
                        <Link to="/services" className="text-sm text-white/70 underline-offset-4 hover:underline">All services</Link>
                        <h1 className="mt-4 flex items-center gap-3 text-4xl font-bold sm:text-5xl">
                            <Icon aria-hidden="true" className="size-9 shrink-0 text-[#9be3b0]" />
                            {title}
                        </h1>
                        <p className="mt-5 max-w-xl text-lg text-white/80">{description}</p>
                        <Link to="/contact" className="mt-7 inline-block rounded-full bg-[#9be3b0] px-7 py-3 text-sm font-bold text-[#1f3d2b] transition hover:bg-white">Get Free Quote</Link>
                    </div>
                    <img src={image} alt={`${title} service`} className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
                </div>
            </section>

            {points.length > 0 && (
                <section className="bg-[#f8f5ec] px-5 py-16 text-[#1f3d2b]">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="text-center text-3xl font-bold">What you get</h2>
                        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                            {points.map((point) => (
                                <li key={point} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-medium">
                                    <Check aria-hidden="true" className="size-5 shrink-0" />
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {/* Apna Process component yahan lagao */}
            {/* <WhyChooseUs /> */}
            <FaqSection key={slug} {...(faqs[slug] ?? faqs.services)} />
            <CtaSection title={`Interested in ${title}?`} />
        </main>
    )
}
