import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Clapperboard, Handshake } from 'lucide-react'
import { site } from '../data/site'
import { useI18n } from '../i18n'
import CinematicVisual from './hero/CinematicVisual'
import Statistics from './hero/Statistics'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const { t } = useI18n()
  const h = t.hero
  const reduce = useReducedMotion()

  const fade = (delay) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay: 0.1 + delay, ease },
  })

  const stats = [
    { value: `${t.about.facts[0].value}+`, label: t.about.facts[0].label },
    { value: '500+', label: h.statProjects },
    { value: '1000+', label: h.statProfessionals },
  ]

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[linear-gradient(110deg,#ffffff_0%,#ffffff_38%,#FFF8EB_100%)]"
    >
      <div className="container-x relative grid items-center gap-2 pt-2 pb-14 sm:pb-20 xl:min-h-[620px] xl:grid-cols-2 xl:gap-0 xl:pt-12 xl:pb-20">
        <div className="relative z-10 max-w-2xl xl:pt-0">
          <motion.span
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFF1D2] px-4 py-1.5 text-xs font-bold tracking-[0.1em] text-[#15243A] uppercase shadow-[0_4px_14px_-6px_rgb(233_154_0/0.5)]"
          >
            <Clapperboard aria-hidden className="size-4 text-[#E99A00]" /> {h.eyebrow}
          </motion.span>

          <motion.h1
            {...fade(0.08)}
            className="mt-5 font-display text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.03em] text-balance text-[#071B35] sm:text-6xl xl:text-[4.4rem]"
          >
            {h.h1[0]}
            <em className="bg-gradient-to-r from-[#E99A00] to-[#FFB51B] bg-clip-text text-transparent">{h.h1[1]}</em>
            {h.h1[2]}
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-[#687386] sm:text-lg">
            {h.text}
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={site.exploreTalentUrl}
              target="_blank"
              rel="noopener"
              className="shine group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-b from-[#FFC23D] to-[#F2A20C] px-7 text-center text-[0.95rem] font-bold text-[#071B35] shadow-[0_16px_32px_-12px_rgb(233_154_0/0.85)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_36px_-12px_rgb(233_154_0/0.95)]"
            >
              {h.explore}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-2xl border border-[#E99A00]/40 bg-white px-7 text-center text-[0.95rem] font-bold text-[#071B35] shadow-[0_8px_20px_-12px_rgb(7_27_53/0.35)] transition hover:-translate-y-0.5 hover:border-[#E99A00]"
            >
              <Handshake aria-hidden className="size-5 text-[#E99A00] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" /> {h.collaborate}
            </a>
          </motion.div>

          <motion.div {...fade(0.32)}>
            <Statistics items={stats} className="mt-10 max-w-xl" />
          </motion.div>
        </div>

        {/* Below xl the visual sits under the text; from xl it fills the right half to the screen edge. */}
        <div className="relative order-first -mx-5 sm:-mx-8 xl:order-none xl:absolute xl:inset-y-0 xl:right-[calc((100vw-80rem)/-2)] xl:left-1/2 xl:mx-0 xl:flex xl:items-center">
          <CinematicVisual alt={h.visualAlt} className="mx-auto -mb-6 w-full max-w-2xl sm:-mb-10 xl:mb-0 xl:max-w-none" />
        </div>
      </div>

      {/* White wave leading into Our Services. */}
      <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-10 w-full text-white sm:h-16">
        <path fill="currentColor" d="M0 80V48C240 8 480 0 720 16s480 48 720 16v48Z" />
      </svg>
    </section>
  )
}
