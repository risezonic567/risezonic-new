import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { sitemapGroups } from '../data/sitePages'

export default function Sitemap() {
  return (
    <section className="min-h-screen bg-[#f5f4ec] px-5 pb-16 pt-32 text-[#24402a]">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-4xl font-bold sm:text-5xl">
          Site<em className="text-[#6f8a5f]">map</em>
        </h1>
        <p className="mt-3 text-[#4b5a4e]">All pages of our website in one place.</p>

        {sitemapGroups.map(({ heading, links }) => (
          <div key={heading} className="mt-10">
            <h2 className="border-b border-[#2f4a33]/20 pb-2 text-xl font-bold">{heading}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {links.map(({ title, path }) => (
                <li key={path}>
                  <Link to={path} className="group flex h-full items-center justify-between gap-3 rounded-xl border border-[#2f4a33]/20 px-5 py-4 transition hover:-translate-y-1 hover:bg-white hover:shadow-md">
                    <span>
                      <span className="block font-semibold">{title}</span>
                      <span className="text-xs text-[#6f8a5f]">{path}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition group-hover:rotate-45" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}