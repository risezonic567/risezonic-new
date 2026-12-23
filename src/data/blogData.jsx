import siteConfig from "../config/siteConfig"


const blogData = [
  {
    id: 1,
    title: "Digital Marketing for Small Business: Where Should You Start?",
    slug: "digital-marketing-guide-for-small-business",
    author: "Risezonic",
    date: "23 December 2026",
    category: "Digital Marketing",
    thumbnail: "/images/blog/digital-marketing-guide.webp",
    metaTitle: "Digital Marketing for Small Business | Risezonic",
    metaDescription: "A simple guide to SEO, social media and paid ads to help your small business get more leads.",
    metaKeywords: "digital marketing, SEO, social media, paid ads, small business",
    canonical: `${siteConfig.domain}/blog/digital-marketing-guide-for-small-business`,
    content: (
      <div className="space-y-6 text-[#555] leading-8">
        <p>
          Most small businesses know they should be online, but not where to begin. You do not need to do everything at once. Start with the basics and grow step by step.
        </p>

        <h2 className="text-2xl font-semibold text-[#213a28]">1. Fix your website first</h2>
        <p>Your website should load fast, look good on mobile and make it easy to contact you.</p>

        <h2 className="text-2xl font-semibold text-[#213a28]">2. Work on SEO</h2>
        <p>SEO helps people find you on Google. Use clear titles, useful content and keep your Google Business Profile updated.</p>

        <h2 className="text-2xl font-semibold text-[#213a28]">3. Stay active on social media</h2>
        <p>Pick one or two platforms where your customers spend time, and post regularly.</p>

        <h2 className="text-2xl font-semibold text-[#213a28]">4. Use paid ads carefully</h2>
        <p>Start with a small budget, track which ads bring enquiries, and spend more only on what works.</p>

        <h2 className="text-2xl font-semibold text-[#213a28]">Final thought</h2>
        <p>Consistency matters more than doing everything. Choose one goal, measure it every month and improve.</p>
      </div>
    ),
  },

{
    id: 2,
    slug: 'seo-basics-for-beginners',
    title: 'SEO Basics for Beginners',
    category: 'SEO',
    author: 'Risezonic',
    date: '22 December 2026',
    thumbnail: "", // ise apni image path se badlein
    metaTitle: 'SEO Basics for Beginners',
    metaDescription: 'Learn the basics of SEO.',
    content: <p>Test content</p>,
},

];

export default blogData;