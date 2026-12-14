import { ArrowUp, Mail } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import Logo from './Logo'
import { navLinks, site, whatsappHref } from '../data/site'
import { services } from '../data/services'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-espresso text-white/85 [background-image:radial-gradient(60%_80%_at_0%_30%,rgb(255_138_61/0.35),transparent_70%),radial-gradient(50%_70%_at_100%_100%,rgb(255_194_75/0.08),transparent_70%)]">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr] lg:py-20">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-xs font-display text-lg text-white/90 italic">Where talent meets opportunity.</p>
          
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Bringing talent, creativity and opportunities together — connecting artists, casting,
            brands and the entertainment industry.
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

        <nav aria-label="Footer">
          <h3 className="text-xs font-bold tracking-[0.26em] text-gold uppercase">Explore</h3>
                    <ul className="mt-5 grid gap-2.5">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-sm text-white/65 transition hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-bold tracking-[0.26em] text-gold uppercase">Services</h3>
                    <ul className="mt-5 grid gap-2.5">
            {services.map((s) => (
              <li key={s.title}>
                <a href="#services" className="text-sm text-white/65 transition hover:text-gold">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-[0.26em] text-gold uppercase">Contact</h3>
                    <ul className="mt-5 grid gap-3 text-sm">
            <li>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/65 hover:text-gold">
                <FaInstagram className="size-4" /> Instagram
              </a>
            </li>
            <li>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/65 hover:text-gold">
                <FaWhatsapp className="size-4" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-white/65 hover:text-gold">
                <Mail className="size-4" /> {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
        <p>© {year} {site.name}. All rights reserved.</p>
        <p className="text-center">Talent profiles and imagery shown are demo content.</p>
        <a href="#home" className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-gold">
          Back to top <ArrowUp className="size-3.5" />
        </a>
      </div>
    </footer>
  )
}
