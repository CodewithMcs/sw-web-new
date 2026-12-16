import { motion } from 'framer-motion'
import { Clock, MessageCircleQuestion, Phone, Plus } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { site, telHref, whatsappHref } from '../data/site'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

/**
 * Frequently asked questions: an intro and contact card on the left (sticky
 * on large screens), the questions on the right. Uses native <details> so
 * every answer is in the page HTML and works without JavaScript; the same
 * questions are published as FAQPage structured data.
 */
export default function Faq() {
  const { t } = useI18n()
  const f = t.faq
  const { container, item, viewport } = useScrollAnimation({ stagger: 0.05 })

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative overflow-hidden bg-white py-16 sm:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="lg:sticky lg:top-36 lg:self-start"
        >
          <motion.span variants={item} className="eyebrow">
            <span className="h-px w-8 bg-gold" />
            {f.eyebrow}
          </motion.span>
          <motion.h2
            id="faq-title"
            variants={item}
            className="mt-4 font-display text-[2rem] font-extrabold text-balance text-[#071B35] sm:text-4xl lg:text-[2.75rem]"
          >
            {f.h2[0]}
            <em className="text-[#E99A00]">{f.h2[1]}</em>
          </motion.h2>
          <motion.p variants={item} className="mt-4 max-w-md text-base leading-relaxed text-pretty text-[#687386] sm:text-lg">
            {f.text}
          </motion.p>

          <motion.aside
            variants={item}
            className="relative mt-8 overflow-hidden rounded-3xl bg-[#071B35] p-6 text-white shadow-[0_24px_50px_-28px_rgb(7_27_53/0.8)] sm:p-7"
          >
            <span aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(255_181_27/0.35),transparent)]" />
            <span className="relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-[#FFB51B] to-[#E99A00] text-[#071B35]">
              <MessageCircleQuestion aria-hidden className="size-6" />
            </span>
            <h3 className="relative mt-4 font-display text-xl font-bold">{f.moreTitle}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-white/70">{f.moreText}</p>
            <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappHref(t.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1fbd5a]"
              >
                <FaWhatsapp aria-hidden className="size-4" /> WhatsApp
              </a>
              <a
                href={telHref}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-[#FFB51B] hover:text-[#FFB51B]"
              >
                <Phone aria-hidden className="size-4" /> {t.contact.call}
              </a>
            </div>
            <p className="relative mt-4 flex items-start gap-2 text-xs leading-relaxed text-white/60">
              <Clock aria-hidden className="mt-0.5 size-3.5 shrink-0 text-[#FFB51B]" />
              <span>
                {t.contact.hoursLabel}: {t.contact.hours} · {site.phone}
              </span>
            </p>
          </motion.aside>
        </motion.div>

        <motion.div variants={container} initial="hidden" whileInView="show" viewport={viewport} className="grid content-start gap-3">
          {f.items.map((it, i) => (
            <motion.details
              key={it.q}
              variants={item}
              open={i === 0}
              className="faq-item group rounded-2xl border border-[#15243A]/10 bg-[#FAFBFC] transition-[background-color,border-color,box-shadow] duration-300 open:border-[#FFB51B]/45 open:bg-white open:shadow-[0_18px_40px_-26px_rgb(233_154_0/0.7)] hover:border-[#FFB51B]/45"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 px-5 py-4 text-left sm:px-6 [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="w-7 shrink-0 font-display text-sm font-extrabold text-[#E99A00]/70 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="flex-1 text-[0.98rem] leading-snug font-semibold text-[#071B35]">{it.q}</h3>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#FFF1D2] text-[#E99A00] transition duration-300 group-open:rotate-45 group-open:bg-gradient-to-br group-open:from-[#FFB51B] group-open:to-[#E99A00] group-open:text-white">
                  <Plus aria-hidden className="size-4" />
                </span>
              </summary>
              <p className="pr-6 pb-5 pl-16 leading-relaxed text-[#687386] sm:pr-8 sm:pl-[4.25rem]">{it.a}</p>
            </motion.details>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
