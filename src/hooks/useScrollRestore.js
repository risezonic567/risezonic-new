import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const KEY = 'risezonic-scroll'
const readAll = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}
const writeAll = (data) => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data))
  } catch {
    /* storage band ho to ignore */
  }
}
const bootType = () => performance.getEntriesByType?.('navigation')?.[0]?.type ?? 'navigate'

export default function useScrollRestore() {
  const { pathname, hash, key } = useLocation()
  const navType = useNavigationType()
  const restoring = useRef(false)

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
  }, [])

  // Restore / top / #hash
  useLayoutEffect(() => {
    const saved = readAll()[pathname]
    const isInitialLoad = key === 'default'
    const useSaved = isInitialLoad
      ? bootType() === 'reload' || bootType() === 'back_forward'
      : navType === 'POP'

    if (!useSaved && !hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return undefined
    }

    restoring.current = true
    let raf = 0
    let finished = false
    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown']

    const finish = () => {
      if (finished) return
      finished = true
      cancelAnimationFrame(raf)
      events.forEach((e) => window.removeEventListener(e, finish))
      restoring.current = false
    }
    events.forEach((e) => window.addEventListener(e, finish, { passive: true }))

    const targetY = () => {
      if (useSaved) return saved ?? 0
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      return el ? el.getBoundingClientRect().top + window.scrollY : null
    }

    const start = performance.now()
    const step = () => {
      if (finished) return
      const y = targetY()
      if (y !== null) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        window.scrollTo({ top: Math.min(y, Math.max(max, 0)), left: 0, behavior: 'instant' })
      }
      if (performance.now() - start < 2500) raf = requestAnimationFrame(step)
      else finish()
    }
    step()

    return finish
  }, [pathname, hash, key, navType])

  // Position save karte raho
  useEffect(() => {
    let ticking = false
    const save = () => {
      if (restoring.current) return
      const all = readAll()
      all[pathname] = Math.round(window.scrollY)
      writeAll(all)
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        save()
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pagehide', save)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pagehide', save)
    }
  }, [pathname])
}