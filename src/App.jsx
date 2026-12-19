import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import WhatsappButton from './components/WhatsappButton.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import useScrollRestore from './hooks/useScrollRestore.js'
import BouncingBall from './components/BouncingBall.jsx'
// import BouncingBallText from './components/BouncingBalltext.jsx'

const ComingSoon = lazy(() => import('./pages/ComingSoon.jsx'))

export default function App() {
  useScrollRestore()

  return (
    <div className="min-h-screen bg-base text-main">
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
      {/* <BouncingBallText /> */}
      <BouncingBall />
      <WhatsappButton />
      <Footer />
    </div>
  )
}