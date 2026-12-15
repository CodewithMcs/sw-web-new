import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import ContactForm from '../components/ContactForm'
import { GradientBlobs, Orb, Ring } from '../components/FloatingElements'
import { addressText, mapsHref, site, telHref, whatsappHref } from '../data/site'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

const getChannels = (t) => [
  {
    icon: FaWhatsapp,
    label: site.whatsappNumber ? t.contact.whatsapp : t.contact.message,
    sub: site.whatsappNumber ? t.contact.whatsappSub : t.contact.messageSub,
    href: whatsappHref(t.whatsappText),
    tint: 'from-[#5fd58b] to-[#25b364]',
  },
  {
    icon: Phone,
    label: t.contact.call,
    sub: site.phone,
    href: telHref,
    tint: 'from-[#FFC24B] to-[#F5A623]',
  },
  {
    icon: FaInstagram,
    label: 'Instagram',
    sub: site.instagramHandle,
    href: site.instagramUrl,
    tint: 'from-[#F5A623] via-[#FF8A3D] to-[#FFC24B]',
  },
  {
    icon: Mail,
    label: t.contact.email,
    sub: site.email,
    href: `mailto:${site.email}`,
    tint: 'from-[#2B2D4A] to-[#0D0E19]',
  },
  {
    icon: MapPin,
    label: t.contact.visit,
    sub: addressText,
    href: mapsHref,
    tint: 'from-[#FF8A3D] to-[#C77700]',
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
      <GradientBlobs className="opacity-70" />
      <Orb hue="lavender" className="animate-float absolute top-24 right-[8%] hidden size-12 lg:block" />
      <Ring className="animate-spin-slow absolute bottom-24 left-[4%] hidden size-20 lg:block" />

      <div className="container-x relative grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={viewport} className="min-w-0 lg:pt-6">
          <motion.span variants={item} className="eyebrow">
            <span className="size-2 rounded-full bg-gold shadow-[0_0_10px_2px_rgb(245_166_35/0.6)]" /> {c.eyebrow}
          </motion.span>
          <motion.h2
            variants={item}
            className="mt-5 font-display text-[2.1rem] leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            {c.h2[0]}
            <em className="text-gradient italic">{c.h2[1]}</em>
          </motion.h2>
          <motion.p variants={item} className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            {c.text}
          </motion.p>

          <motion.ul variants={item} className="mt-10 grid gap-3">
            {channels.map(({ icon: Icon, label, sub, href, tint, wrap }) => (
              <li key={label}>
                <a
                  href={href}
                  target={/^(mailto|tel):/.test(href) ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="group card flex items-center gap-4 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className={`grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${tint} text-white shadow-[inset_0_2px_0_rgb(255_255_255/0.4)]`}>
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
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  )
}
