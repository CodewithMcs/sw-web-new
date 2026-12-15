import { Languages } from 'lucide-react'
import { LANGS, useI18n } from '../i18n'

/**
 * Plain links to each language version (crawlable, with hreflang), so search
 * engines and visitors can reach every version of the page.
 */
export default function LanguageSwitcher({ className = '', dark = false }) {
  const { lang, t } = useI18n()

  return (
    <nav aria-label={t.langLabel} className={`flex items-center ${className}`}>
      <Languages aria-hidden className={`mr-1.5 size-4 shrink-0 ${dark ? 'text-gold' : 'text-ink/50'}`} />
      <ul className={`flex items-center rounded-full p-0.5 ${dark ? 'bg-white/10' : 'bg-ink/[0.05]'}`}>
        {LANGS.map((l) => {
          const active = l.code === lang
          return (
            <li key={l.code}>
              <a
                href={l.path}
                hrefLang={l.code}
                lang={l.code}
                aria-current={active ? 'page' : undefined}
                title={l.label}
                className={`flex min-h-9 items-center rounded-full px-2.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-gold text-ink shadow-[0_0_12px_-2px_rgb(245_166_35/0.7)]'
                    : dark
                      ? 'text-white/70 hover:text-gold'
                      : 'text-ink/60 hover:text-ink'
                }`}
              >
                {l.short}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
