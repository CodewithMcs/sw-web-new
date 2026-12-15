import { motion } from 'framer-motion'
import { Globe2, Landmark, MapPin } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import SmartImage from '../components/SmartImage'
import { img } from '../data/site'
import { useI18n } from '../i18n'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const icons = [MapPin, Landmark, Globe2]
// Demo stock photography (Unsplash).
const images = [
  img('1485846234645-a62644f84728', 900, 600),
  img('1598387993441-a364f854c3e1', 900, 600),
  img('1489599849927-2ee91cede3ba', 900, 600),
]

/** Tamil Nadu → India → World. */
export default function Reach() {
  const { t } = useI18n()
  const r = t.reach
  const { container, item, viewport } = useScrollAnimation({ stagger: 0.14 })

  return (
    <section id="reach" className="section overflow-hidden bg-mist">
      <div className="container-x">
        <SectionTitle eyebrow={r.eyebrow} title={r.h2[0]} highlight={r.h2[1]} text={r.text} />

        <motion.ol
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3"
        >
          {/* connecting line */}
          <span aria-hidden className="absolute top-[11.5rem] right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-gold/0 via-gold to-gold/0 lg:block" />
          {r.steps.map((s, i) => {
            const Icon = icons[i]
            return (
              <motion.li key={s.place} variants={item} className="card relative overflow-hidden">
                <div className="relative">
                  <SmartImage
                    src={images[i]}
                    alt=""
                    className="aspect-[16/10] bg-espresso!"
                    imgClassName="[filter:contrast(1.1)_saturate(0.85)_sepia(0.25)_brightness(0.9)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />
                  <p className="absolute bottom-4 left-5 font-display text-[2.6rem] leading-none text-white">{s.place}</p>
                  <span className="absolute top-4 right-5 font-mono text-xs tracking-[0.2em] text-gold">0{i + 1}</span>
                </div>
                <div className="relative p-6 sm:p-7">
                  <span className="absolute -top-6 right-6 grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#FFC24B] to-[#F5A623] text-espresso shadow-[0_14px_30px_-12px_rgb(245_166_35/0.8)]">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-display text-2xl tracking-wide">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </motion.li>
            )
          })}
        </motion.ol>
      </div>
    </section>
  )
}
