import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { SITE, SEO_DATA } from './seoData'

export default function SEO() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = SEO_DATA[path]

if (!page) {
  return (
    <Helmet>
      <title>{`Page Not Found | ${SITE.name}`}</title>
      <meta name="robots" content="noindex" />
    </Helmet>
  )
}

  const url = `${SITE.url}${path}`
  const image = `${SITE.url}${page.image || SITE.image}`

  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="robots" content={page.robots || 'index, follow'} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={page.type || 'website'} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />

      {page.schema && (
        <script type="application/ld+json">{JSON.stringify(page.schema)}</script>
      )}
    </Helmet>
  )
}