import { useEffect, useRef, useState } from 'react'
import { Globe, Handshake, TrendingUp, Users } from 'lucide-react'

// Real numbers yahin badlo
const STATS = [
    { value: 8, suffix: '+', label: 'Years of Excellence', Icon: Users },
    { value: 750, suffix: '+', label: 'Global Reach', Icon: Globe },
    { value: 1500, suffix: '+', label: 'KPIs', Icon: TrendingUp },
    { value: 200, suffix: '+', label: 'Clients', Icon: Handshake },
]

function CountUp({ to, run, delay = 0, duration = 1800, reduce }) {
    const [n, setN] = useState(reduce ? to : 0)

    useEffect(() => {
        if (!run) return undefined
        if (reduce) {
            setN(to)
            return undefined
        }
        let raf = 0
        let t0 = 0
        const timer = setTimeout(() => {
            const tick = (now) => {
                if (!t0) t0 = now
                const p = Math.min((now - t0) / duration, 1)
                setN(Math.round(to * (1 - (1 - p) ** 3)))
                if (p < 1) raf = requestAnimationFrame(tick)
            }
            raf = requestAnimationFrame(tick)
        }, delay)
        return () => {
            clearTimeout(timer)
            cancelAnimationFrame(raf)
        }
    }, [run, to, delay, duration, reduce])

    return <span aria-hidden="true">{n.toLocaleString('en-US')}</span>
}

export default function StatsSection() {
    const rootRef = useRef(null)
    const [visible, setVisible] = useState(false)
    const [reduce] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )

    useEffect(() => {
        const el = rootRef.current
        if (!el) return undefined
        if (!('IntersectionObserver' in window)) {
            setVisible(true)
            return undefined
        }
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    io.disconnect()
                }
            },
            { threshold: 0.25 },
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])

    const show = visible || reduce

    return (
        <section
            ref={rootRef}
            id="impact"
            aria-labelledby="impact-heading"
            className="relative overflow-hidden bg-gradient-to-b from-[#e6eddb] to-[#e6eddb] bg-[#e6eddb] py-20 lg:py-28"
        >
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
                {/* Header */}
                <div
                    className={`mx-auto max-w-2xl text-center transition duration-700 ease-out motion-reduce:transition-none ${show ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
                        }`}
                >
                    <div className="flex items-center justify-center gap-4">
                        <span className="h-px w-14 bg-[#1f3a28]/20" aria-hidden="true" />
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7f9b6b]">Our impact</span>
                        <span className="h-px w-14 bg-[#1f3a28]/20" aria-hidden="true" />
                    </div>
                    <h2 id="impact-heading" className="mt-4 text-3xl font-bold leading-tight text-[#1f3a28] sm:text-4xl lg:text-5xl">
                        Numbers That Tell Our Story
                    </h2>
                    <p className="mt-4 text-base text-[#3d5545] sm:text-lg">A journey of growth, innovation and client success.</p>
                    <span className="mx-auto mt-5 block h-0.5 w-20 bg-[#7f9b6b]" aria-hidden="true" />
                </div>

                {/* Cards */}
                <ul className="mt-20 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
                    {STATS.map(({ value, suffix, label, Icon }, i) => (
                        <li
                            key={label}
                            style={{ transitionDelay: `${i * 120}ms` }}
                            className={`relative rounded-[28px] bg-white px-6 pb-8 pt-16 text-center shadow-[0_8px_24px_rgba(31,58,40,0.08)] transition duration-700 ease-out hover:shadow-[0_14px_32px_rgba(31,58,40,0.14)] motion-reduce:transition-none ${show ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                                }`}
                        >
                            <span className="sr-only">{`${value.toLocaleString('en-US')}${suffix} ${label}`}</span>

                            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 rounded-t-[28px] bg-gradient-to-b from-[#e6eddb] to-transparent" aria-hidden="true" />

                            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
                                <span className="absolute -inset-2 rounded-full border-2 border-transparent border-t-[#7f9b6b]/50" />
                                <span
                                    style={{ transitionDelay: `${300 + i * 120}ms` }}
                                    className={`relative grid size-20 place-items-center rounded-full bg-[#3f5239] text-[#b9c9a6] shadow-lg transition duration-500 ease-out motion-reduce:transition-none ${show ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
                                        }`}
                                >
                                    <Icon size={34} strokeWidth={1.6} />
                                </span>
                            </div>

                            <p className="relative text-5xl font-bold tracking-tight text-[#1f3a28] tabular-nums">
                                <CountUp to={value} run={show} delay={400 + i * 120} reduce={reduce} />
                                <span aria-hidden="true">{suffix}</span>
                            </p>
                            <p className="relative mt-2 text-lg text-[#1f3a28]/80">{label}</p>
                            <span className="relative mx-auto mt-5 block h-0.5 w-16 bg-[#7f9b6b]/50" aria-hidden="true" />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}