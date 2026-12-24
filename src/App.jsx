import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Sitemap from './pages/Sitemap'
import { autoPages } from './data/sitePages'
import Navbar from './components/Navbar.jsx'
import WhatsappButton from './components/WhatsappButton.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import useScrollRestore from './hooks/useScrollRestore.js'
import RobotBuddy from './components/RobotBuddy.jsx'
import Contact from './pages/Contact.jsx'
import Services from './pages/Services.jsx'
import ServiceDetails from './pages/ServiceDetails.jsx'
import BouncingBall from './components/BouncingBall.jsx'
import About from './pages/About.jsx'
import Package from './pages/Package.jsx'
import Blog from './pages/Blog.jsx'
import BlogDetails from './pages/BlogDetails.jsx'
import CookieBanner from './components/CookieBanner.jsx'
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from './pages/TermConditions.jsx'
import SEO from './seo/SEO.jsx'
import SmoothCursor from './components/SmoothCursor.jsx'
// import BouncingBallText from './components/BouncingBalltext.jsx'


const ComingSoon = lazy(() => import('./pages/ComingSoon.jsx'))

export default function App() {
  useScrollRestore()

  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.7) setScrolled(true)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>

      <div className="min-h-screen bg-base text-main">
        <Navbar />
        <main>
          <SEO />

          <Suspense fallback={<div className="grid min-h-screen place-items-center text-muted">Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetails />} />

              <Route path="/about" element={<About />} />

              <Route path="/package" element={<Package />} />

              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogDetails />} />


              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<ComingSoon title="404, page not found" />} />

              <Route path="/sitemap" element={<Sitemap />} />
              {autoPages.map(({ path, Component }) => (
                <Route key={path} path={path} element={<Suspense fallback={null}><Component /></Suspense>} />
              ))}

              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path='/terms-condition' element={<TermsAndConditions />} />
            </Routes>
          </Suspense>
        </main>
        {/* <BouncingBallText /> */}
        {pathname !== '/' || <BouncingBall />}

        {(pathname !== '/' || scrolled) && <RobotBuddy />}

        {/* <RobotBuddy /> */}
        <WhatsappButton />
        <Footer />

        <CookieBanner />
        <SmoothCursor />
      </div>
    </>
  )
}