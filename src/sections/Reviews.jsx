import { motion, useReducedMotion } from 'framer-motion'
import { MessageSquarePlus, Quote, Star } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { reviews } from '../data/reviews'
import { whatsappHref } from '../data/site'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

function Stars({ rating, label }) {
  return (
    <div role="img" aria-label={label} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden
          className={`size-4 ${n <= rating ? 'fill-[#FFB51B] text-[#FFB51B]' : 'fill-[#15243A]/10 text-transparent'}`}
        />
      ))}
    </div>
  )
}

function ReviewCard({ review, r }) {
  const reduce = useReducedMotion()
  return (
    <motion.figure
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group relative flex h-full flex-col rounded-3xl border border-[#FFB51B]/20 bg-white p-6 shadow-[0_18px_40px_-28px_rgb(233_154_0/0.6)] transition-shadow hover:shadow-[0_26px_50px_-22px_rgb(233_154_0/0.7)]"
    >
      <div className="flex items-center justify-between gap-3">
        <Stars rating={review.rating} label={r.starsLabel.replace('{n}', review.rating)} />
        <Quote aria-hidden className="size-7 text-[#FFB51B]/30 transition-colors group-hover:text-[#FFB51B]/60" />
      </div>
      <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-[#15243A]">“{review.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3 border-t border-[#15243A]/[0.07] pt-4">
        {review.photo ? (
          <img src={review.photo} alt="" loading="lazy" width="44" height="44" className="size-11 rounded-full object-cover" />
        ) : (
          <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#FFB51B] to-[#E99A00] text-sm font-bold text-white">
            {initials(review.name)}
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-[#071B35]">{review.name}</span>
          <span className="block truncate text-sm text-[#687386]">{review.role}</span>
        </span>
        {review.sample && (
          <span className="shrink-0 rounded-full bg-[#FFF1D2] px-2.5 py-1 text-[0.68rem] font-bold tracking-wide text-[#9a5b00] uppercase">
            {r.sample}
          </span>
        )}
      </figcaption>
    </motion.figure>
  )
}

/**
 * Ratings & reviews. Cards scroll sideways on phones and tablets and sit in a
 * four-column grid on large screens. Content lives in src/data/reviews.js.
 */
export default function Reviews() {
  const { t } = useI18n()
  const r = t.reviews
  const { container, item, viewport } = useScrollAnimation({ stagger: 0.07 })

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#FFF8EB_100%)] py-16 sm:py-20"
    >
      <div className="container-x">
        <SectionTitle id="reviews-title" eyebrow={r.eyebrow} title={r.h2[0]} highlight={r.h2[1]} text={r.text} />

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-12 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((review, i) => (
            <motion.li key={i} variants={item} className="w-[82%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
              <ReviewCard review={review} r={r} />
            </motion.li>
          ))}
        </motion.ul>
        <p className="mt-2 text-center text-xs text-[#687386] lg:hidden">{r.swipe}</p>

        <div className="mt-8 flex justify-center lg:mt-10">
          <a
            href={whatsappHref(r.ctaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary shine"
          >
            <MessageSquarePlus aria-hidden className="size-4" /> {r.cta}
          </a>
        </div>
      </div>
    </section>
  )
}
