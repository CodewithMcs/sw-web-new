import { motion } from 'framer-motion'
import { ArrowRight, Eye, Target } from 'lucide-react'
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
const pillarIcons = [Target, Eye]

export default function About() {
  const { t } = useI18n()
  const a = t.about
  const collage = collageImages.map((src, i) => ({ src, alt: `${a.collage[i].alt} (${t.demoImage})`, label: a.collage[i].label }))
  const pillars = [a.mission, a.vision].map((p, i) => ({ ...p, icon: pillarIcons[i] }))
  const { container, item, viewport } = useScrollAnimation()

  return (
    <section id="about" className="section overflow-hidden">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={viewport}>
          <motion.span variants={item} className="eyebrow">
            <span className="h-px w-8 bg-gold" /> {a.eyebrow}
          </motion.span>
          <motion.h2
            variants={item}
            className="mt-5 font-display text-[2rem] text-balance sm:text-4xl lg:text-[2.75rem]"
          >
            {a.h2[0]}
            <em className="text-accent">{a.h2[1]}</em>
          </motion.h2>
          <motion.p variants={item} className="mt-6 text-lg leading-relaxed text-muted">
            {a.p1}
          </motion.p>
          <motion.p variants={item} className="mt-4 leading-relaxed text-muted">
            {a.p2}
          </motion.p>

          <motion.dl variants={item} className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10">
            {a.facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end bg-surface p-5">
                <dt className="mt-1 text-sm leading-snug text-muted">{f.label}</dt>
                <dd className="font-display text-4xl font-extrabold text-accent">{f.value}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div variants={item} className="mt-9 grid gap-4 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-6">
                <span className="grid size-11 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-accent">
                  <Icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </motion.div>

          <motion.a variants={item} href="#services" className="btn-primary group mt-9">
            {a.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        {/* Photo collage: one large frame + two stacked frames */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid h-[26rem] grid-cols-[1.55fr_1fr] grid-rows-2 gap-3 sm:h-[32rem] lg:h-[36rem]"
        >
          {collage.map((c, i) => (
            <figure
              key={c.src}
              className={`group relative overflow-hidden rounded-xl bg-espresso ${i === 0 ? 'row-span-2' : ''}`}
            >
              <div className="absolute inset-0">
                <SmartImage
                  src={c.src}
                  alt={c.alt}
                  className="h-full w-full bg-espresso!"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
              <figcaption className="absolute bottom-3 left-4 text-xs font-semibold text-white">
                {c.label}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
