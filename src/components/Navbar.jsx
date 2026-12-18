// import { useState } from 'react'
// import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
// import { ArrowUpRight, Menu, X } from 'lucide-react'
// import { Link, NavLink as RouterNavLink } from 'react-router-dom'
// import { ctaLink, leftLinks, rightLinks } from '../data/navLinks.js'

// function NavLink({ item, onClick }) {
//   return (
//     <RouterNavLink
//       to={item.path}
//       end={item.path === '/'}
//       className={({ isActive }) => `nav-item-link inline-flex min-h-11 items-center justify-center text-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream ${isActive ? 'is-active text-cream' : 'text-muted hover:text-cream'}`}
//       onClick={onClick}
//     >
//       {item.label}
//     </RouterNavLink>
//   )
// }

// function AuditLink({ onClick, mobile = false }) {
//   return (
//     <RouterNavLink
//       to={ctaLink.path}
//       className={`nav-cta inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream ${mobile ? 'w-full' : ''}`}
//       onClick={onClick}
//     >
//       {ctaLink.label} <ArrowUpRight size={16} />
//     </RouterNavLink>
//   )
// }

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)
//   const reduceMotion = useReducedMotion()
//   const { scrollY } = useScroll()

//   useMotionValueEvent(scrollY, 'change', (latest) => setIsScrolled(latest > 24))

//   const closeMenu = () => setIsOpen(false)
//   const renderLinks = (items) => items.map((item) => <NavLink key={item.path} item={item} onClick={closeMenu} />)

//   return (
//     <motion.header
//       className={`glass-nav-shell fixed top-4 z-20 w-[calc(100%-2rem)] max-w-[1200px]${isScrolled ? ' is-scrolled' : ''}`}
//       initial={reduceMotion ? false : { opacity: 0, y: -28 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.7, ease: 'easeOut' }}
//     >
//       <nav
//         className={`glass-nav relative mx-auto px-5 sm:px-8 flex items-center justify-between rounded-full border border-soft px-4 transition-all duration-300 sm:px-8 ${isScrolled ? 'min-h-16 bg-deep/80 py-2 backdrop-blur-2xl' : 'min-h-[76px] bg-cream/10 py-2 backdrop-blur-xl'}`}
//         aria-label="Main navigation"
//       >
//         <Link className="inline-flex h-12 items-center" to="/" aria-label="Risezonic home">
//           <img className="h-10 w-auto max-w-52 object-contain lg:h-12" src="/images/white logo.png" alt="Risezonic" />
//         </Link>

//         <div className="hidden items-center gap-6 lg:flex xl:gap-10">
//           {renderLinks([...leftLinks, ...rightLinks])}
//           <AuditLink />
//         </div>

//         <button
//           className="ml-auto shrink-0 grid size-10 place-items-center  rounded-full border border-soft bg-cream/5 text-cream transition-colors hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-soft lg:hidden"
//           type="button"
//           aria-expanded={isOpen}
//           aria-label={isOpen ? 'Close menu' : 'Open menu'}
//           onClick={() => setIsOpen((open) => !open)}
//         >
//           {isOpen ? <X size={21} /> : <Menu size={21} />}
//         </button>
//         <span className="col-start-3 row-start-1 size-10 justify-self-end lg:hidden" aria-hidden="true" />

//         <AnimatePresence>
//           {isOpen && (
//             <motion.div
//               className="mobile-menu-position absolute inset-x-0 flex flex-col gap-1 rounded-3xl border border-soft bg-deep/95 p-3 shadow-xl backdrop-blur-2xl lg:hidden"
//               initial={reduceMotion ? false : { opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.2 }}
//             >
//               {renderLinks([...leftLinks, ...rightLinks])}
//               <AuditLink mobile onClick={closeMenu} />
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </nav>
//     </motion.header>
//   )
// }



import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink as RouterNavLink, useLocation } from 'react-router-dom'
import { ctaLink, leftLinks, rightLinks } from '../data/navLinks.js'

const allLinks = [...leftLinks, ...rightLinks]

const listVariants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } } }
const itemVariants = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [query])
  return matches
}

function NavLink({ item, onClick }) {
  return (
    <RouterNavLink
      to={item.path}
      end={item.path === '/'}
      className={({ isActive }) => `nav-item-link inline-flex min-h-11 items-center justify-center text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream ${isActive ? 'is-active text-cream' : 'text-muted hover:text-cream'}`}
      onClick={onClick}
    >
      {item.label}
    </RouterNavLink>
  )
}

function DrawerLink({ item, onClick }) {
  return (
    <RouterNavLink
      to={item.path}
      end={item.path === '/'}
      className={({ isActive }) => `drawer-link block py-2 text-3xl font-bold tracking-tight${isActive ? ' is-active' : ''}`}
      onClick={onClick}
    >
      {item.label}
    </RouterNavLink>
  )
}

