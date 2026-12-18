import { Link } from 'react-router-dom'

export default function ComingSoon({ title }) {
  return (
    <section className="grid min-h-[70vh] place-items-center px-5 pb-16 pt-32 text-center">
      <div>
        <h1 className="font-heading text-4xl font-bold text-main sm:text-5xl">{title}</h1>
        <p className="mt-4 text-muted">Coming soon.</p>
        <Link
          to="/"
          className="hero-btn-primary mt-8 inline-flex min-h-12 items-center rounded-full px-6 text-sm font-bold"
        >
          Back to home
        </Link>
      </div>
    </section>
  )
}