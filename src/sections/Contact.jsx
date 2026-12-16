import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import ContactForm from '../components/ContactForm'
import { addressText, mapsHref, site, telHref, whatsappHref } from '../data/site'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

const getChannels = (t) => [
  {
    icon: FaWhatsapp,
    label: t.contact.whatsapp,
    sub: t.contact.whatsappSub,
    href: whatsappHref(t.whatsappText),
  },
  {
    icon: Phone,
    label: t.contact.call,
    sub: site.phone,
    href: telHref,
  },
  {
    icon: FaInstagram,
    label: 'Instagram',
    sub: site.instagramHandle,
    href: site.instagramUrl,
  },
  {
    icon: Mail,
    label: t.contact.email,
    sub: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: MapPin,
    label: t.contact.visit,
    sub: addressText,
    href: mapsHref,
    wrap: true,
  },
]

export default function Contact() {
  const { t } = useI18n()
  const c = t.contact
  const channels = getChannels(t)
  const { container, item, viewport } = useScrollAnimation()

  return (
    <section id="contact" className="section overflow-hidden">
      <div className="container-x relative grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={viewport} className="min-w-0 lg:pt-6">
          <motion.span variants={item} className="eyebrow">
            <span className="h-px w-8 bg-gold" /> {c.eyebrow}
          </motion.span>
          <motion.h2
            variants={item}
            className="mt-5 font-display text-[2rem] text-balance sm:text-4xl lg:text-[2.75rem]"
          >
            {c.h2[0]}
            <em className="text-accent">{c.h2[1]}</em>
          </motion.h2>
          <motion.p variants={item} className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            {c.text}
          </motion.p>

          <motion.ul variants={item} className="mt-10 grid gap-3">
            {channels.map(({ icon: Icon, label, sub, href, wrap }) => (
              <li key={label}>
                <a
                  href={href}
                  target={/^(mailto|tel):/.test(href) ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="group card flex items-center gap-4 p-4 transition-shadow duration-300 hover:border-gold/50 hover:shadow-lift"
                >
                  <span className={`grid size-12 shrink-0 place-items-center rounded-xl bg-espresso text-gold`}>
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{label}</span>
                    <span className={`block text-sm text-muted ${wrap ? 'leading-snug' : 'truncate'}`}>{sub}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  )
}
