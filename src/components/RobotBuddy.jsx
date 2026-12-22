import { useEffect, useRef, useState } from 'react'
import { motion, useAnimationControls, useMotionValue } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import useRobotNakhre, { timeGreeting } from './useRobotNakhre'

const CONTACT_PATH = '/contact'
const CLICKS_TO_CONTACT = 1
const IDLE_RESET_MS = 5000 // itni der click na ho to counter 0
const GREETING = timeGreeting()
const MESSAGES = [
    'Ouch! Hey!',
    'That tickles :)',
    'Stop poking me!',
    'One more and I call the team!',
    'Okay! Taking you to Contact...',
]
const DUST = [
    { x: -72, y: -10 },
    { x: -50, y: -24 },
    { x: -28, y: -12 },
    { x: 28, y: -12 },
    { x: 50, y: -24 },
    { x: 72, y: -10 },
]

const NUDGES = [
    { text: 'Psst! Need a free quote?', kind: 'hop', gap: 6000 },
    { text: 'Hey! Poke my face :)', kind: 'wave', gap: 9000 },
    { text: 'Over here! I can help.', kind: 'shake', gap: 14000 },
    { text: 'Tip: poke me 5 times!', kind: 'hop', gap: 20000 },
]

const readHidden = () => {
    try {
        return window.localStorage.getItem('rz-robot-hidden') === '1'
    } catch {
        return false
    }
}
const writeHidden = (value) => {
    try {
        window.localStorage.setItem('rz-robot-hidden', value ? '1' : '0')
    } catch {
        /* ignore */
    }
}

