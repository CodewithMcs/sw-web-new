import { motion, useReducedMotion } from 'framer-motion'
import { Clapperboard, ClipboardList, Search, Users } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

const icons = [ClipboardList, Search, Users, Clapperboard]

/**
 * How a collaboration works, as four connected steps. A gold line draws
 * across (or down, on phones) the steps as the section scrolls into view.
 */
export default function Approach() {
  const { t } = useI18n()
  const a = t.approach
  const reduce = useReducedMotion()
  const { container, item, viewport } = useScrollAnimation({ stagger: 0.14 })

  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#FFF8EB_0%,#ffffff_100%)] py-16 sm:py-20"
    >
      <div aria-hidden className="absolute -top-32 left-1/2 h-64 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_181_27/0.18),transparent)]" />
      <div className="container-x relative">
        <SectionTitle id="approach-title" eyebrow={a.eyebrow} title={a.h2[0]} highlight={a.h2[1]} text={a.text} />

        <motion.ol
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-4 lg:gap-6"
        >
          {/* Connector: across the icons on large screens, down the left edge on phones. */}
          <span aria-hidden className="absolute top-[3.25rem] right-[12.5%] left-[12.5%] hidden h-0.5 rounded bg-[#E99A00]/15 lg:block">
            <motion.span
              className="block h-full origin-left rounded bg-gradient-to-r from-[#FFB51B] to-[#E99A00]"
              initial={{ scaleX: reduce ? 1 : 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          </span>
          <span aria-hidden className="absolute top-8 bottom-8 left-[2.35rem] w-0.5 rounded bg-[#E99A00]/20 sm:hidden" />

          {a.steps.map((s, i) => {
            const Icon = icons[i]
            return (
              <motion.li
                key={s.title}
                variants={item}
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="group relative flex gap-4 rounded-3xl border border-[#FFB51B]/20 bg-white p-5 shadow-[0_18px_40px_-26px_rgb(233_154_0/0.6)] transition-shadow hover:shadow-[0_26px_50px_-22px_rgb(233_154_0/0.7)] sm:flex-col sm:gap-0 sm:p-6 lg:items-center lg:text-center"
              >
                <div className="relative z-10 flex shrink-0 items-center sm:justify-between lg:justify-center">
                  <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-[#FFB51B] to-[#E99A00] text-white shadow-[0_10px_22px_-10px_rgb(233_154_0/0.9)] ring-4 ring-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon aria-hidden className="size-6" strokeWidth={2} />
                  </span>
                  <span
                    aria-hidden
                    className="font-display text-4xl font-extrabold text-[#E99A00]/15 max-sm:hidden lg:absolute lg:-top-3 lg:-right-16"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="min-w-0 sm:mt-5">
                  <p className="text-xs font-bold tracking-[0.14em] text-[#E99A00] uppercase sm:hidden">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-display text-lg leading-snug font-bold text-[#071B35] sm:text-xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#687386] sm:text-[0.95rem]">{s.text}</p>
                </div>
              </motion.li>
            )
          })}
        </motion.ol>
      </div>
    </section>
  )
}
