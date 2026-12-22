import { geoDistance, geoGraticule10, geoOrthographic, geoPath } from 'd3-geo'
import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { feature } from 'topojson-client'
import world from 'world-atlas/land-110m.json'

const land = feature(world, world.objects.land)

// Path apne App.jsx wale routes se match karo. at = [longitude, latitude]
const PINS = [
    { label: 'Home', path: '/', at: [0, 20] },
    { label: 'Services', path: '/services', at: [60, -15] },
    { label: 'About Us', path: '/about', at: [120, 25] },
    { label: 'Packages', path: '/package', at: [180, -15] },
    { label: 'Blog', path: '/blog', at: [-120, 25] },
    { label: 'Contact', path: '/contact', at: [-60, -10] },
]

const SIZE = 600
const RADIUS = 280
const SNAP = 0.5 // beech se kitni duri tak link pakda jaye (radian)
const project = ([x, y]) => geoOrthographic().scale(RADIUS).translate([SIZE / 2, SIZE / 2]).rotate([x, y])
// Globe ke beech me abhi kaun sa point hai
const nearest = ([x, y]) =>
    PINS.map((pin) => ({ pin, d: geoDistance(pin.at, [-x, -y]) })).sort((a, b) => a.d - b.d)[0]

export default function GlobeNav() {
    const navigate = useNavigate()
    const reduce = useReducedMotion()
    const canvas = useRef(null)
    const drag = useRef(null)
    const target = useRef(null)
    const [rot, setRot] = useState([0, -15])
    const [dragging, setDragging] = useState(false)

    // Apne aap ghoomna, aur chhodne par link tak pahunchna
    useEffect(() => {
        let frame
        let last = performance.now()
        const tick = (now) => {
            const dt = Math.min(now - last, 50)
            last = now
            const pin = target.current
            if (pin) {
                setRot(([x, y]) => {
                    const dx = ((((-pin.at[0] - x) % 360) + 540) % 360) - 180
                    const dy = -pin.at[1] - y
                    return [x + dx * 0.12, y + dy * 0.12]
                })
            } else if (!drag.current && !reduce) {
                setRot(([x, y]) => [x + dt * 0.008, y])
            }
            frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frame)
    }, [reduce])

    // Earth draw karna
    useEffect(() => {
        const ctx = canvas.current.getContext('2d')
        const path = geoPath(project(rot), ctx)
        const paint = (shape, color, stroke) => {
            ctx.beginPath()
            path(shape)
            if (stroke) {
                ctx.strokeStyle = color
                ctx.stroke()
            } else {
                ctx.fillStyle = color
                ctx.fill()
            }
        }
        ctx.clearRect(0, 0, SIZE, SIZE)
        const sea = ctx.createRadialGradient(220, 200, 40, 300, 300, RADIUS)
        sea.addColorStop(0, '#4d6b50')
        sea.addColorStop(1, '#14281b')
        paint({ type: 'Sphere' }, sea)
        paint(geoGraticule10(), '#ffffff1f', true)
        paint(land, '#b5c6a4')
    }, [rot])

    const open = (pin) => {
        if (target.current) return
        target.current = pin
        setTimeout(() => navigate(pin.path), 700)
    }

    const down = (e) => {
        if (target.current) return
        e.currentTarget.setPointerCapture(e.pointerId)
        drag.current = { x: e.clientX, y: e.clientY, moved: 0 }
        setDragging(true)
    }
    const move = (e) => {
        const d = drag.current
        if (!d) return
        const k = 180 / e.currentTarget.clientWidth
        const dx = (e.clientX - d.x) * k
        const dy = (e.clientY - d.y) * k
        d.moved += Math.abs(dx) + Math.abs(dy)
        d.x = e.clientX
        d.y = e.clientY
        setRot(([x, y]) => [x + dx, Math.max(-60, Math.min(60, y - dy))])
    }
    const up = () => {
        const d = drag.current
        drag.current = null
        setDragging(false)
        if (!d || d.moved < 8) return
        const hit = nearest(rot)
        if (hit.d < SNAP) open(hit.pin)
    }
    const cancel = () => {
        drag.current = null
        setDragging(false)
    }

    const hit = nearest(rot)
    const active = dragging && hit.d < SNAP ? hit.pin : null
    const projection = project(rot)

    return (
        <section className="overflow-hidden bg-[#0f1d14] px-5 py-16 text-center text-white">
            <h2 className="text-3xl font-bold sm:text-4xl">Explore Risezonic</h2>
            <p aria-live="polite" className="mt-3 text-[#c5cfb8]">
                {active ? `Release to open ${active.label}` : 'Spin the globe, bring a link to the center and release'}
            </p>

            <div className="relative mx-auto mt-8 aspect-square w-full max-w-[560px] select-none">
                <canvas
                    ref={canvas}
                    width={SIZE}
                    height={SIZE}
                    onPointerDown={down}
                    onPointerMove={move}
                    onPointerUp={up}
                    onPointerCancel={cancel}
                    className="size-full cursor-grab touch-none rounded-full shadow-[0_0_80px_#8fb57e55] active:cursor-grabbing"
                />

                {/* Beech ka nishana */}
                <span aria-hidden="true" className={`pointer-events-none absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed transition duration-300 ${active ? 'scale-125 border-white bg-white/10' : 'border-white/40'}`} />

                {PINS.map((pin) => {
                    // Peeche wale link chhup jate hain
                    if (geoDistance(pin.at, [-rot[0], -rot[1]]) > 1.4) return null
                    const [x, y] = projection(pin.at)
                    return (
                        <button
                            key={pin.path}
                            type="button"
                            onClick={() => open(pin)}
                            style={{ left: `${(x / SIZE) * 100}%`, top: `${(y / SIZE) * 100}%` }}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold shadow-lg sm:text-sm ${active === pin ? 'scale-125 bg-white text-[#1f3a28]' : 'bg-[#c5cfb8] text-[#1f3a28] hover:bg-white'} ${dragging ? 'pointer-events-none' : ''}`}
                        >
                            {pin.label}
                        </button>
                    )
                })}
            </div>

            {/* Seedhe links: keyboard aur Google ke liye */}
            {/* <nav className="mt-8 flex flex-wrap justify-center gap-5 text-sm text-white/70">
                {PINS.map(({ label, path }) => (
                    <Link key={path} to={path} className="hover:text-white">{label}</Link>
                ))}
            </nav> */}
        </section>
    )
}