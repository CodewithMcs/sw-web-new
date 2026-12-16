import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Clapperboard } from 'lucide-react'
import { img, site } from '../data/site'
import { useI18n } from '../i18n'

const ease = [0.22, 1, 0.36, 1]

// Studio headshots for the "casting board" (Unsplash, demo images).
const board = [
  '1607746882042-944635dfe10e',
  '1595152772835-219674b2a8a6',
  '1545996124-0501ebae84d0',
  '1534528741775-53994a69daeb',
]

function Headshot({ id, label, alt, delay, reduce, priority }) {
  return (
    <motion.figure
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease }}
      className="relative overflow-hidden rounded-2xl bg-mist shadow-[0_24px_50px_-28px_rgb(13_27_46/0.6)]"
    >
      <img
        src={img(id, 480, 600)}
        srcSet={`${img(id, 320, 400)} 320w, ${img(id, 480, 600)} 480w, ${img(id, 640, 800)} 640w`}
        sizes="(min-width: 1280px) 230px, (min-width: 640px) 250px, 45vw"
        alt={alt}
        width="480"
        height="600"
        fetchPriority={priority ? 'high' : undefined}
        loading={priority ? undefined : 'lazy'}
        decoding="async"
        className="aspect-[4/5] w-full object-cover"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/45 to-transparent" />
      <figcaption className="absolute bottom-3 left-3 rounded-md bg-white px-2.5 py-1 text-xs font-bold text-night shadow-sm">
        {label}
      </figcaption>
    </motion.figure>
  )
}

export default function Hero() {
  const { t } = useI18n()
  const h = t.hero
  const [f1, f2] = t.about.facts
  const reduce = useReducedMotion()

  const fade = (delay) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.1 + delay, ease },
  })

  const shot = (i, delay) => (
    <Headshot id={board[i]} label={h.categories[i]} alt={t.demoImage} delay={delay} reduce={reduce} priority={i < 2} />
  )

  return (
    <section id="home" className="relative isolate overflow-hidden bg-white">
      {/* Warm panel behind the casting board. */}
      <div aria-hidden className="absolute inset-y-0 right-0 -z-10 hidden w-[40%] rounded-bl-[5rem] bg-lavender xl:block" />

      <div className="container-x grid items-center gap-14 py-14 sm:py-20 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] xl:gap-12 xl:py-16">
        <div>
          <motion.span
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-lavender px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] text-accent uppercase"
          >
            <Clapperboard aria-hidden className="size-3.5" /> {h.eyebrow}
          </motion.span>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 max-w-2xl font-display text-[2.4rem] leading-[1.07] text-balance text-ink sm:text-6xl xl:text-[3.9rem]"
          >
            {h.h1[0]}
            <em className="text-accent">{h.h1[1]}</em>
            {h.h1[2]}
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
            {h.text}
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={site.exploreTalentUrl} target="_blank" rel="noopener" className="btn-primary group min-h-13 rounded-lg px-7 text-center text-[0.95rem]">
              {h.explore}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn-ghost min-h-13 rounded-lg px-7 text-center text-[0.95rem]">
              {h.collaborate}
            </a>
          </motion.div>

          <motion.dl {...fade(0.32)} className="mt-12 grid max-w-xl grid-cols-2 gap-4">
            {[f1, f2].map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end border-l-[3px] border-gold pl-4">
                <dt className="mt-1 text-sm leading-snug text-muted">{f.label}</dt>
                <dd className="font-display text-4xl font-extrabold text-ink">{f.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Casting board: two offset columns of headshots. */}
        <div className="relative mx-auto w-full max-w-md xl:mr-0 xl:max-w-[29rem]">
          <motion.span
            {...fade(0.5)}
            className="absolute -top-4 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-espresso px-4 py-2 text-xs font-bold tracking-wide text-white shadow-lg"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-gold" />
            </span>
            {h.nowCasting}
          </motion.span>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <div className="grid content-start gap-3 sm:gap-5">
              {shot(0, 0.2)}
              {shot(2, 0.4)}
            </div>
            <div className="grid content-start gap-3 pt-10 sm:gap-5 sm:pt-14">
              {shot(1, 0.3)}
              {shot(3, 0.5)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
