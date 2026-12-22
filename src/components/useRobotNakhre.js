import { useEffect, useRef, useState } from 'react'

const COOLDOWN_MS = 15000 // do nakhron ke beech kam se kam itna gap
const SLEEP_AFTER_MS = 30000
const TRICK_EVERY_MS = 18000
const MAX_TRICKS = 1

const TRICKS = [
    { text: 'Dance break!', move: { rotate: [0, -12, 12, -12, 12, 0], y: [0, -8, 0, -8, 0, 0] } },
    { text: 'Watch this spin!', move: { rotateY: [0, 360] } },
    { text: 'Boing!', move: { y: [0, -40, 0], scaleY: [1, 1.1, 1] } },
    { text: 'Peek-a-boo!', move: { y: [0, 50, 50, -10, 0] } },
]

export const timeGreeting = () => {
    const h = new Date().getHours()
    if (h < 5) return 'Up late? Me too!'
    if (h < 12) return 'Good morning! Welcome to Risezonic'
    if (h < 17) return 'Good afternoon! Welcome to Risezonic'
    return 'Good evening! Welcome to Risezonic'
}

export default function useRobotNakhre({ enabled, reduce, rootRef, controls, clicks, noticed, say, setWaving }) {
    const [sleeping, setSleeping] = useState(false)
    const [love, setLove] = useState(false)
    const sayRef = useRef(say)
    sayRef.current = say // hamesha latest say

    useEffect(() => {
        if (!enabled) return undefined
        let lastTalk = 0
        let lastActive = Date.now()
        let asleep = false
        let near = false
        let sawBottom = false
        let copied = false
        let trick = 0
        let lastY = window.scrollY
        let lastT = performance.now()
        const subs = []
        const later = (fn, ms) => subs.push(setTimeout(fn, ms))

        const move = (anim, duration = 1) => {
            if (!reduce) controls.start({ ...anim, transition: { duration, ease: 'easeInOut' } })
        }

        // force = true ho to cooldown ignore
        const talk = (text, force = false) => {
            const now = Date.now()
            if (!force && (now - lastTalk < COOLDOWN_MS || clicks.current > 0)) return false
            lastTalk = now
            sayRef.current(text, 2800)
            return true
        }

        const showLove = () => {
            setLove(true)
            later(() => setLove(false), 2500)
        }

        const active = () => {
            lastActive = Date.now()
            if (!asleep) return
            asleep = false
            setSleeping(false)
            talk('Huh?! I was not sleeping!', true)
            move({ y: [0, -28, 0], x: [0, -5, 5, 0] }, 0.6)
        }

        // Cursor paas aaye to sharmana
        const onPointer = (e) => {
            active()
            const r = rootRef.current?.getBoundingClientRect()
            if (!r || e.pointerType === 'touch') return
            const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
            if (d < 130 && !near) {
                near = true
                if (talk('Oh, you came to see me?')) {
                    showLove()
                    move({ rotate: [0, -8, 8, -4, 0] }, 0.8)
                }
            } else if (d > 220) near = false
        }

        // Tez scroll = chakkar, page ka end = contact ka ishara
        const onScroll = () => {
            active()
            const y = window.scrollY
            const t = performance.now()
            if (t - lastT < 100) return
            const speed = Math.abs(y - lastY) / (t - lastT)
            lastY = y
            lastT = t
            const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 80
            if (atBottom && !sawBottom) {
                sawBottom = true
                talk('You read it all! Let’s talk?', true)
                showLove()
                setWaving(true)
                later(() => setWaving(false), 2700)
            } else if (speed > 4 && talk('Whoa, slow down! I’m dizzy')) {
                move({ rotate: [0, 18, -16, 12, -8, 0] }, 1.2)
            }
        }

        const onVisible = () => {
            if (document.hidden) return
            lastActive = Date.now()
            if (talk('You’re back! I missed you')) {
                showLove()
                move({ y: [0, -24, 0, -12, 0] }, 0.8)
            }
        }

        const onCopy = () => {
            if (copied) return
            copied = talk('Copying? Good taste!')
        }

        const sleepCheck = setInterval(() => {
            if (asleep || document.hidden || Date.now() - lastActive < SLEEP_AFTER_MS) return
            asleep = true
            noticed.current = true // purane nudges neend mein na bolein
            setSleeping(true)
            sayRef.current('Zzz...', 600000)
        }, 2000)

        const trickTimer = setInterval(() => {
            if (reduce || asleep || document.hidden || trick >= MAX_TRICKS) return
            const next = TRICKS[trick % TRICKS.length]
            if (talk(next.text)) {
                trick += 1
                move(next.move, 1.3)
            }
        }, TRICK_EVERY_MS)

        const opts = { passive: true }
        window.addEventListener('pointermove', onPointer, opts)
        window.addEventListener('pointerdown', active, opts)
        window.addEventListener('keydown', active)
        window.addEventListener('scroll', onScroll, opts)
        document.addEventListener('visibilitychange', onVisible)
        document.addEventListener('copy', onCopy)

        return () => {
            clearInterval(sleepCheck)
            clearInterval(trickTimer)
            subs.forEach(clearTimeout)
            window.removeEventListener('pointermove', onPointer)
            window.removeEventListener('pointerdown', active)
            window.removeEventListener('keydown', active)
            window.removeEventListener('scroll', onScroll)
            document.removeEventListener('visibilitychange', onVisible)
            document.removeEventListener('copy', onCopy)
            setSleeping(false)
            setLove(false)
            setWaving(false)
        }
    }, [enabled, reduce, rootRef, controls, clicks, noticed, setWaving])

    return { sleeping, love }
}