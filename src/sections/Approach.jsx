import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

/**
 * Trust section: how a collaboration works, step by step. Used instead of
 * testimonials until genuine client quotes are available.
 */
export default function Approach() {
  const { t } = useI18n()
  const a = t.approach
  const { container, item, viewport } = useScrollAnimation({ stagger: 0.12 })

  return (
    <section id="approach" className="section overflow-hidden bg-mist" aria-labelledby="approach-title">
      <div className="container-x">
        <SectionTitle id="approach-title" eyebrow={a.eyebrow} title={a.h2[0]} highlight={a.h2[1]} text={a.text} />

        <motion.ol
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8"
        >
          {/* connecting line on large screens */}
          <span aria-hidden className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent lg:block" />
          {a.steps.map((s, i) => (
            <motion.li key={s.title} variants={item} className="relative text-center">
              <span className="relative mx-auto grid size-14 place-items-center rounded-full border border-gold/50 bg-stage font-display text-2xl text-gold shadow-[0_0_30px_-6px_rgb(245_170_32/0.5)]">
                {i + 1}
              </span>
              <h3 className="mt-6 font-display text-[1.65rem] leading-none tracking-wide">{s.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted sm:text-[0.95rem]">{s.text}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
