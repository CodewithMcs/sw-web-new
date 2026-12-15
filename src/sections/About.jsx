import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Heart, Users } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { img } from '../data/site'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

// Demo stock photography (Unsplash).
const collageImages = [
  img('1497015289639-54688650d173', 1100, 1300),
  img('1440404653325-ab127d49abc1', 700, 520),
  img('1515634928627-2a4e0dae3ddf', 700, 520),
]
const pillarIcons = [Users, Heart]

export default function About() {
  const { t } = useI18n()
  const a = t.about
  const collage = collageImages.map((src, i) => ({ src, alt: `${a.collage[i].alt} (${t.demoImage})`, label: a.collage[i].label }))
  const pillars = a.pillars.map((p, i) => ({ ...p, icon: pillarIcons[i] }))
  const ref = useRef(null)
  const { container, item, viewport, reduce } = useScrollAnimation()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30])
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-20, 20])
  const y3 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [25, -25])

  return (
    <section id="about" ref={ref} className="section overflow-hidden">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={viewport}>
          <motion.span variants={item} className="eyebrow">
            <span className="size-2 rounded-full bg-gold shadow-[0_0_10px_2px_rgb(245_166_35/0.6)]" /> {a.eyebrow}
          </motion.span>
          <motion.h2
            variants={item}
            className="mt-5 font-display text-[2.1rem] leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            {a.h2[0]}
            <em className="text-gradient italic">{a.h2[1]}</em>
          </motion.h2>
          <motion.p variants={item} className="mt-6 text-lg leading-relaxed text-muted">
            {a.p1}
          </motion.p>
          <motion.p variants={item} className="mt-4 leading-relaxed text-muted">
            {a.p2}
          </motion.p>

          <motion.div variants={item} className="mt-9 grid gap-4 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card flex gap-4 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lavender text-accent">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.a variants={item} href="#services" className="btn-primary group mt-9">
            {a.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        {/* Cinematic collage: one hero frame + two stacked frames */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid h-[26rem] grid-cols-[1.55fr_1fr] grid-rows-2 gap-2 sm:h-[32rem] lg:h-[36rem]"
        >
          {collage.map((c, i) => (
            <figure
              key={c.src}
              className={`group relative overflow-hidden rounded-md bg-espresso ${i === 0 ? 'row-span-2' : ''}`}
            >
              <motion.div style={{ y: i === 0 ? y1 : i === 1 ? y2 : y3 }} className="absolute -inset-y-10 inset-x-0">
                <SmartImage
                  src={c.src}
                  alt={c.alt}
                  className="h-full w-full bg-espresso!"
                  imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-105 [filter:contrast(1.1)_saturate(0.95)_sepia(0.22)]"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_40%,transparent_50%,rgb(13_14_25/0.45))]" />
              <figcaption className="absolute bottom-3 left-4 text-[0.65rem] font-semibold tracking-[0.2em] text-white/85 uppercase">
                {c.label}
              </figcaption>
            </figure>
          ))}
          <span aria-hidden className="pointer-events-none absolute -top-3 -right-3 h-24 w-24 border-t-2 border-r-2 border-gold/70" />
          <span aria-hidden className="pointer-events-none absolute -bottom-3 -left-3 h-24 w-24 border-b-2 border-l-2 border-gold/70" />
        </motion.div>
      </div>
    </section>
  )
}
