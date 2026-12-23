import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, User } from 'lucide-react'
import blogData from '../data/blogData'

// newest first
const sortedBlogs = [...blogData].sort((a, b) => new Date(b.date) - new Date(a.date))

export default function BlogDetails() {
    const { slug } = useParams()
    const blog = blogData.find((item) => item.slug === slug)

    // dusra blog open karne par page top se shuru ho
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [slug])

    if (!blog) {
        return (
            <section className="px-4 pt-40 pb-20 text-center text-white">
                <h1 className="text-3xl font-bold">Blog nahi mila</h1>
                <Link to="/blog" className="mt-4 inline-block underline">Back to blogs</Link>
            </section>
        )
    }

    const others = sortedBlogs.filter((item) => item.slug !== slug)

    return (
        <div className="mx-auto max-w-6xl px-4 pt-40 pb-20">
            <title>{blog.metaTitle}</title>
            <meta name="description" content={blog.metaDescription} />
            <link rel="canonical" href={blog.canonical} />

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
                <article>
                    <Link to="/blog" className="inline-flex items-center gap-2 text-[#b5c6a4] hover:text-white">
                        <ArrowLeft size={18} /> Back to blogs
                    </Link>

                    <span className="mt-6 block text-sm text-[#b5c6a4]">{blog.category}</span>
                    <h1 className="mt-2 text-3xl font-bold text-white md:text-5xl">{blog.title}</h1>

                    <div className="mt-4 flex flex-wrap gap-6 text-sm text-white/70">
                        <span className="flex items-center gap-2"><User size={16} />{blog.author}</span>
                        <span className="flex items-center gap-2"><CalendarDays size={16} />{blog.date}</span>
                    </div>

                    <img src={blog.thumbnail} alt={blog.title} className="mt-8 h-64 w-full rounded-3xl object-cover md:h-96" />

                    <div className="mt-8 rounded-3xl bg-[#ecebe4] p-6 md:p-10">{blog.content}</div>
                </article>

                {others.length > 0 && (
                    <aside className="h-fit rounded-3xl bg-[#ecebe4] p-6 lg:sticky lg:top-28">
                        <h2 className="text-xl font-semibold text-[#213a28]">Latest blogs</h2>
                        <ul className="mt-4 divide-y divide-[#213a28]/15">
                            {others.slice(0, 5).map((item) => (
                                <li key={item.id}>
                                    <Link to={`/blog/${item.slug}`} className="group flex gap-3 py-4">
                                        <img src={item.thumbnail} alt="" loading="lazy" className="h-16 w-20 shrink-0 rounded-xl object-cover" />
                                        <div>
                                            <h3 className="line-clamp-2 text-sm font-medium text-[#213a28] group-hover:underline">{item.title}</h3>
                                            <p className="mt-1 text-xs text-gray-500">{item.date}</p>
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </aside>
                )}
            </div>

            {others.length > 0 && (
                <section className="mt-20 border-t border-white/15 pt-10">
                    <h2 className="text-3xl font-bold text-white">More latest blogs</h2>
                    <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {others.slice(0, 3).map((item) => (
                            <Link key={item.id} to={`/blog/${item.slug}`} className="group">
                                <img src={item.thumbnail} alt={item.title} loading="lazy" className="h-48 w-full rounded-2xl object-cover" />
                                <p className="mt-3 text-sm text-white/60">{item.date}</p>
                                <h3 className="mt-1 line-clamp-2 text-lg font-semibold text-white group-hover:text-[#b5c6a4]">{item.title}</h3>
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}