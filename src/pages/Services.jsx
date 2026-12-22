import React from 'react'
import ServicesHero from '../components/ServicesHero'
// import ProcessSection from '../components/ProcessSection'
import FaqSection from '../components/FaqSection'
import { faqs } from '../data/FaqData'
import CtaSection from '../components/CtaSection'
import ServicesGrid from '../components/ServicesGrid'
import GrowthSections from '../components/GrowthSections'

export default function Services() {
  return (
    <div>
      <ServicesHero />
      <ServicesGrid />
      {/* <ProcessSection /> */}
      <GrowthSections/>

      {/* <CtaSection /> */}
      <FaqSection {...faqs.services} />
    </div>
  )
}
