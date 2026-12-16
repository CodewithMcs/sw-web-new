import { ArrowLeft } from 'lucide-react'
import Logo from '../components/Logo'
import { legal, legalUpdated } from '../data/legal'
import { site, telHref } from '../data/site'

/** Static Privacy Policy / Terms page (pre-rendered, no client script). */
export default function LegalPage({ kind }) {
  const doc = legal[kind]
  const other = legal[kind === 'privacy' ? 'terms' : 'privacy']
  return (
    <>
      <header className="theme-dark border-b border-white/[0.08] bg-espresso">
        <div className="container-x flex h-20 items-center justify-between gap-4">
          <Logo href="/" />
          <a href="/" className="btn-ghost min-h-11 px-5">
            <ArrowLeft aria-hidden className="size-4" /> Home
          </a>
        </div>
      </header>
      <main id="main" className="container-x max-w-3xl! py-16 sm:py-24">
        <p className="eyebrow">{site.name}</p>
        <h1 className="mt-5 font-display text-4xl sm:text-5xl">{doc.title}</h1>
        <p className="mt-4 text-sm text-muted">Last updated: {legalUpdated}</p>
        <div className="mt-12 grid gap-10">
          {doc.sections.map(([heading, paras]) => (
            <section key={heading}>
              <h2 className="font-display text-2xl text-ink">{heading}</h2>
              {paras.map((p) => (
                <p key={p.slice(0, 40)} className="mt-3 leading-relaxed text-ink/80">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="font-display text-2xl text-ink">Contact</h2>
            <p className="mt-3 leading-relaxed text-ink/80">
              <a className="underline decoration-gold/50 underline-offset-4 hover:text-accent" href={`mailto:${site.email}`}>{site.email}</a>
              {' · '}
              <a className="underline decoration-gold/50 underline-offset-4 hover:text-accent" href={telHref}>{site.phone}</a>
            </p>
          </section>
        </div>
      </main>
      <footer className="border-t border-ink/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-8 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <a href={other.path} className="hover:text-accent">{other.title}</a>
        </div>
      </footer>
    </>
  )
}
