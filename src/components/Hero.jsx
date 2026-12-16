import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { img, site } from '../data/site'
import { useI18n } from '../i18n'

const ease = [0.22, 1, 0.36, 1]

// Camera operator filming an actress on set (Unsplash, demo image).
const heroId = '1532800783378-1bed60adaf58'
const heroSrcSet = [640, 1024, 1440, 1920].map((w) => `${img(heroId, w)} ${w}w`).join(', ')

export default function Hero() {
  const { t } = useI18n()
  const h = t.hero
  const reduce = useReducedMotion()

  const fade = (delay) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.1 + delay, ease },
  })

  return (
    <section id="home" className="theme-dark relative isolate flex min-h-[88svh] items-center overflow-hidden bg-espresso">
      <img
        src={img(heroId, 1440)}
        srcSet={heroSrcSet}
        sizes="100vw"
        alt={`${h.imageAlt} (${t.demoImage})`}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_30%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso via-espresso/85 to-espresso/30" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-espresso/80 to-transparent" />

      <div className="container-x relative pt-32 pb-20 lg:pb-24">
        <motion.span {...fade(0)} className="eyebrow">
          <span className="h-px w-8 bg-gold" /> {h.eyebrow}
        </motion.span>

        <motion.h1
          {...fade(0.08)}
          className="mt-5 max-w-3xl font-display text-[2.4rem] text-balance sm:text-6xl lg:text-[4.25rem]"
        >
          {h.h1[0]}
          <em className="text-accent">{h.h1[1]}</em>
          {h.h1[2]}
        </motion.h1>

        <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
          {h.text}
        </motion.p>

        <motion.div {...fade(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a href={site.exploreTalentUrl} target="_blank" rel="noopener" className="btn-primary group min-h-13 px-7 text-center text-[0.95rem]">
            {h.explore}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#contact" className="btn-ghost min-h-13 px-7 text-center text-[0.95rem]">
            {h.collaborate}
          </a>
        </motion.div>

        <motion.ul
          {...fade(0.32)}
          aria-label={h.categoriesLabel}
          className="mt-12 flex max-w-3xl flex-wrap gap-x-6 gap-y-3 border-t border-ink/15 pt-6 text-sm font-medium text-ink/80"
        >
          {h.categories.map((c) => (
            <li key={c} className="inline-flex items-center gap-2">
              <CheckCircle2 aria-hidden className="size-4 text-accent" /> {c}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
