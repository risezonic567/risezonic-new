import React from 'react'
import FaqSection from '../components/FaqSection.jsx'
import { faqs } from '../data/FaqData.js'
import ContactHero from '../components/ContactHero.jsx'
import ContactSection from '../components/ContactSection.jsx'


export default function Contact() {
  return (
    <div>
    <ContactHero />
    <ContactSection/>
    <FaqSection {...faqs.home} />
    </div>
  )
}
