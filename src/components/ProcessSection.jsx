import { motion, useReducedMotion } from 'framer-motion'
import { processContent, processSteps } from '../data/processSteps.js'

function ProcessRow({ step, index, reduce }) {
  const reverse = index % 2 === 1
  const { Icon } = step
  const dir = reverse ? 1 : -1 // normal row: text left (-), image right (+)
  const ease = [0.22, 1, 0.36, 1]

  return (
    <li className={`process-row${reverse ? ' is-reverse' : ''}`}>
      <motion.div
        className="process-body"
        initial={reduce ? false : { opacity: 0, x: 60 * dir }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease }}
      >
        <motion.span
          className="process-icon"
          initial={reduce ? false : { opacity: 0, scale: 0.5, rotate: -25 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.35 }}
        >
          <Icon size={30} strokeWidth={1.6} />
        </motion.span>
        <div>
          <h3 className="process-title">
            <span className="process-num">{step.number}.</span> {step.title}
          </h3>
          <motion.span
            className="process-rule"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          />
          <p className="process-text">{step.text}</p>
        </div>
      </motion.div>

      <motion.div
        className="process-media"
        initial={reduce ? false : { opacity: 0, x: -60 * dir }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease }}
      >
        <motion.img
          src={step.image}
          alt={step.alt}
          width="800"
          height="520"
          loading="lazy"
          decoding="async"
          draggable={false}
          initial={reduce ? false : { scale: 1.2 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease }}
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
      </motion.div>
    </li>
  )
}

export default function ProcessSection() {
  const reduce = useReducedMotion()

  const head = { hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.12 } } }
  const rise = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  }

  return (
    <section id="process" className="process-section py-20 lg:py-28" aria-labelledby="process-heading">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          variants={head}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.div variants={rise} className="flex items-center justify-center gap-4">
            <span className="process-line" aria-hidden="true" />
            <span className="process-eyebrow text-xs font-semibold uppercase">{processContent.eyebrow}</span>
            <span className="process-line" aria-hidden="true" />
          </motion.div>
          <motion.h2 id="process-heading" variants={rise} className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {processContent.title}
          </motion.h2>
          <motion.p variants={rise} className="process-muted mt-5 text-base leading-relaxed sm:text-lg">
            {processContent.text}
          </motion.p>
        </motion.div>

        <ol className="process-list mt-12">
          {processSteps.map((step, i) => (
            <ProcessRow key={step.number} step={step} index={i} reduce={reduce} />
          ))}
        </ol>
      </div>
    </section>
  )
}