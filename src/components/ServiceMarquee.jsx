import { motion, useReducedMotion } from 'framer-motion'
import services, { shortText } from '../data/services.js'
import LiveGrowthCard from './LiveGrowthCard.jsx'

const columns = [
  { services: [services[0], services[1], services[2]], speed: 28, direction: 'up', id: 'services' },
  { services: [services[3], services[4], services[5]], speed: 34, direction: 'down', id: 'work' },
  { services: [services[6], services[7], services[0]], speed: 30, direction: 'up', id: 'process' },
]

function ServiceCard({ service }) {
  const { Icon, title, description, image } = service

  // Baad me click lagana ho to <article> ko <Link to={service.path}> bana dena
  return (
    <article className="service-card flex shrink-0 flex-col overflow-hidden rounded-2xl text-left">
      <div className="service-card-media relative h-20 sm:h-28">
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
        <span className="service-card-icon absolute left-3 top-3 grid size-8 place-items-center rounded-lg">
          <Icon size={18} strokeWidth={1.8} />
        </span>
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="font-heading text-xs font-semibold leading-tight sm:text-sm">{title}</h3>
        <p className="service-card-text mt-1 text-[10px] leading-snug sm:text-xs">{shortText(description, 8)}</p>
      </div>
    </article>
  )
}

export default function ServiceMarquee() {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div className={`marquee-window${reduceMotion ? ' marquee-still' : ''}`} initial={reduceMotion ? false : { opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.22, ease: 'easeOut' }}>
      <div className="marquee-mask absolute inset-0 grid grid-cols-3 gap-2 overflow-hidden sm:gap-3" role="region" aria-label="Our services">
        {columns.map((column) => (
          <div className={`relative scroll-mt-28 overflow-hidden${column.direction === 'down' ? ' marquee-column-down' : ''}`} key={column.id} id={column.id}>
            <div className="marquee-track" style={reduceMotion ? undefined : { animationDuration: `${column.speed}s` }}>
              {[0, 1].map((sequence) => (
                <div className="marquee-sequence flex shrink-0 flex-col gap-2 sm:gap-4" key={sequence} aria-hidden={sequence === 1}>
                  {column.services.map((service, index) => <ServiceCard key={`${service.title}-${index}`} service={service} />)}
                </div>
              ))}
            </div>
            {column.id === 'process' && <span className="absolute left-0 top-1/2 scroll-mt-28" id="blog" />}
          </div>
        ))}
      </div>
      <LiveGrowthCard />
    </motion.div>
  )
}