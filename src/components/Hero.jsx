import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Clapperboard, Sparkles } from 'lucide-react'
import Viewfinder from './Viewfinder'
import { img, site } from '../data/site'

const ease = [0.22, 1, 0.36, 1]
const categories = ['Actors', 'Models', 'Performers', 'Influencers', 'Creative Artists']

// Camera operator filming an actress on set (Unsplash, demo image).
const heroImage = img('1532800783378-1bed60adaf58', 2000)

export default function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 160])
  const bgScale = useTransform(scrollY, [0, 800], [1.08, reduce ? 1.08 : 1.18])
  const textY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 70])
  const fadeOut = useTransform(scrollY, [0, 500], [1, reduce ? 1 : 0.2])

  const fade = (delay) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay: 1.1 + delay, ease },
  })

  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-espresso text-white">
      {/* Background photo with slow push-in + scroll parallax */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 -z-20">
        <motion.img
          src={heroImage}
          alt="Camera operator filming an actress on a film set (demo image)"
          fetchPriority="high"
          initial={{ scale: reduce ? 1 : 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 6, ease: 'easeOut' }}
          className="h-full w-full object-cover object-[60%_30%] [filter:contrast(1.1)_saturate(0.9)_sepia(0.28)_brightness(0.9)]"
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
          <span className="size-2 rounded-full bg-gold shadow-[0_0_10px_2px_rgb(245_166_35/0.6)]" /> Casting · Talent · Celebrity
        </motion.span>

        <motion.h1
          {...fade(0.12)}
          className="mt-6 max-w-3xl font-display text-[3rem] leading-[1.02] font-medium tracking-[-0.02em] text-balance sm:text-7xl lg:text-[6.2rem]"
        >
          Where <em className="text-gradient italic">Talent</em> Meets Opportunity.
        </motion.h1>

        <motion.p {...fade(0.25)} className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-white/75 sm:text-lg">
          Discover exceptional talent, connect with creative personalities, and bring extraordinary entertainment
          opportunities to life.
        </motion.p>

        <motion.div {...fade(0.38)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={site.exploreTalentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary group h-14 px-8 text-[0.95rem]"
          >
            Explore Talent
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="btn h-14 border border-white/60 px-8 text-[0.95rem] text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-gold hover:text-gold"
          >
            Let&apos;s Collaborate
          </a>
        </motion.div>

        <motion.div {...fade(0.5)} className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <ul aria-label="Talent categories" className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium tracking-[0.18em] text-white/60 uppercase">
            {categories.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold uppercase">
            <Clapperboard className="size-4" /> Now Casting
            <Sparkles className="size-3.5" />
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
