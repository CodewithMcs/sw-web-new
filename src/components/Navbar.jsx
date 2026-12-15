import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Compass, Menu, X } from 'lucide-react'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'
import { navIds as ids, site } from '../data/site'
import { useI18n } from '../i18n'
import { useActiveSection } from '../hooks/useScrollAnimation'

export default function Navbar() {
  const { t } = useI18n()
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label={t.nav.label}
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-500 sm:px-5 ${
          scrolled || open
            ? 'border-gold/30 bg-surface/90 shadow-[0_10px_40px_-14px_rgb(13_14_25/0.2)] backdrop-blur-xl'
            : 'border-transparent bg-surface/60 backdrop-blur-md'
        }`}
      >
        <Logo />

        <ul className="hidden items-center gap-0.5 xl:flex">
          {ids.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative rounded-full px-2 py-2 text-[0.84rem] font-medium whitespace-nowrap transition-colors 2xl:px-3 2xl:text-sm ${
                  active === id ? 'text-ink' : 'text-ink/65 hover:text-ink'
                }`}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute -bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_8px_2px_rgb(245_166_35/0.7)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {t.nav[id]}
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
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.open}
            className="grid size-11 place-items-center rounded-xl border border-ink/10 bg-surface text-ink xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto mt-2 max-h-[calc(100svh-6rem)] max-w-7xl overflow-y-auto overscroll-contain rounded-2xl p-3 shadow-[0_20px_50px_-20px_rgb(23_25_35/0.25)] xl:hidden"
          >
            <LanguageSwitcher variant="grid" className="mb-3 border-b border-ink/[0.06] pb-3 sm:hidden" />
            <ul className="grid gap-1">
              {ids.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium ${
                      active === id ? 'bg-lavender text-accent' : 'text-ink hover:bg-mist'
                    }`}
                  >
                    {t.nav[id]}
                    <ArrowUpRight className="size-4 opacity-40" />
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
              className="btn-primary mt-3 w-full text-center"
            >
              <Compass className="size-4 shrink-0" /> {t.nav.explore} · Shinewoods
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
