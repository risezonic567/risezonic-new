import { Activity, BarChart3, Code2, Mail, Megaphone, Search, Share2, Sparkles } from 'lucide-react'

const make = (slug, title, Icon, description, image, points = []) => ({
  id: slug,
  slug,
  title,
  Icon,
  description,
  image,
  points,
  path: `/services/${slug}`,
})

const services = [
  make(
    'branding',
    'Branding',
    Sparkles,
    'We build memorable brand identities, from logos to guidelines, that make your business look established and trustworthy.',
    'https://res.cloudinary.com/vh1mtk64/image/upload/v1797597176/branding.jpg',
    ['Logo design', 'Colours and typography', 'Brand guidelines', 'Social and print templates']
  ),
  make(
    'social-media',
    'Social media',
    Share2,
    'Reels, posts and community management that grow your audience and turn followers into paying customers.',
    'https://res.cloudinary.com/vh1mtk64/image/upload/v1797597183/social-media.jpg',
    ['Content calendar', 'Posts and reels', 'Community replies', 'Performance report']
  ),
  make(
    'seo',
    'SEO',
    Search,
    'Technical and content SEO that helps your website rank higher on Google and bring steady organic traffic.',
    'https://res.cloudinary.com/vh1mtk64/image/upload/v1797597182/seo.jpg',
    ['Website audit', 'Keyword research', 'On-page and technical fixes', 'Ranking and traffic report']
  ),

  make(
    'email-marketing',
    'Email marketing',
    Mail,
    'Automated email campaigns that nurture leads and bring past customers back to buy again.',
    'https://res.cloudinary.com/vh1mtk64/image/upload/v1797597178/email-marketing.jpg',
    ['Email templates', 'Audience segments', 'Automated sequences', 'Open and click report']
  ),
  make(
    'google-ads',
    'Google Ads',
    Megaphone,
    'Search and display campaigns built to bring qualified leads and sales at a lower cost.',
    'https://res.cloudinary.com/vh1mtk64/image/upload/v1797597181/google-ads.jpg',
    ['Keyword planning', 'Ad copy', 'Conversion tracking', 'Budget and bid optimisation']
  ),
  make(
    'content',
    'Content',
    Activity,
    'Blogs, landing pages and copy that attract the right visitors and rank for searches that matter.',
    'https://res.cloudinary.com/vh1mtk64/image/upload/v1797597177/content.jpg',
    ['Topic planning', 'Blog writing', 'Landing page copy', 'On-page SEO for content']
  ),
  make(
    'web-development',
    'Web development',
    Code2,
    'Fast, mobile-friendly, SEO-ready websites and apps built to turn visitors into enquiries.',
    'https://res.cloudinary.com/vh1mtk64/image/upload/v1797597185/web-development.jpg',
    ['Page planning and design', 'Mobile-friendly build', 'Basic SEO setup', 'Testing and launch']
  ),
]

// 8 words ke baad "..." lagata hai (chhoti ho to jaisi hai waisi)
export const shortText = (text, maxWords = 8) => {
  const words = text.trim().split(/\s+/)
  return words.length <= maxWords ? text : `${words.slice(0, maxWords).join(' ')}...`
}

export default services
