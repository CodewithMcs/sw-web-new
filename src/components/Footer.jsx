import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { addressText, mapsHref, navIds, site, telHref, whatsappHref } from '../data/site'
import { useI18n } from '../i18n'

export default function Footer() {
  const { t } = useI18n()
  const ft = t.footer
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-espresso text-white/85 [background-image:radial-gradient(60%_80%_at_0%_30%,rgb(255_138_61/0.35),transparent_70%),radial-gradient(50%_70%_at_100%_100%,rgb(255_194_75/0.08),transparent_70%)]">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)] lg:py-20">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-xs font-display text-lg text-white/90 italic">{ft.tagline}</p>
          
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            {ft.about}
          </p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/70 px-4 py-2.5 text-xs font-semibold tracking-[0.16em] text-gold uppercase transition hover:bg-gold hover:text-espresso"
          >
            <FaInstagram className="size-4" /> {site.instagramHandle}
          </a>
          
        </div>

        <nav aria-label={ft.label}>
          <h3 className="text-xs font-bold tracking-[0.26em] text-gold uppercase">{ft.explore}</h3>
                    <ul className="mt-5 grid gap-2.5">
            {navIds.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="text-sm text-white/65 transition hover:text-gold">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-bold tracking-[0.26em] text-gold uppercase">{ft.services}</h3>
                    <ul className="mt-5 grid gap-2.5">
            {t.services.items.map((s) => (
              <li key={s.title}>
                <a href="#services" className="text-sm text-white/65 transition hover:text-gold">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-[0.26em] text-gold uppercase">{ft.contact}</h3>
                    <ul className="mt-5 grid gap-3 text-sm">
            <li>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/65 hover:text-gold">
                <FaInstagram className="size-4" /> Instagram
              </a>
            </li>
            <li>
              <a href={whatsappHref(t.whatsappText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/65 hover:text-gold">
                <FaWhatsapp className="size-4" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-white/65 hover:text-gold">
                <Mail className="size-4" /> {site.email}
              </a>
            </li>
            <li>
              <a href={telHref} className="inline-flex items-center gap-2 text-white/65 hover:text-gold">
                <Phone className="size-4" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 leading-relaxed text-white/65 hover:text-gold">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                <address className="not-italic">{addressText}</address>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x border-t border-white/10 py-8">
        <LanguageSwitcher variant="grid" dark className="[&_ul]:grid-cols-2 sm:[&_ul]:grid-cols-5" />
      </div>
      <div className="container-x flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
        <p suppressHydrationWarning>© {year} {site.name}. {ft.rights}</p>
        <p className="text-center">{ft.demo}</p>
        <a href="#home" className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-gold">
          {ft.top} <ArrowUp className="size-3.5" />
        </a>
      </div>
    </footer>
  )
}
