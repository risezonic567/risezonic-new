import { Headset, Lightbulb, Rocket, Settings } from 'lucide-react'

export const processContent = {
  eyebrow: 'Work process',
  title: 'Our Strategy. Your Growth.',
  text: 'From idea to impact, we follow a clear and collaborative process to deliver digital solutions that work.',
}

export const processSteps = [
  {
    number: '01',
    title: 'Plan & Discover',
    text: 'We start by understanding your goals, audience and challenges to craft the perfect strategy.',
    Icon: Lightbulb,
    image: '/images/process/plan-discover.jpg',
    alt: 'Strategy plan notebook on a desk',
  },
  {
    number: '02',
    title: 'Develop & Build',
    text: 'Our team turns ideas into powerful digital solutions, with clean code, seamless design and smart functionality.',
    Icon: Settings,
    image: '/images/process/develop-build.jpg',
    alt: 'Developer writing code on a laptop',
  },
  {
    number: '03',
    title: 'Launch & Grow',
    text: 'We deploy your solution and optimize it for performance, visibility and measurable results.',
    Icon: Rocket,
    image: '/images/process/launch-grow.jpg',
    alt: 'Laptop showing a growth chart',
  },
  {
    number: '04',
    title: 'Support & Evolve',
    text: 'We stay with you for the long run, offering ongoing support and continuous improvements.',
    Icon: Headset,
    image: '/images/process/support-evolve.jpg',
    alt: 'Notebook and pen on a desk',
  },
]