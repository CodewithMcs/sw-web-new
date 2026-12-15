import { motion } from 'framer-motion'
import { Globe, Handshake, Network, Palette, Search, Sprout } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

// Order matches why.items in the locale files.
const icons = [Search, Network, Handshake, Sprout, Palette, Globe]

export default function WhyChooseUs() {
  const { t } = useI18n()
  const w = t.why
  const { container, item, viewport } = useScrollAnimation({ stagger: 0.08 })

  return (
    <section id="why" className="section overflow-hidden" aria-labelledby="why-title">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_40%_at_50%_0%,rgb(245_170_32/0.08),transparent_70%)]" />
      <div className="container-x relative">
        <SectionTitle id="why-title" eyebrow={w.eyebrow} title={w.h2[0]} highlight={w.h2[1]} text={w.text} />

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:mt-20 lg:grid-cols-3"
        >
          {w.items.map(({ title, text }, i) => {
            const Icon = icons[i]
            return (
              <motion.li
                key={title}
                variants={item}
                className="group relative bg-stage p-7 transition-colors duration-500 hover:bg-surface sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-night">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                  </span>
                  <span aria-hidden className="font-display text-3xl text-white/10">0{i + 1}</span>
                </div>
                <h3 className="mt-7 font-display text-[1.65rem] leading-none tracking-wide">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">{text}</p>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
