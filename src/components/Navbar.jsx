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
 * Transparent over the hero; turns into a dark glass bar once the page
 * scrolls. Below xl the links move into a full-screen menu.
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
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          solid
            ? 'border-b border-white/[0.08] bg-stage/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-black/60 to-transparent'
        }`}
      >
        <nav aria-label={t.nav.label} className="container-x flex h-[4.5rem] items-center justify-between gap-4 sm:h-20">
          <Logo />

          <ul className="hidden items-center gap-1 xl:flex">
            {ids.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    active === id ? 'text-white' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {t.nav[id]}
                  {active === id && (
                    <motion.span
                      layoutId="nav-line"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-gold shadow-[0_0_8px_1px_rgb(245_170_32/0.7)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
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
              className="btn-primary group hidden min-h-11 px-5 whitespace-nowrap sm:inline-flex"
            >
              <Compass className="size-4 transition-transform duration-500 group-hover:rotate-90" /> {t.nav.explore}
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.nav.close : t.nav.open}
              className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-gold/60 xl:hidden"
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
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[4.5rem] bottom-0 z-[45] overflow-y-auto overscroll-contain bg-stage/[0.98] backdrop-blur-xl sm:top-20 xl:hidden"
          >
            <div className="container-x flex min-h-full flex-col py-6">
              <ul className="grid">
                {ids.map((id, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.3 }}
                    className="border-b border-white/[0.07]"
                  >
                    <a
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === id ? 'true' : undefined}
                      className={`flex min-h-16 items-center justify-between gap-4 font-display text-[2rem] leading-none tracking-wide ${
                        active === id ? 'text-gold' : 'text-white hover:text-gold'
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

              <LanguageSwitcher variant="grid" dark className="mt-8 border-t border-white/[0.07] pt-6 sm:hidden" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
