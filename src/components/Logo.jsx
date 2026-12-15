import { useI18n } from '../i18n'

/** Typographic wordmark with a sun mark (not an official logo). */
export default function Logo({ className = '', dark = false, href = '#home' }) {
  const { t } = useI18n()
  return (
    <a href={href} aria-label={t.logoLabel} className={`group inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" className="size-9 transition-transform duration-[1.2s] ease-out group-hover:rotate-90" aria-hidden>
        <defs>
          <radialGradient id="sun-core" cx="40%" cy="35%" r="70%">
            <stop offset="0" stopColor="#fff3c4" />
            <stop offset="0.45" stopColor="#ffc24b" />
            <stop offset="1" stopColor="#ff8a3d" />
          </radialGradient>
        </defs>
        {Array.from({ length: 12 }, (_, i) => (
          <rect
            key={i}
            x="19"
            y="1.5"
            width="2"
            height={i % 2 ? 5 : 7}
            rx="1"
            fill="#f5a623"
            transform={`rotate(${i * 30} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="9.5" fill="url(#sun-core)" />
      </svg>
      <span className="leading-none">
        <span className={`block font-serif text-[1.45rem] font-semibold tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
          Sunshine
        </span>
        <span className={`mt-0.5 block text-[0.6rem] font-bold tracking-[0.32em] uppercase ${dark ? 'text-gold' : 'text-accent'}`}>
          Cast &amp; Celeb
        </span>
      </span>
    </a>
  )
}
