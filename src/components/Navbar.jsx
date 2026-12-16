import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Clock, Compass, Mail, Menu, Phone, X } from 'lucide-react'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { navIds as ids, site, telHref, whatsappHref } from '../data/site'
import { useI18n } from '../i18n'
import { useActiveSection } from '../hooks/useScrollAnimation'

/** Desktop links with an animated gold underline; `id` keeps the two bars' animations apart. */
function NavLinks({ active, t, lineId }) {
  return (
    <ul className="hidden items-center gap-1 xl:flex">
      {ids.map((id) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? 'true' : undefined}
            className={`relative block px-3.5 py-2 text-[0.95rem] font-semibold whitespace-nowrap transition-colors ${
              active === id ? 'text-ink' : 'text-ink/60 hover:text-ink'
            }`}
          >
            {t.nav[id]}
            {active === id && (
              <motion.span
                layoutId={lineId}
                aria-hidden
                className="absolute inset-x-3.5 -bottom-0.5 h-[3px] rounded-full bg-gold"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Social icons: Instagram and WhatsApp, the agency's two public channels. */
function Social({ t, className = '', small = false }) {
  const box = small
    ? 'grid size-8 place-items-center rounded-full text-white/75 transition-colors hover:text-gold'
    : 'grid size-10 place-items-center rounded-lg border border-ink/10 text-ink/70 transition-colors hover:border-gold hover:text-accent'
  return (
    <div className={`items-center gap-1.5 ${className}`}>
      <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" className={box}>
        <FaInstagram aria-hidden className="size-[1.05rem]" />
      </a>
      <a href={whatsappHref(t.whatsappText)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp" className={box}>
        <FaWhatsapp aria-hidden className="size-[1.05rem]" />
      </a>
    </div>
  )
}

/**
 * One sticky header: a navy contact strip over a white bar, the same at
 * the top of the page and while scrolling. Below xl the links move into a
 * menu card under the header.
 */
export default function Navbar() {
  const { t } = useI18n()
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef(null)
  const firstLinkRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) firstLinkRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const headerRef = useRef(null)
  const [menuTop, setMenuTop] = useState(80)
  useEffect(() => {
    if (open && headerRef.current) setMenuTop(Math.round(headerRef.current.getBoundingClientRect().bottom) + 8)
  }, [open])

  const menuButton = (ref) => (
    <button
      ref={ref}
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? t.nav.close : t.nav.open}
      className="grid size-11 place-items-center rounded-lg border border-ink/15 bg-white text-ink transition hover:border-gold xl:hidden"
    >
      {open ? <X className="size-5" /> : <Menu className="size-5" />}
    </button>
  )

  const explore = (extra = '') => (
    <a
      href={site.exploreTalentUrl}
      target="_blank"
      rel="noopener"
      title={t.nav.exploreHint}
      aria-label={t.nav.exploreHint}
      className={`btn-primary group hidden min-h-11 rounded-xl px-5 whitespace-nowrap shadow-[0_10px_24px_-10px_rgb(245_170_32/0.8)] sm:inline-flex ${extra}`}
    >
      {t.nav.explore} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  )

  return (
    <>
      {/* One header for the whole page: contact strip + main bar, kept on screen while scrolling. */}
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled || open ? 'shadow-[0_10px_30px_-16px_rgb(13_27_46/0.35)]' : ''
        }`}
      >
        <div className="theme-dark hidden bg-espresso text-[0.8rem] md:block">
          <div className="container-x flex h-10 items-center justify-between gap-6 text-white/75">
            <p className="hidden items-center gap-2 whitespace-nowrap lg:flex">
              <Clock aria-hidden className="size-3.5 text-gold" />
              <span>{t.contact.hoursLabel}: {t.contact.hours}</span>
            </p>
            <div className="ml-auto flex items-center gap-6 whitespace-nowrap">
              <a href={telHref} className="flex items-center gap-2 transition-colors hover:text-gold">
                <Phone aria-hidden className="size-3.5 text-gold" /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition-colors hover:text-gold">
                <Mail aria-hidden className="size-3.5 text-gold" /> {site.email}
              </a>
              <span aria-hidden className="h-4 w-px bg-white/20" />
              <Social t={t} small className="-mr-2 flex" />
            </div>
          </div>
        </div>
        <nav aria-label={t.nav.label} className="border-b border-ink/[0.08]">
          <div className="container-x flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
            <Logo />
            <NavLinks active={active} t={t} lineId="nav-line-top" />
            <div className="flex items-center gap-2">
              <LanguageSwitcher className="hidden sm:block" />
              <Social t={t} className="flex md:hidden" />
              {explore()}
              {menuButton(toggleRef)}
            </div>
          </div>
        </nav>
      </header>

      {/* Menu card opens just under the header. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu-backdrop"
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[44] bg-night/30 backdrop-blur-sm xl:hidden"
          />
        )}
        {open && (
          <motion.div
            key="menu"
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            style={{ top: menuTop, maxHeight: `calc(100svh - ${menuTop + 12}px)` }}
            className="fixed inset-x-3 z-[45] mx-auto max-w-7xl origin-top overflow-y-auto overscroll-contain rounded-2xl border border-ink/[0.08] bg-white shadow-[0_24px_60px_-20px_rgb(13_27_46/0.35)] sm:inset-x-5 xl:hidden"
          >
            <div className="flex flex-col p-5 sm:p-6">
              <ul className="grid">
                {ids.map((id, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.3 }}
                    className="border-b border-ink/[0.08] last:border-0"
                  >
                    <a
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === id ? 'true' : undefined}
                      className={`flex min-h-14 items-center justify-between gap-4 text-lg font-semibold ${
                        active === id ? 'text-accent' : 'text-ink hover:text-accent'
                      }`}
                    >
                      {t.nav[id]}
                      <ArrowUpRight aria-hidden className="size-5 opacity-50" />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <a
                href={site.exploreTalentUrl}
                target="_blank"
                rel="noopener"
                aria-label={t.nav.exploreHint}
                onClick={() => setOpen(false)}
                className="btn-primary mt-8 min-h-14 w-full text-center"
              >
                <Compass className="size-4 shrink-0" /> {t.hero.explore}
              </a>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <a href={whatsappHref(t.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn-ghost min-h-12 px-4">
                  <FaWhatsapp aria-hidden className="size-4 shrink-0" /> WhatsApp
                </a>
                <a href={telHref} className="btn-ghost min-h-12 px-4">
                  <Phone aria-hidden className="size-4 shrink-0" /> {t.contact.call}
                </a>
              </div>

              <LanguageSwitcher variant="grid" className="mt-8 border-t border-ink/[0.08] pt-6 sm:hidden" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
