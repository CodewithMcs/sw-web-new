import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import ContactForm from '../components/ContactForm'
import { GradientBlobs, Orb, Ring } from '../components/FloatingElements'
import { site, whatsappHref } from '../data/site'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const channels = [
  {
    icon: FaWhatsapp,
    label: site.whatsappNumber ? 'Chat on WhatsApp' : 'Message us',
    sub: site.whatsappNumber ? 'Quick replies for casting queries' : 'WhatsApp details coming soon — DM us on Instagram',
    href: whatsappHref,
    tint: 'from-[#5fd58b] to-[#25b364]',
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
    label: 'Email',
    sub: site.email,
    href: `mailto:${site.email}`,
    tint: 'from-[#2B2D4A] to-[#0D0E19]',
  },
]

export default function Contact() {
  const { container, item, viewport } = useScrollAnimation()

  return (
    <section id="contact" className="section overflow-hidden">
      <GradientBlobs className="opacity-70" />
      <Orb hue="lavender" className="animate-float absolute top-24 right-[8%] hidden size-12 lg:block" />
      <Ring className="animate-spin-slow absolute bottom-24 left-[4%] hidden size-20 lg:block" />

      <div className="container-x relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={viewport} className="lg:pt-6">
          <motion.span variants={item} className="eyebrow">
            <span className="size-2 rounded-full bg-gold shadow-[0_0_10px_2px_rgb(245_166_35/0.6)]" /> Contact
          </motion.span>
          <motion.h2
            variants={item}
            className="mt-5 font-display text-[2.1rem] leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            Let&apos;s Create Something <em className="text-gradient italic">Extraordinary.</em>
          </motion.h2>
          <motion.p variants={item} className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Have a casting requirement, collaboration idea, or talent opportunity? We&apos;d love to hear from you.
          </motion.p>

          <motion.ul variants={item} className="mt-10 grid gap-3">
            {channels.map(({ icon: Icon, label, sub, href, tint }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="group card flex items-center gap-4 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className={`grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${tint} text-white shadow-[inset_0_2px_0_rgb(255_255_255/0.4)]`}>
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{label}</span>
                    <span className="block truncate text-sm text-muted">{sub}</span>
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
