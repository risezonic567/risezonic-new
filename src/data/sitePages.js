import { lazy } from 'react'
import services from './services'

const mainPages = [
  { title: 'Home', path: '/' },
  { title: 'About', path: '/about' },
  { title: 'Services', path: '/services' },
  { title: 'Contact', path: '/contact' },
]

const toSlug = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

export const autoPages = Object.entries(import.meta.glob('../pages/auto/*.jsx')).map(([file, load]) => {
  const name = file.split('/').pop().replace('.jsx', '')
  return {
    title: name.replace(/([a-z0-9])([A-Z])/g, '$1 $2'),
    path: `/${toSlug(name)}`,
    Component: lazy(load),
  }
})

const blogFile = Object.values(import.meta.glob('./blogs.js', { eager: true }))[0]
const blogs = blogFile?.default ?? []

export const sitemapGroups = [
  { heading: 'Main pages', links: [...mainPages, ...autoPages] },
  { heading: 'Services', links: services.map(({ title, path }) => ({ title, path })) },
  { heading: 'Blogs', links: blogs.map(({ title, slug }) => ({ title, path: `/blog/${slug}` })) },
].filter((group) => group.links.length)