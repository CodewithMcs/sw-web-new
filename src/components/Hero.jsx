import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Clapperboard } from 'lucide-react'
import { img, site } from '../data/site'
import { useI18n } from '../i18n'

const ease = [0.22, 1, 0.36, 1]

// Camera operator filming an actress on set, plus a studio headshot (Unsplash, demo images).
const heroId = '1532800783378-1bed60adaf58'
const headshotId = '1534528741775-53994a69daeb'
const heroSrcSet = [480, 800, 1200].map((w) => `${img(heroId, w)} ${w}w`).join(', ')

export default function Hero() {
  const { t } = useI18n()
  const h = t.hero
  const fact = t.about.facts[0]
  const reduce = useReducedMotion()

  const fade = (delay, y = 14) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.1 + delay, ease },
  })

  return (
    <section id="home" className="relative isolate overflow-hidden border-b border-ink/[0.06] bg-white">
      {/* Soft gold glow and a faint grid give the navy depth without an image behind the text. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(55%_55%_at_85%_15%,rgb(245_170_32/0.18),transparent_70%),radial-gradient(45%_55%_at_0%_100%,rgb(233_238_245/1),transparent_75%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(rgb(13_27_46)_1px,transparent_1px),linear-gradient(90deg,rgb(13_27_46)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="container-x grid items-center gap-12 pt-32 pb-16 sm:pt-36 xl:min-h-[92svh] xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:gap-14 xl:pt-32 xl:pb-20">
        <div>
          <motion.span {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-lavender px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-accent uppercase">
            <Clapperboard aria-hidden className="size-3.5" /> {h.eyebrow}
          </motion.span>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 max-w-2xl font-display text-[2.4rem] leading-[1.08] text-balance text-ink sm:text-6xl lg:text-[4rem]"
          >
            {h.h1[0]}
            <em className="relative z-0 text-accent">{h.h1[1]}<span aria-hidden className="absolute inset-x-0 bottom-[0.08em] -z-10 h-[0.28em] rounded-sm bg-gold/35" /></em>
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

          <motion.ul {...fade(0.32)} aria-label={h.categoriesLabel} className="mt-10 flex max-w-2xl flex-wrap gap-2">
            {h.categories.map((c) => (
              <li
                key={c}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white px-3.5 py-1.5 text-sm font-medium text-ink/85 shadow-sm"
              >
                <CheckCircle2 aria-hidden className="size-3.5 text-accent" /> {c}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Photo composition: on-set still, an overlapping headshot and an experience card. */}
        <motion.div {...fade(0.2, 24)} className="relative mx-auto w-full max-w-md pb-10 sm:max-w-lg sm:pb-12 xl:max-w-none xl:pr-6 xl:pb-14 xl:pl-10">
          <div aria-hidden className="absolute top-8 right-0 bottom-0 left-10 rounded-3xl border-2 border-gold/45 bg-lavender/60 xl:left-16" />
          <div className="relative overflow-hidden rounded-2xl shadow-[0_30px_60px_-24px_rgb(13_27_46/0.45)] ring-1 ring-ink/5">
            <img
              src={img(heroId, 800)}
              srcSet={heroSrcSet}
              sizes="(min-width: 1280px) 40vw, 90vw"
              alt={`${h.imageAlt} (${t.demoImage})`}
              fetchPriority="high"
              decoding="async"
              width="800"
              height="960"
              className="aspect-[4/3] w-full object-cover object-[55%_35%] sm:aspect-[5/5] xl:aspect-[5/6]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent" />
            <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-night shadow-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-70 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-gold" />
              </span>
              {h.nowCasting}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 hidden w-36 overflow-hidden rounded-xl border-4 border-white shadow-xl sm:block xl:w-40">
            <img
              src={img(headshotId, 320)}
              alt={t.demoImage}
              loading="lazy"
              decoding="async"
              width="320"
              height="400"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <div className="absolute right-3 bottom-0 flex max-w-[15rem] items-center gap-3 rounded-xl bg-espresso p-3.5 pr-4 shadow-xl sm:right-0 xl:-right-2">
            <span className="font-display text-4xl leading-none font-extrabold text-gold">{fact.value}</span>
            <span className="text-sm leading-snug font-semibold text-white">{fact.label}</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
