import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Clapperboard } from 'lucide-react'
import { img, site } from '../data/site'
import { useI18n } from '../i18n'

const ease = [0.22, 1, 0.36, 1]

// Camera operator filming an actress on set (Unsplash, demo image).
const heroId = '1532800783378-1bed60adaf58'
const heroSrcSet = [640, 1024, 1440].map((w) => `${img(heroId, w)} ${w}w`).join(', ')

export default function Hero() {
  const { t } = useI18n()
  const h = t.hero
  const [f1, f2] = t.about.facts
  const reduce = useReducedMotion()

  const fade = (delay, y = 14) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.1 + delay, ease },
  })

  return (
    <section id="home" className="relative isolate overflow-hidden bg-white xl:min-h-[94svh]">
      {/* Photo bleeds to the right edge on large screens; sits under the text on phones. */}
      <motion.div {...fade(0.2, 0)} className="relative h-72 sm:h-96 xl:absolute xl:inset-y-0 xl:right-0 xl:h-auto xl:w-[46%]">
        <img
          src={img(heroId, 1024)}
          srcSet={heroSrcSet}
          sizes="(min-width: 1280px) 46vw, 100vw"
          alt={`${h.imageAlt} (${t.demoImage})`}
          fetchPriority="high"
          decoding="async"
          width="1024"
          height="1200"
          className="h-full w-full object-cover object-[55%_35%] xl:rounded-bl-[4rem]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white xl:hidden" />
      </motion.div>

      <div className="container-x relative pb-16 xl:flex xl:min-h-[94svh] xl:items-center xl:pt-28 xl:pb-16">
        <div className="-mt-16 xl:mt-0 xl:w-[52%] xl:pr-10">
          <motion.span {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-lavender px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-accent uppercase">
            <Clapperboard aria-hidden className="size-3.5" /> {h.eyebrow}
          </motion.span>

          <motion.h1 {...fade(0.08)} className="mt-6 font-display text-[2.4rem] leading-[1.07] text-balance text-ink sm:text-6xl xl:text-[3.9rem]">
            {h.h1[0]}
            <em className="text-accent">{h.h1[1]}</em>
            {h.h1[2]}
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
            {h.text}
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={site.exploreTalentUrl} target="_blank" rel="noopener" className="btn-primary group min-h-13 rounded-xl px-7 text-center text-[0.95rem]">
              {h.explore}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn-ghost min-h-13 rounded-xl px-7 text-center text-[0.95rem]">
              {h.collaborate}
            </a>
          </motion.div>

          <motion.dl {...fade(0.32)} className="mt-12 grid max-w-xl grid-cols-2 divide-x divide-ink/10 border-t border-ink/10 pt-6">
            {[f1, f2].map((f, i) => (
              <div key={f.label} className={`flex flex-col-reverse justify-end ${i ? 'pl-6' : 'pr-6'}`}>
                <dt className="mt-1 text-sm leading-snug text-muted">{f.label}</dt>
                <dd className="font-display text-4xl font-extrabold text-accent">{f.value}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.ul {...fade(0.38)} aria-label={h.categoriesLabel} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-ink/75">
            {h.categories.map((c) => (
              <li key={c} className="inline-flex items-center gap-1.5">
                <CheckCircle2 aria-hidden className="size-4 text-accent" /> {c}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
