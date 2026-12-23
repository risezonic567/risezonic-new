import { lazy, Suspense } from 'react'
import Hero from '../components/Hero.jsx'
import { faqs } from '../data/FaqData.js'
import CtaSection from '../components/CtaSection.jsx'
// import GlobeNav from '../components/GlobNav.jsx'

const HomeAboutSection = lazy(() => import('../components/HomeAboutSection.jsx'))
const ServicesSection = lazy(() => import('../components/ServicesSection.jsx'))
const ProcessSection = lazy(() => import('../components/ProcessSection.jsx'))
const StatsSection = lazy(() => import('../components/StatsSection.jsx'))
const QuoteSection = lazy(() => import('../components/QuoteSection.jsx'))
const TestimonialsSection = lazy(() => import('../components/TestimonialsSection.jsx'))
const FaqSection = lazy(() => import('../components/FaqSection.jsx'))


export default function Home() {
  return (
    <>
      <Hero />
      <Suspense fallback={null}>
        <HomeAboutSection />
        <ServicesSection />
        <ProcessSection />
        <StatsSection />
        <CtaSection/>
        <QuoteSection />
        <TestimonialsSection />
        <FaqSection {...faqs.home}/>
        {/* <GlobeNav/> */}
      </Suspense>
    </>
  )
}