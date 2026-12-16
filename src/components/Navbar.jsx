import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Compass, Menu, Phone, X } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { navIds as ids, site, telHref, whatsappHref } from '../data/site'
import { useI18n } from '../i18n'
import { useActiveSection } from '../hooks/useScrollAnimation'

/**
 * Floating rounded white bar that firms up once the page scrolls. Below xl the links move into a floating menu card.
 */
export default function Navbar() {
  const { t } = useI18n()
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef(null)
  const firstLinkRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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

  const solid = scrolled || open

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label={t.nav.label}
          className={`pointer-events-auto mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 rounded-2xl border pr-2 pl-4 transition-[background-color,box-shadow,border-color] duration-500 sm:h-[4.25rem] sm:pr-2.5 sm:pl-5 ${
            solid
              ? 'border-ink/[0.08] bg-white/95 shadow-[0_16px_40px_-18px_rgb(13_27_46/0.28)] backdrop-blur-xl'
              : 'border-ink/[0.07] bg-white/80 shadow-[0_10px_30px_-20px_rgb(13_27_46/0.25)] backdrop-blur-md'
          }`}
        >
          <Logo />

          <ul className="hidden items-center gap-1 rounded-xl border border-ink/[0.06] bg-mist/70 p-1 xl:flex">
            {ids.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative isolate block rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                    active === id ? 'text-night' : 'text-ink/70 hover:text-ink'
                  }`}
                >
                  {active === id && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden
                      className="absolute inset-0 -z-10 rounded-lg bg-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{t.nav[id]}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitcher className="hidden sm:block" />
            <a
              href={site.exploreTalentUrl}
              target="_blank"
              rel="noopener"
              title={t.nav.exploreHint}
              aria-label={t.nav.exploreHint}
              className="btn-primary group hidden min-h-11 rounded-xl px-5 whitespace-nowrap sm:inline-flex"
            >
              <Compass aria-hidden className="size-4" /> {t.nav.explore}
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.open}
              className="grid size-11 place-items-center rounded-xl border border-ink/15 bg-white text-ink transition hover:border-gold/60 xl:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Outside the header: its backdrop-filter would otherwise trap this fixed panel. */}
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
            className="fixed inset-x-3 top-[5.25rem] z-[45] mx-auto max-h-[calc(100svh-6rem)] max-w-7xl origin-top overflow-y-auto overscroll-contain rounded-2xl border border-ink/[0.08] bg-white shadow-[0_24px_60px_-20px_rgb(13_27_46/0.35)] sm:inset-x-5 sm:top-[5.75rem] sm:max-h-[calc(100svh-6.5rem)] xl:hidden"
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