function AuditLink({ onClick, mobile = false }) {
  return (
    <RouterNavLink
      to={ctaLink.path}
      className={`nav-cta inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream ${mobile ? 'w-full' : ''}`}
      onClick={onClick}
    >
      {ctaLink.label} <ArrowUpRight size={16} />
    </RouterNavLink>
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const { scrollY } = useScroll()
  const closeRef = useRef(null)

  const [isOpen, setIsOpen] = useState(false) // mobile menu
  const [isScrolled, setIsScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false) // desktop left drawer

  const compact = isDesktop && pastHero

  const checkHero = () => {
    const hero = document.getElementById('hero')
    setPastHero(hero ? hero.getBoundingClientRect().bottom < 96 : false)
  }

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 24)
    checkHero()
  })

  useEffect(() => {
    setDrawerOpen(false)
    setIsOpen(false)
    const t = setTimeout(checkHero, 150)
    return () => clearTimeout(t)
  }, [pathname])

  useEffect(() => {
    if (!compact) setDrawerOpen(false)
  }, [compact])

  useEffect(() => {
    if (!drawerOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setDrawerOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  const closeMenu = () => setIsOpen(false)
  const closeDrawer = () => setDrawerOpen(false)
  const renderLinks = (items) => items.map((item) => <NavLink key={item.path} item={item} onClick={closeMenu} />)
  const slide = reduceMotion ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }

  return (
    <>
      {/* Full navbar (hero ke andar, aur mobile par hamesha) */}
      <motion.header
        className={`glass-nav-shell fixed top-4 z-20 w-[calc(100%-2rem)] max-w-[1400px]${isScrolled ? ' is-scrolled' : ''}`}
        initial={reduceMotion ? false : { opacity: 0, y: -28 }}
        animate={
          compact
            ? { opacity: 0, y: -80, transitionEnd: { visibility: 'hidden' } }
            : { opacity: 1, y: 0, visibility: 'visible' }
        }
        transition={{ duration: 0.5, ease: 'easeOut' }}
        aria-hidden={compact}
      >
        <nav
          className={`glass-nav relative mx-auto flex items-center justify-between rounded-full border border-soft px-4 transition-all duration-300 sm:px-6 ${isScrolled ? 'min-h-16 bg-deep/90 py-2 backdrop-blur-2xl' : 'min-h-[76px] bg-cream/10 py-2 backdrop-blur-xl'}`}
          aria-label="Main navigation"
        >
          {/* Left: logo */}
          <Link className="inline-flex h-10 items-center" to="/" aria-label="Risezonic home">
            <img className="h-9 w-auto max-w-36 object-contain" src="/logo.png" alt="Risezonic" />
          </Link>

          {/* Right: links + CTA (desktop) */}
          <div className="hidden items-center gap-8 lg:flex">
            {renderLinks(allLinks)}
            <AuditLink />
          </div>

          {/* Mobile hamburger (right) */}
          <button
            className="grid size-10 place-items-center rounded-full border border-soft bg-cream/5 text-cream transition-colors hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-soft lg:hidden"
            type="button"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="mobile-menu-position absolute inset-x-0 flex flex-col gap-1 rounded-3xl border border-soft bg-deep/95 p-3 shadow-xl backdrop-blur-2xl lg:hidden"
                initial={reduceMotion ? false : { opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderLinks(allLinks)}
                <AuditLink mobile onClick={closeMenu} />
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </motion.header>

      {/* Compact bar: logo + Menu (sirf desktop, hero ke baad) */}
      <AnimatePresence>
        {compact && (
          <motion.div
            key="compact-bar"
            className="compact-bar fixed left-4 top-4 z-20 hidden items-center gap-4 rounded-full py-2 pl-5 pr-2 lg:flex"
            initial={reduceMotion ? false : { opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <Link className="inline-flex h-10 items-center" to="/" aria-label="Risezonic home">
              <img className="h-8 w-auto max-w-32 object-contain" src="/logo.png" alt="Risezonic" />
            </Link>
            <button
              className="compact-menu-btn inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
              type="button"
              aria-expanded={drawerOpen}
              aria-haspopup="dialog"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={18} /> Menu
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Left drawer */}
      <AnimatePresence>
        {compact && drawerOpen && (
          <motion.div
            key="side-overlay"
            className="side-overlay fixed inset-0 z-30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
            onClick={closeDrawer}
            aria-hidden="true"
          />
        )}
        {compact && drawerOpen && (
          <motion.aside
            key="side-drawer"
            className="side-drawer fixed left-0 top-0 z-40 flex h-full w-[380px] max-w-[90vw] flex-col px-8 py-8"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={slide}
          >
            <div className="flex items-center justify-between">
              <Link to="/" onClick={closeDrawer} aria-label="Risezonic home">
                <img className="h-9 w-auto max-w-36 object-contain" src="/logo.png" alt="Risezonic" />
              </Link>
              <button
                ref={closeRef}
                className="grid size-11 place-items-center rounded-full border border-soft text-cream transition-colors hover:bg-cream/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                type="button"
                aria-label="Close menu"
                onClick={closeDrawer}
              >
                <X size={22} />
              </button>
            </div>

            <motion.ul
              className="mt-14 flex flex-col gap-2"
              variants={listVariants}
              initial={reduceMotion ? false : 'hidden'}
              animate="show"
            >
              {allLinks.map((item) => (
                <motion.li key={item.path} variants={itemVariants}>
                  <DrawerLink item={item} onClick={closeDrawer} />
                </motion.li>
              ))}
            </motion.ul>

            <div className="mt-auto">
              <AuditLink mobile onClick={closeDrawer} />
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}