import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import WhatsappButton from './components/WhatsappButton.jsx'
import Footer from './components/Footer.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const ComingSoon = lazy(() => import('./pages/ComingSoon.jsx'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen bg-base text-main">
      <ScrollToTop />
      <Navbar />
      <main>
        <Suspense fallback={<div className="grid min-h-screen place-items-center text-muted">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ComingSoon title="Services" />} />
            <Route path="/work" element={<ComingSoon title="Work" />} />
            <Route path="/process" element={<ComingSoon title="Process" />} />
            <Route path="/blog" element={<ComingSoon title="Blog" />} />
            <Route path="/contact" element={<ComingSoon title="Contact" />} />
            <Route path="*" element={<ComingSoon title="404, page not found" />} />
          </Routes>
        </Suspense>
      </main>
      <WhatsappButton />
      <Footer />
    </div>
  )
}