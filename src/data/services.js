import { Activity, BarChart3, Code2, Mail, Megaphone, Search, Share2, Sparkles } from 'lucide-react'

const make = (slug, title, Icon, description) => ({
  id: slug,
  slug,
  title,
  Icon,
  description,
  image: `/images/services/${slug}.jpg`,
  path: `/services/${slug}`,
})

const services = [
  make('branding', 'Branding', Sparkles, 'We build memorable brand identities, from logos to guidelines, that make your business look established and trustworthy.'),
  make('social-media', 'Social media', Share2, 'Reels, posts and community management that grow your audience and turn followers into paying customers.'),
  make('seo', 'SEO', Search, 'Technical and content SEO that helps your website rank higher on Google and bring steady organic traffic.'),
  make('analytics', 'Analytics', BarChart3, 'Clear dashboards and tracking so you always know which campaigns work and where your money goes.'),
  make('email-marketing', 'Email marketing', Mail, 'Automated email campaigns that nurture leads and bring past customers back to buy again.'),
  make('google-ads', 'Google Ads', Megaphone, 'Search and display campaigns built to bring qualified leads and sales at a lower cost.'),
  make('content', 'Content', Activity, 'Blogs, landing pages and copy that attract the right visitors and rank for searches that matter.'),
  make('web-development', 'Web development', Code2, 'Fast, mobile-friendly, SEO-ready websites and apps built to turn visitors into enquiries.'),
]

// 8 words ke baad "..." lagata hai (chhoti ho to jaisi hai waisi)
export const shortText = (text, maxWords = 8) => {
  const words = text.trim().split(/\s+/)
  return words.length <= maxWords ? text : `${words.slice(0, maxWords).join(' ')}...`
}

export default services