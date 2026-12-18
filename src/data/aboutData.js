import { Megaphone, Search, Target, TrendingUp } from 'lucide-react'

export const aboutContent = {
  eyebrow: 'We provide digital marketing solutions that work.',
  title: 'Streamlined Digital Marketing Services for Growing Businesses',
  body: 'At Risezonic, we are a top digital marketing agency in Delhi NCR, India, focused on data-driven strategies, innovative ideas and measurable results. From SEO and social media marketing to content creation and paid campaigns, we help businesses build a stronger online presence and achieve sustainable growth.',
  award: {
    title: 'International Awards 2024',
    subtitle: 'With 8 years of experience',
    text: 'Recognized for excellence in digital marketing and delivering real business impact.',
  },
  cta: { label: 'Know More', path: '/services' },
}

// depth: mouse parallax strength (negative = opposite direction)
export const floatingCards = [
  { label: 'Grow Your Business', icon: TrendingUp, position: 'left-[2%] top-[5%]', depth: 36 },
  { label: 'Target Audience', icon: Target, position: 'right-[3%] top-[10%]', depth: -28 },
  { label: 'SEO Optimization', icon: Search, position: 'left-0 top-[38%]', depth: 44 },
  { label: 'Online Marketing', icon: Megaphone, position: 'left-[4%] top-[64%]', depth: -34 },
]