export default function RobotBuddy() {
    const navigate = useNavigate()
    const controls = useAnimationControls() // click par jhukna / kudna
    const intro = useAnimationControls() // landing, baithna, uthna
    const rootRef = useRef(null)
    const clicks = useRef(0)
    const runId = useRef(0)
    const timers = useRef({ idle: 0, bubble: 0, hit: 0, nav: 0, intro: 0, dust: 0 })
    const eyeX = useMotionValue(0)
    const eyeY = useMotionValue(0)

    const [reduce] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
    const [hidden, setHidden] = useState(readHidden)
    // land -> sit -> stand -> wave -> done
    const [stage, setStage] = useState(() => (reduce || readHidden() ? 'done' : 'land'))
    const [dropFrom] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 900))
    const [bubble, setBubble] = useState('')
    const [hit, setHit] = useState(false)
    const [impact, setImpact] = useState(false)
    const [waving, setWaving] = useState(false)

    const [alertOn, setAlertOn] = useState(false)
    const noticed = useRef(false)

    const awake = stage === 'stand' || stage === 'wave' || stage === 'done'
    const ready = stage === 'done'

    const say = (text, ms) => {
        setBubble(text)
        clearTimeout(timers.current.bubble)
        timers.current.bubble = setTimeout(() => setBubble(''), ms)
    }

    const [kicking, setKicking] = useState(false)

    // Ball paas aaye to kick
    useEffect(() => {
        if (!ready || hidden) return undefined
        let t = 0
        const onKick = () => {
            setKicking(true)
            say('Goal!', 1500)
            if (!reduce) controls.start({ rotate: [0, 8, -12, 0], transition: { duration: 0.55 } })
            t = setTimeout(() => setKicking(false), 600)
        }
        window.addEventListener('rz-kick', onKick)
        return () => {
            window.removeEventListener('rz-kick', onKick)
            clearTimeout(t)
            setKicking(false)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ready, hidden, reduce])

    // Naye nakhre: sharmana, chakkar, neend, dance
    const { sleeping, love } = useRobotNakhre({
        enabled: ready && !hidden,
        reduce, rootRef, controls, clicks, noticed, say, setWaving,
    })

    // Intro: girna, takrana, baithna, uthna, haath hilana
    useEffect(() => {
        if (stage !== 'land') return undefined
        runId.current += 1
        const id = runId.current
        const ok = () => runId.current === id
        const wait = (ms) =>
            new Promise((resolve) => {
                timers.current.intro = setTimeout(resolve, ms)
            })

        const play = async () => {
            await intro.start({
                y: 0,
                opacity: 1,
                transition: { y: { duration: 0.6, ease: [0.55, 0, 1, 0.45] }, opacity: { duration: 0.12 } },
            })
            if (!ok()) return

            setImpact(true)
            timers.current.dust = setTimeout(() => setImpact(false), 1000)
            await intro.start({
                scaleY: [1, 0.6, 0.74],
                scaleX: [1, 1.2, 1.1],
                transition: { duration: 0.4, times: [0, 0.35, 1], ease: 'easeOut' },
            })
            if (!ok()) return

            setStage('sit')
            await wait(1100)
            if (!ok()) return

            setStage('stand')
            await intro.start({
                scaleY: [0.74, 1.07, 1],
                scaleX: [1.1, 0.96, 1],
                transition: { duration: 0.8, times: [0, 0.55, 1], ease: 'easeOut' },
            })
            if (!ok()) return

            setStage('wave')
            setWaving(true)
            say(GREETING, 3600)
            await wait(2800)
            if (!ok()) return

            setWaving(false)
            setStage('done')
        }
        play()

        return () => {
            runId.current += 1
            clearTimeout(timers.current.intro)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // Koi dhyan na de to thoda hilna-dulna
    useEffect(() => {
        if (!ready || hidden) return undefined
        let i = 0
        let id = 0
        const subs = []
        const later = (fn, ms) => subs.push(setTimeout(fn, ms))

        const tick = () => {
            if (noticed.current || i >= NUDGES.length) return
            if (document.hidden || clicks.current > 0) {
                id = setTimeout(tick, 3000)
                return
            }
            const n = NUDGES[i]
            i += 1
            say(n.text, 3200)
            setAlertOn(true)
            later(() => setAlertOn(false), 2600)
            if (!reduce) {
                if (n.kind === 'hop') controls.start({ y: [0, -22, 0, -12, 0], transition: { duration: 0.8, ease: 'easeOut' } })
                if (n.kind === 'shake') controls.start({ x: [0, -7, 7, -7, 7, 0], transition: { duration: 0.6 } })
                if (n.kind === 'wave') {
                    setWaving(true)
                    later(() => setWaving(false), 2700)
                }
            }
            if (i < NUDGES.length) id = setTimeout(tick, NUDGES[i].gap)
        }

        id = setTimeout(tick, NUDGES[0].gap)
        return () => {
            clearTimeout(id)
            subs.forEach(clearTimeout)
            setAlertOn(false)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ready, hidden])

    // Aankhein cursor ko follow karein (robot jagne ke baad)
    useEffect(() => {
        if (reduce || hidden || !awake) return undefined
        let cx = 0
        let cy = 0
        const measure = () => {
            const r = rootRef.current?.getBoundingClientRect()
            if (r) {
                cx = r.left + r.width / 2
                cy = r.top + r.height * 0.4
            }
        }
        const onMove = (e) => {
            const dx = e.clientX - cx
            const dy = e.clientY - cy
            const d = Math.hypot(dx, dy) || 1
            const k = Math.min(d / 180, 1)
            eyeX.set((dx / d) * 3.5 * k)
            eyeY.set((dy / d) * 2.5 * k)
        }
        measure()
        window.addEventListener('pointermove', onMove, { passive: true })
        window.addEventListener('resize', measure)
        return () => {
            window.removeEventListener('pointermove', onMove)
            window.removeEventListener('resize', measure)
        }
    }, [reduce, hidden, awake, eyeX, eyeY])

    useEffect(() => {
        const t = timers.current
        return () => Object.values(t).forEach(clearTimeout)
    }, [])

    // const poke = () => {
    //     if (!ready) return
    //     noticed.current = true
    //     clicks.current += 1
    //     const n = clicks.current
    //     clearTimeout(timers.current.idle)
    //     clearTimeout(timers.current.hit)
    //     setHit(true)
    //     timers.current.hit = setTimeout(() => setHit(false), 750)
    //     say(MESSAGES[Math.min(n, MESSAGES.length) - 1], n >= CLICKS_TO_CONTACT ? 1600 : 1900)

    //     if (n >= CLICKS_TO_CONTACT) {
    //         clicks.current = 0
    //         if (!reduce) controls.start({ y: [0, -26, 0], rotateX: 0, transition: { duration: 0.6, ease: 'easeOut' } })
    //         timers.current.nav = setTimeout(() => navigate(CONTACT_PATH), reduce ? 400 : 900)
    //         return
    //     }

    //     // Peeche ki taraf jhukna (3D tilt), phir wapas seedha
    //     if (!reduce) {
    //         controls.start({
    //             rotateX: [0, -34, -22, -7, 0],
    //             y: [0, 6, 3, 1, 0],
    //             scale: [1, 0.96, 0.98, 1, 1],
    //             transition: { duration: 0.9, ease: 'easeOut', times: [0, 0.22, 0.5, 0.78, 1] },
    //         })
    //     }
    //     timers.current.idle = setTimeout(() => {
    //         clicks.current = 0
    //     }, IDLE_RESET_MS)
    // }

    const poke = () => {
    noticed.current = true
    navigate(CONTACT_PATH)
}

    const toggle = () => {
        // Intro beech me ho to rok do, dobara dikhane par seedha robot aaye
        runId.current += 1
        clearTimeout(timers.current.intro)
        setStage('done')
        setWaving(false)
        setBubble('')
        setHidden((h) => {
            writeHidden(!h)
            return !h
        })
    }

const toggleButton = (
    <button
        type="button"
        onClick={toggle}
        aria-label={hidden ? 'Show robot' : 'Hide robot'}
        title={hidden ? 'Show robot' : 'Hide robot'}
        onPointerEnter={() => { noticed.current = true }}
        className={`fixed z-[26] flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/80 ${
            hidden
                ? 'bottom-[92px] right-[34px] size-9 text-lg'
                : 'bottom-[196px] right-2 size-6 text-sm sm:bottom-[216px]'
        }`}
    >
        {hidden ? '🤖' : '×'}
    </button>
)

    if (hidden) return toggleButton

    return (
        <>
            <div
                ref={rootRef}
                data-robot
                className="pointer-events-none fixed bottom-[92px] right-3 z-[25] h-[96px] w-[70px] sm:h-[104px] sm:w-[76px] sm:w-[96px]"
            >
                {/* Speech bubble */}
                <div role="status" aria-live="polite" className="absolute bottom-full right-0 mb-1">
                    {bubble && (
                        <motion.div
                            key={bubble}
                            initial={reduce ? false : { opacity: 0, y: 6, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className="w-max max-w-[200px] rounded-2xl rounded-br-sm bg-white px-3 py-2 text-xs font-semibold text-[#1f3a28] shadow-lg"
                        >
                            {bubble}
                        </motion.div>
                    )}
                </div>

                {/* Dil */}
                {love && !reduce && [-24, 0, 24].map((x, i) => (
                    <motion.span
                        key={x}
                        aria-hidden="true"
                        className="absolute left-1/2 top-4 text-lg text-rose-400"
                        initial={{ x, y: 0, opacity: 0 }}
                        animate={{ y: -50, opacity: [0, 1, 0] }}
                        transition={{ duration: 1.4, delay: i * 0.2 }}
                    >
                        ♥
                    </motion.span>
                ))}

                {/* Neend wala z */}
                {sleeping && !reduce && (
                    <motion.span
                        aria-hidden="true"
                        className="absolute right-0 top-2 text-base font-bold text-white drop-shadow"
                        animate={{ y: [0, -24], x: [0, 10], opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        z
                    </motion.span>
                )}

                {/* Landing ki dhool aur ring */}
                {impact && (
                    <>
                        <motion.span
                            aria-hidden="true"
                            className="absolute bottom-0 left-1/2 -ml-10 h-3 w-20 rounded-full border-2 border-white/60"
                            initial={{ scale: 0.3, opacity: 0.9 }}
                            animate={{ scale: 2.6, opacity: 0 }}
                            transition={{ duration: 0.7, ease: 'easeOut' }}
                        />
                        {DUST.map((d) => (
                            <motion.span
                                key={d.x}
                                aria-hidden="true"
                                className="absolute bottom-1 left-1/2 -ml-2 size-4 rounded-full bg-white/60"
                                initial={{ x: 0, y: 0, opacity: 0.9, scale: 0.4 }}
                                animate={{ x: d.x, y: d.y, opacity: 0, scale: 1.6 }}
                                transition={{ duration: 0.8, ease: 'easeOut' }}
                            />
                        ))}
                    </>
                )}

                {/* Robot */}
                <div className="absolute inset-x-0 bottom-0 flex justify-center">
                    <motion.div
                        className="relative w-full"
                        style={{ transformOrigin: '50% 100%' }}
                        initial={stage === 'land' ? { opacity: 0, y: -dropFrom } : false}
                        animate={intro}
                    >
                        <motion.div animate={controls} style={{ transformOrigin: '50% 100%', transformPerspective: 500 }}>
                            <svg viewBox="0 0 120 160" className="block h-auto w-full" role="img" aria-label="Friendly robot">
                                {/* Antenna */}
                                <line x1="60" y1="10" x2="60" y2="26" stroke="#1f3a28" strokeWidth="3" strokeLinecap="round" />
                                <circle cx="60" cy="8" r={alertOn ? 6 : 4.5} fill={!awake ? '#6b7a66' : alertOn ? '#ff8a6a' : '#ffd21f'}>
                                    {!reduce && awake && (
                                        <animate
                                            key={alertOn ? 'fast' : 'slow'}
                                            attributeName="opacity"
                                            values="1;0.35;1"
                                            dur={alertOn ? '0.4s' : '1.6s'}
                                            repeatCount="indefinite"
                                        />
                                    )}
                                </circle>
                                {/* Ears + head */}
                                <rect x="11" y="48" width="9" height="20" rx="4.5" fill="#b9c9a6" stroke="#1f3a28" strokeWidth="3" />
                                <rect x="100" y="48" width="9" height="20" rx="4.5" fill="#b9c9a6" stroke="#1f3a28" strokeWidth="3" />
                                <rect x="20" y="26" width="80" height="62" rx="22" fill="#f1f4ea" stroke="#1f3a28" strokeWidth="3" />
                                <rect x="30" y="40" width="60" height="34" rx="14" fill="#17212a" />

                                {/* Aankhein: band (so raha) / boot-up flicker / khuli / click par X */}
                                {hit ? (
                                    <>
                                        <path d="M42 52l10 10M52 52L42 62" stroke="#ff8a6a" strokeWidth="3" strokeLinecap="round" />
                                        <path d="M68 52l10 10M78 52L68 62" stroke="#ff8a6a" strokeWidth="3" strokeLinecap="round" />
                                    </>
                                ) : !awake || sleeping ? (
                                    <path d="M41 58h12M67 58h12" stroke="#4a5a62" strokeWidth="3" strokeLinecap="round" />
                                ) : (
                                    <motion.g
                                        style={{ x: eyeX, y: eyeY }}
                                        initial={stage === 'stand' ? { opacity: 0 } : false}
                                        animate={{ opacity: stage === 'stand' ? [0, 1, 0.2, 1, 0.4, 1] : 1 }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        {[47, 73].map((cx) => (
                                            <ellipse key={cx} cx={cx} cy="57" rx="6" ry="6" fill="#9be3b0">
                                                {!reduce && (
                                                    <animate
                                                        attributeName="ry"
                                                        values="6;6;0.8;6;6"
                                                        keyTimes="0;0.9;0.94;0.98;1"
                                                        dur="4.2s"
                                                        repeatCount="indefinite"
                                                    />
                                                )}
                                            </ellipse>
                                        ))}
                                    </motion.g>
                                )}

                                {/* Muh */}
                                {hit ? (
                                    <ellipse cx="60" cy="82" rx="4" ry="3.5" fill="#1f3a28" />
                                ) : (
                                    <path d="M52 81q8 6 16 0" stroke="#1f3a28" strokeWidth="3" fill="none" strokeLinecap="round" />
                                )}

                                {/* Neck + body */}
                                <rect x="52" y="88" width="16" height="8" fill="#1f3a28" />
                                <rect x="30" y="96" width="60" height="44" rx="16" fill="#f1f4ea" stroke="#1f3a28" strokeWidth="3" />
                                <rect x="44" y="108" width="32" height="18" rx="6" fill="#17212a" />
                                <circle cx="60" cy="117" r="3.5" fill={awake ? '#9be3b0' : '#3b4a43'}>
                                    {!reduce && awake && <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />}
                                </circle>

                                {/* Haath */}
                                <rect x="14" y="100" width="12" height="34" rx="6" fill="#b9c9a6" stroke="#1f3a28" strokeWidth="3" />
                                <g>
                                    <motion.g
                                        style={{ transformBox: 'fill-box', originX: 0.5, originY: 0 }}
                                        animate={{ rotate: waving ? [0, -150, -170, -140, -170, -140, -170, -150, 0] : 0 }}
                                        transition={waving ? { duration: 2.6, ease: 'easeInOut' } : { duration: 0.3 }}
                                    >
                                        <rect x="94" y="100" width="12" height="34" rx="6" fill="#b9c9a6" stroke="#1f3a28" strokeWidth="3" />
                                    </motion.g>
                                    {!reduce && stage === 'done' && (
                                        <animateTransform
                                            attributeName="transform"
                                            type="rotate"
                                            values="0 100 102;0 100 102;-24 100 102;0 100 102;-24 100 102;0 100 102;0 100 102"
                                            keyTimes="0;0.5;0.58;0.66;0.74;0.82;1"
                                            dur="6s"
                                            repeatCount="indefinite"
                                        />
                                    )}
                                </g>

                                {/* Pair */}
                                <motion.g
                                    animate={kicking ? { x: [0, 5, -22, 0], y: [0, 0, -10, 0] } : { x: 0, y: 0 }}
                                    transition={{ duration: 0.55, times: [0, 0.2, 0.45, 1] }}
                                >
                                    <rect x="40" y="140" width="14" height="14" rx="5" fill="#1f3a28" />
                                </motion.g>
                                <rect x="66" y="140" width="14" height="14" rx="5" fill="#1f3a28" />
                            </svg>
                        </motion.div>

                        {/* Chehre par click area (intro khatam hone ke baad hi) */}
                        <button
                            type="button"
                            onClick={poke}
                            aria-label="Poke the robot"
                            title="Poke me!"
                            className="pointer-events-auto absolute left-[16%] top-[16%] h-[39%] w-[68%] cursor-pointer rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#9be3b0] disabled:cursor-default"
                        />
                    </motion.div>
                </div>
            </div>

            {toggleButton}
        </>
    )
}