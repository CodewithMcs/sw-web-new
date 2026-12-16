import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Languages } from 'lucide-react'
import { LANGS, getLang, useI18n } from '../i18n'

function LangLink({ l, active, className }) {
  return (
    <a
      href={l.path}
      hrefLang={l.code}
      lang={l.code}
      aria-current={active ? 'page' : undefined}
      className={className}
    >
      <span className="truncate">{l.label}</span>
      <span lang="en" className="ml-auto shrink-0 text-[0.7rem] font-medium opacity-55">
        {l.english}
      </span>
      {active && <Check aria-hidden className="size-3.5 shrink-0 text-accent" />}
    </a>
  )
}

/**
 * Language picker. `variant="dropdown"` is the compact button in the navbar;
 * `variant="grid"` lists every language (mobile menu, footer). Both are plain
 * links, so search engines can follow them to every language version.
 */
export default function LanguageSwitcher({ variant = 'dropdown', className = '', dark = false }) {
  const { lang, t } = useI18n()
  const current = getLang(lang)
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (variant === 'grid') {
    return (
      <nav aria-label={t.langLabel} className={className}>
        <ul className="grid grid-cols-2 gap-1.5">
          {LANGS.map((l) => (
            <li key={l.code}>
              <LangLink
                l={l}
                active={l.code === lang}
                className={`flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold transition-colors ${
                  l.code === lang
                    ? dark
                      ? 'bg-gold/15 text-accent'
                      : 'bg-lavender text-accent'
                    : dark
                      ? 'text-white/70 hover:bg-white/5 hover:text-accent'
                      : 'text-ink/75 hover:bg-mist'
                }`}
              />
            </li>
          ))}
        </ul>
      </nav>
    )
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={`${t.langLabel}: ${current.label}`}
        className="flex min-h-11 items-center gap-2 rounded-full border border-ink/10 bg-surface/80 px-3.5 text-sm font-semibold text-ink transition hover:border-gold/60"
      >
        <Languages aria-hidden className="size-4 text-accent" />
        <span className="xl:max-2xl:hidden max-w-[7rem] truncate">{current.label}</span>
        <span lang="en" className="hidden uppercase xl:max-2xl:inline">{current.code}</span>
        <ChevronDown aria-hidden className={`size-4 text-ink/50 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <nav
        id="lang-menu"
        aria-label={t.langLabel}
        className={`absolute top-full right-0 z-50 mt-2 w-64 origin-top-right rounded-2xl border border-ink/[0.06] bg-surface p-1.5 shadow-[0_24px_60px_-20px_rgb(13_14_25/0.35)] transition duration-200 ${
          open ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0'
        }`}
      >
        <ul className="grid gap-0.5">
          {LANGS.map((l) => (
            <li key={l.code}>
              <LangLink
                l={l}
                active={l.code === lang}
                className={`flex min-h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold transition-colors ${
                  l.code === lang ? 'bg-lavender text-accent' : 'text-ink/80 hover:bg-mist hover:text-ink'
                }`}
              />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
