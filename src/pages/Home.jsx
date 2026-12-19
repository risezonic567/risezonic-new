import { lazy, Suspense } from 'react'
import Hero from '../components/Hero.jsx'

const AboutSection = lazy(() => import('../components/AboutSection.jsx'))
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
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <StatsSection />
        <QuoteSection />
        <TestimonialsSection />
        <FaqSection />

      </Suspense>
    </>
  )
}