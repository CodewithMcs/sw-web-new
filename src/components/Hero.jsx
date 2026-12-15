import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Clapperboard, Sparkles } from 'lucide-react'
import Viewfinder from './Viewfinder'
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
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 160])
  const bgScale = useTransform(scrollY, [0, 800], [1, reduce ? 1 : 1.08])
  const textY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 70])
  const fadeOut = useTransform(scrollY, [0, 500], [1, reduce ? 1 : 0.2])

  const fade = (delay) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay: 0.25 + delay, ease },
  })

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-espresso text-white">
      {/* Background photo with a slow push-in and scroll parallax */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 -z-20">
        <img
          src={img(heroId, 1440)}
          srcSet={heroSrcSet}
          sizes="100vw"
          alt={`${h.imageAlt} (${t.demoImage})`}
          fetchPriority="high"
          decoding="async"
          className="hero-still h-full w-full object-cover object-[60%_30%] [filter:contrast(1.1)_saturate(0.9)_sepia(0.28)_brightness(0.9)]"
        />
      </motion.div>

      {/* Cinematic grade: warm highlights, deep espresso shadows */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/95 via-espresso/60 to-espresso/10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-transparent to-espresso/50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(45%_55%_at_82%_22%,rgb(255_194_75/0.42),transparent_70%)] mix-blend-screen" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_0%_100%,rgb(255_138_61/0.16),transparent_70%)]" />

      {/* Letterbox bars + viewfinder HUD over the whole frame */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[3vh] bg-black/70" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3vh] bg-black/70" />
      <div className="absolute inset-x-3 top-24 bottom-[5vh] hidden sm:block lg:inset-x-8">
        <Viewfinder minimal />
      </div>

      <motion.div style={{ y: textY, opacity: fadeOut }} className="container-x relative pt-36 pb-[12vh] lg:pb-[14vh]">
        <motion.span {...fade(0)} className="eyebrow text-gold!">
          <span className="size-2 rounded-full bg-gold shadow-[0_0_10px_2px_rgb(245_166_35/0.6)]" /> {h.eyebrow}
        </motion.span>

        <motion.h1
          {...fade(0.12)}
          className="mt-6 max-w-4xl font-display text-[3.7rem] leading-[0.95] tracking-wide text-balance sm:text-8xl lg:text-[8.4rem]"
        >
          {h.h1[0]}
          <em className="text-gradient italic">{h.h1[1]}</em>
          {h.h1[2]}
        </motion.h1>

        <motion.p {...fade(0.25)} className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-white/75 sm:text-lg">
          {h.text}
        </motion.p>

        <motion.div {...fade(0.38)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={site.exploreTalentUrl}
            target="_blank"
            rel="noopener"
            className="btn-primary group min-h-14 px-8 py-3 text-center text-[0.95rem]"
          >
            {h.explore}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="btn min-h-14 py-3 text-center border border-white/60 px-8 text-[0.95rem] text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-gold hover:text-gold"
          >
            {h.collaborate}
          </a>
        </motion.div>

        <motion.div {...fade(0.5)} className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <ul aria-label={h.categoriesLabel} className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium tracking-[0.18em] text-white/60 uppercase">
            {h.categories.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold uppercase">
            <Clapperboard className="size-4" /> {h.nowCasting}
            <Sparkles className="size-3.5" />
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
