import { Link } from 'react-router-dom'
import { ArrowUpRight, CalendarDays } from 'lucide-react'
import blogData from '../data/blogData'

export default function Blog() {
    return (
        <section className="mx-auto max-w-6xl px-4 pt-36 pb-20">
            {/* Compact Hero */}
            <div className="mb-12 flex flex-col gap-4 border-b border-white/15 pb-8 md:flex-row md:items-end md:justify-between">
                <div>
                    <span className="inline-block rounded-full border border-white/20 px-3.5 py-1 text-xs font-medium text-[#b5c6a4]">
                        Our Blog
                    </span>
                    <h1 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
                        Ideas, tips and stories
                    </h1>
                </div>
                <p className="max-w-sm text-sm text-white/70">
                    Fresh reads to help you learn something new.
                </p>
            </div>

            {/* Original Grid & Card Logic */}
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {blogData.map((blog) => (
                    <Link
                        key={blog.id}
                        to={`/blog/${blog.slug}`}
                        className="group flex flex-col overflow-hidden rounded-3xl bg-[#ecebe4] shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                    >
                        <div className="relative h-56 overflow-hidden">
                            <img
                                src={blog.thumbnail}
                                alt={blog.title}
                                loading="lazy"
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            />
                            <span className="absolute top-4 left-4 rounded-full bg-[#213a28] px-3 py-1 text-xs font-medium text-white">
                                {blog.category}
                            </span>
                        </div>

                        <div className="flex flex-1 flex-col p-6">
                            <p className="flex items-center gap-2 text-sm text-gray-500">
                                <CalendarDays size={16} />
                                {blog.date}
                            </p>
                            <h2 className="mt-3 line-clamp-2 text-xl font-semibold text-[#213a28]">
                                {blog.title}
                            </h2>
                            <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">
                                {blog.metaDescription}
                            </p>

                            <div className="mt-auto flex items-center justify-between pt-6">
                                <span className="font-medium text-[#213a28]">Read more</span>
                                <span className="rounded-full bg-[#86a06e] p-2 text-white transition group-hover:rotate-45 group-hover:bg-[#213a28]">
                                    <ArrowUpRight size={18} />
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Minimal Bottom Card */}
            <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#ecebe4] px-6 py-5 text-[#213a28] sm:flex-row sm:items-center">
                <p className="text-sm font-medium">
                    Showing <span className="font-bold">{blogData.length}</span> articles
                </p>
                <a
                    href="#top"
                    onClick={(e) => {
                        e.preventDefault()
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-white transition hover:bg-[#86a06e]"
                >
                    Back to top
                    <ArrowUpRight size={16} />
                </a>
            </div>
        </section>
    )
}