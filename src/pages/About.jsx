import React from 'react'
import AboutHero from '../components/AboutHero'
import AboutSections from '../components/AboutSection'
import FaqSection from '../components/FaqSection'
import { faqs } from '../data/FaqData'

export default function About() {
  return (
    <div>
        <AboutHero />
        <AboutSections/>
        <FaqSection {...faqs.about}/>
    </div>
  )
}
