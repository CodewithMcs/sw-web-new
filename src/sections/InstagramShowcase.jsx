import { motion } from 'framer-motion'
import { ArrowUpRight, Info } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa6'
import SectionTitle from '../components/SectionTitle'
import SmartImage from '../components/SmartImage'
import { instagramTiles } from '../data/portfolio'
import { site } from '../data/site'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

/**
 * Instagram profile preview. There is no Instagram API connection, so this
 * is a static preview with sample imagery, labelled as such; every tile links
 * to the real profile.
 */
export default function InstagramShowcase() {
  const { t } = useI18n()
  const ig = t.instagram
  const { container, item, viewport } = useScrollAnimation({ stagger: 0.06 })

  return (
    <section className="section overflow-hidden" aria-labelledby="ig-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <SectionTitle
            id="ig-title"
            align="left"
            className="text-center lg:text-left"
            eyebrow="Instagram"
            title={ig.h2[0]}
            highlight={ig.h2[1]}
            text={ig.text}
          />
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-primary group mt-8">
            <FaInstagram aria-hidden className="size-5" /> {ig.follow}
            <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mx-auto w-full max-w-xl rounded-[1.75rem] border border-white/10 bg-surface/70 p-4 shadow-float sm:p-6">
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl p-1 transition hover:bg-white/[0.03]"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-gradient-to-tr from-gold-deep via-gold to-[#ffd28a] p-[2px]">
              <span className="grid size-full place-items-center rounded-full bg-stage">
                <svg viewBox="0 0 40 40" className="size-8" aria-hidden>
                  {Array.from({ length: 12 }, (_, i) => (
                    <rect key={i} x="19" y="2" width="2" height={i % 2 ? 5 : 7} rx="1" fill="#f5aa20" transform={`rotate(${i * 30} 20 20)`} />
                  ))}
                  <circle cx="20" cy="20" r="9" fill="#ffc24b" />
                </svg>
              </span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold text-ink">{site.instagramHandle}</span>
              <span className="block truncate text-sm text-muted">Sunshine Cast &amp; Celeb</span>
            </span>
            <FaInstagram aria-hidden className="size-6 shrink-0 text-muted transition group-hover:text-gold" />
          </a>

          <p className="mt-4 flex items-start gap-2 rounded-xl border border-gold/25 bg-gold/[0.06] px-3 py-2.5 text-xs leading-relaxed text-ink/85">
            <Info aria-hidden className="mt-px size-4 shrink-0 text-gold" />
            {ig.note}
          </p>

          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="mt-4 grid grid-cols-3 gap-1.5 sm:gap-2"
          >
            {instagramTiles.map((src) => (
              <motion.li key={src} variants={item}>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={ig.tileLabel}
                  className="group relative block overflow-hidden rounded-lg"
                >
                  <SmartImage src={src} alt="" className="aspect-square" imgClassName="group-hover:scale-105" />
                  <span aria-hidden className="absolute inset-0 grid place-items-center bg-black/55 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <FaInstagram className="size-6" />
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
