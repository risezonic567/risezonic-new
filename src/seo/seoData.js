import siteConfig from '../config/siteConfig'
import services from '../data/services'
import blogData from '../data/blogData'
import { autoPages } from '../data/sitePages'

export const SITE = {
  name: 'Risezonic',
  url: siteConfig.domain.replace(/\/+$/, ''),
  image: '/og-image.jpg',
}

const page = (title, description, extra = {}) => ({
  title: `${title} | ${SITE.name}`,
  description,
  ...extra,
})

const staticPages = {
  '/': page('Web Development & Digital Marketing', 'Risezonic builds websites and helps businesses grow online with SEO, ads and social media.'),
  '/about': page('About Us', 'Know more about the Risezonic team and how we work.'),
  '/services': page('Our Services', 'Branding, SEO, social media, Google Ads, content and web development services.'),
  '/package': page('Packages', 'Explore Risezonic packages for websites and digital marketing.'),
  '/blog': page('Blog', 'Tips and guides on SEO, digital marketing and websites.'),
  '/contact': page('Contact Us', 'Get in touch with Risezonic for a free quote.'),
  '/sitemap': page('Sitemap', 'All pages of the Risezonic website.'),
  '/privacy-policy': page('Privacy Policy', 'How Risezonic collects, uses and protects your information.'),
  '/terms-condition': page('Terms and Conditions', 'Terms for using the Risezonic website and services.'),
}

const autoSeo = Object.fromEntries(
  autoPages.map(({ path, title }) => [path, page(title, `${title} by ${SITE.name}.`)]),
)

const serviceSeo = Object.fromEntries(
  services.map((s) => [s.path, page(`${s.title} Services`, s.description, { image: s.image })]),
)

const blogSeo = Object.fromEntries(
  blogData.map((b) => [
    `/blog/${b.slug}`,
    {
      title: b.metaTitle || `${b.title} | ${SITE.name}`,
      description: b.metaDescription,
      image: b.thumbnail || SITE.image,
      type: 'article',
    },
  ]),
)

export const SEO_DATA = { ...autoSeo, ...staticPages, ...serviceSeo, ...blogSeo }