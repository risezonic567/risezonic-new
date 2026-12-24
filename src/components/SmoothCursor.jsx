// import { useEffect, useRef } from 'react'

// export default function SmoothCursor() {
//   const dotRef = useRef(null)
//   const ringRef = useRef(null)

//   useEffect(() => {
//     const fine = window.matchMedia('(pointer: fine)').matches
//     const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
//     if (!fine || reduce) return undefined

//     const dot = dotRef.current
//     const ring = ringRef.current
//     const mouse = { x: -100, y: -100 }
//     const pos = { x: -100, y: -100 }
//     let scale = 1
//     let targetScale = 1
//     let frame

//     const onMove = (e) => {
//       mouse.x = e.clientX
//       mouse.y = e.clientY
//       targetScale = e.target.closest('a, button') ? 1.7 : 1
//       dot.style.opacity = '1'
//       ring.style.opacity = '1'
//     }

//     const onLeave = () => {
//       dot.style.opacity = '0'
//       ring.style.opacity = '0'
//     }

//     const animate = () => {
//       pos.x += (mouse.x - pos.x) * 0.15
//       pos.y += (mouse.y - pos.y) * 0.15
//       scale += (targetScale - scale) * 0.15
//       dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
//       ring.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`
//       frame = requestAnimationFrame(animate)
//     }

//     window.addEventListener('mousemove', onMove)
//     document.documentElement.addEventListener('mouseleave', onLeave)
//     frame = requestAnimationFrame(animate)

//     return () => {
//       window.removeEventListener('mousemove', onMove)
//       document.documentElement.removeEventListener('mouseleave', onLeave)
//       cancelAnimationFrame(frame)
//     }
//   }, [])

//   return (
//     <>
//       <span ref={dotRef} aria-hidden="true" className="pointer-events-none fixed -left-1 -top-1 z-[9999] size-2 rounded-full bg-[#3f5239] opacity-0" />
//       <span ref={ringRef} aria-hidden="true" className="pointer-events-none fixed -left-4 -top-4 z-[9999] size-8 rounded-full border-2 border-[#4f7a52] opacity-0" />
//     </>
//   )
// }


import { useEffect, useRef } from 'react'

export default function SmoothCursor() {
  const ref = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return undefined

    const el = ref.current
    const mouse = { x: -100, y: -100 }
    const now = { x: -100, y: -100, w: 32, h: 32 }
    let target = null
    let frame

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      target = e.target.closest('a, button')
      el.style.opacity = '1'
    }

    const onLeave = () => {
      el.style.opacity = '0'
    }

    const animate = () => {
      let goal = { x: mouse.x, y: mouse.y, w: 32, h: 32 }
      let radius = '999px'

      if (target?.isConnected) {
        const r = target.getBoundingClientRect()
        goal = { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width + 12, h: r.height + 12 }
        radius = '18px'
      }

      for (const key in now) now[key] += (goal[key] - now[key]) * 0.18

      el.style.width = `${now.w}px`
      el.style.height = `${now.h}px`
      el.style.borderRadius = radius
      el.style.transform = `translate3d(${now.x - now.w / 2}px, ${now.y - now.h / 2}px, 0)`
      frame = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeave)
    frame = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] border-2 border-[#4f7a52] bg-[#4f7a52]/10 opacity-0 transition-[border-radius,opacity] duration-200"
    />
  )
}