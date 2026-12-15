import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Clapperboard, Search } from 'lucide-react'
import { img, site } from '../data/site'
import { useI18n } from '../i18n'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const cardIcons = [Clapperboard, Search]

/** Promotes Shinewoods to both sides: talent and talent seekers. */
export default function Shinewoods() {
  const { t } = useI18n()
  const s = t.shinewoods
  const { container, item, viewport } = useScrollAnimation({ stagger: 0.12 })

  return (
    <section id="shinewoods" className="section overflow-hidden">
      <div className="container-x">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative isolate overflow-hidden rounded-[2rem] border border-gold/20 bg-espresso px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20 [background-image:radial-gradient(55%_70%_at_100%_0%,rgb(255_194_75/0.28),transparent_70%),radial-gradient(60%_70%_at_0%_100%,rgb(255_138_61/0.22),transparent_70%)]"
        >
          {/* Cinema audience still, heavily graded so text stays readable */}
          <img
            src={img('1517604931442-7e0c8ed2963c', 1600, 900)}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25 [filter:sepia(0.4)_saturate(0.8)]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-stage/80 via-stage/60 to-stage/95" />
          {/* viewfinder corners */}
          <span aria-hidden className="absolute top-5 left-5 size-8 border-t-2 border-l-2 border-gold/60" />
          <span aria-hidden className="absolute top-5 right-5 size-8 border-t-2 border-r-2 border-gold/60" />
          <span aria-hidden className="absolute bottom-5 left-5 size-8 border-b-2 border-l-2 border-gold/60" />
          <span aria-hidden className="absolute right-5 bottom-5 size-8 border-r-2 border-b-2 border-gold/60" />

          <div className="grid gap-12 lg:gap-14">
            <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
              <div>
              <motion.span variants={item} className="eyebrow text-gold!">
                <span className="size-2 rounded-full bg-gold shadow-[0_0_10px_2px_rgb(245_166_35/0.6)]" /> {s.eyebrow}
              </motion.span>
              <motion.h2
                variants={item}
                className="mt-5 font-display text-[2.6rem] leading-[1] tracking-wide text-balance sm:text-6xl"
              >
                {s.h2[0]}
                <em className="text-gradient italic">{s.h2[1]}</em>
              </motion.h2>
              </div>
              <div>
              <motion.p variants={item} className="max-w-lg text-base leading-relaxed text-white/70 sm:text-lg">
                {s.text}
              </motion.p>
              <motion.div variants={item} className="mt-8 flex flex-col items-start gap-3">
                <a
                  href={site.exploreTalentUrl}
                  target="_blank"
                  rel="noopener"
                  className="btn-primary group min-h-14 px-8 py-3 text-center text-[0.95rem]"
                >
                  {s.cta}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <span className="text-xs text-white/45">{s.note}</span>
              </motion.div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {s.cards.map((c, i) => {
                const Icon = cardIcons[i]
                return (
                  <motion.article
                    key={c.kicker}
                    variants={item}
                    className="flex flex-col rounded-3xl border border-white/10 bg-stage/60 p-7 backdrop-blur-md break-words"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#FFC24B] to-[#F5A623] text-espresso shadow-[0_14px_30px_-12px_rgb(245_166_35/0.7)]">
                      <Icon className="size-5" />
                    </span>
                    <p className="mt-6 text-[0.7rem] font-bold tracking-[0.22em] text-gold uppercase">{c.kicker}</p>
                    <h3 className="mt-2 font-display text-[1.75rem] leading-none tracking-wide">{c.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{c.text}</p>
                    <ul className="mt-6 grid gap-2.5 border-t border-white/10 pt-5">
                      {c.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-sm text-white/85">
                          <Check className="mt-0.5 size-4 shrink-0 text-gold" /> {p}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
