import { motion } from 'framer-motion'
import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import ContactForm from '../components/ContactForm'
import SectionTitle from '../components/SectionTitle'
import { addressText, mapsHref, site, telHref, whatsappHref } from '../data/site'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

const getChannels = (t) => [
  { icon: FaWhatsapp, label: t.contact.whatsapp, sub: t.contact.whatsappSub, href: whatsappHref(t.whatsappText) },
  { icon: Phone, label: t.contact.call, sub: site.phone, href: telHref },
  { icon: Mail, label: t.contact.email, sub: site.email, href: `mailto:${site.email}` },
  { icon: FaInstagram, label: 'Instagram', sub: site.instagramHandle, href: site.instagramUrl },
]

export default function Contact() {
  const { t } = useI18n()
  const c = t.contact
  const { container, item, viewport } = useScrollAnimation()

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container-x">
        <SectionTitle id="contact-title" eyebrow={c.eyebrow} title={c.h2[0]} highlight={c.h2[1]} text={c.text} />

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-6 lg:mt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          <motion.aside
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="theme-dark rounded-2xl bg-espresso p-6 sm:p-8"
          >
            <motion.h3 variants={item} className="font-display text-lg">{c.reach}</motion.h3>
            <ul className="mt-5 grid gap-2">
              {getChannels(t).map(({ icon: Icon, label, sub, href }) => (
                <motion.li key={label} variants={item}>
                  <a
                    href={href}
                    target={/^(mailto|tel):/.test(href) ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-white/[0.06]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-gold text-night">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{label}</span>
                      <span className="block text-sm leading-snug text-muted [overflow-wrap:anywhere]">{sub}</span>
                    </span>
                    <ArrowUpRight aria-hidden className="size-4 shrink-0 text-muted transition group-hover:text-accent" />
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div variants={item} className="mt-6 grid gap-5 border-t border-white/10 pt-6">
              <div className="flex gap-4">
                <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                <div className="min-w-0">
                  <p className="font-semibold">{c.office}</p>
                  <address className="mt-1 text-sm leading-relaxed text-muted not-italic">{addressText}</address>
                  <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-4 min-h-10 px-4 text-xs">
                    <Navigation aria-hidden className="size-3.5" /> {c.directions}
                  </a>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
                <div>
                  <p className="font-semibold">{c.hoursLabel}</p>
                  <p className="mt-1 text-sm text-muted">{c.hours}</p>
                </div>
              </div>
            </motion.div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
