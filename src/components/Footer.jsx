import { ArrowUp, Mail } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import Logo from './Logo'
import { navLinks, site, whatsappHref } from '../data/site'
import { services } from '../data/services'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-ink/[0.05] bg-gradient-to-b from-mist to-lavender/50">
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr] lg:py-20">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Bringing talent, creativity and opportunities together — connecting artists, casting,
            brands and the entertainment industry.
          </p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2.5 text-sm font-semibold shadow-soft transition hover:-translate-y-0.5 hover:text-accent"
          >
            <FaInstagram className="size-4" /> {site.instagramHandle}
          </a>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-xs font-semibold tracking-[0.16em] text-ink uppercase">Explore</h3>
          <ul className="mt-5 grid gap-2.5">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="text-sm text-muted transition hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-ink uppercase">Services</h3>
          <ul className="mt-5 grid gap-2.5">
            {services.map((s) => (
              <li key={s.title}>
                <a href="#services" className="text-sm text-muted transition hover:text-accent">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-ink uppercase">Contact</h3>
          <ul className="mt-5 grid gap-3 text-sm">
            <li>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-accent">
                <FaInstagram className="size-4" /> Instagram
              </a>
            </li>
            <li>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted hover:text-accent">
                <FaWhatsapp className="size-4" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-muted hover:text-accent">
                <Mail className="size-4" /> {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-4 border-t border-ink/[0.06] py-6 text-xs text-muted sm:flex-row">
        <p>© {year} {site.name}. All rights reserved.</p>
        <p className="text-center">Talent profiles and imagery shown are demo content.</p>
        <a href="#home" className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-accent">
          Back to top <ArrowUp className="size-3.5" />
        </a>
      </div>
    </footer>
  )
}
