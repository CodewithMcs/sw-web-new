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
      <header className="border-b border-white/[0.08] bg-stage/80 backdrop-blur-xl">
        <div className="container-x flex h-20 items-center justify-between gap-4">
          <Logo href="/" />
          <a href="/" className="btn-ghost min-h-11 px-5">
            <ArrowLeft aria-hidden className="size-4" /> Home
          </a>
        </div>
      </header>
      <main id="main" className="container-x max-w-3xl! py-16 sm:py-24">
        <p className="eyebrow">{site.name}</p>
        <h1 className="mt-5 font-display text-6xl leading-none tracking-wide sm:text-7xl">{doc.title}</h1>
        <p className="mt-4 text-sm text-muted">Last updated: {legalUpdated}</p>
        <div className="mt-12 grid gap-10">
          {doc.sections.map(([heading, paras]) => (
            <section key={heading}>
              <h2 className="font-display text-3xl tracking-wide text-gold">{heading}</h2>
              {paras.map((p) => (
                <p key={p.slice(0, 40)} className="mt-3 leading-relaxed text-white/80">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <section>
            <h2 className="font-display text-3xl tracking-wide text-gold">Contact</h2>
            <p className="mt-3 leading-relaxed text-white/80">
              <a className="underline decoration-gold/50 underline-offset-4 hover:text-gold" href={`mailto:${site.email}`}>{site.email}</a>
              {' · '}
              <a className="underline decoration-gold/50 underline-offset-4 hover:text-gold" href={telHref}>{site.phone}</a>
            </p>
          </section>
        </div>
      </main>
      <footer className="border-t border-white/[0.08]">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-8 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <a href={other.path} className="hover:text-gold">{other.title}</a>
        </div>
      </footer>
    </>
  )
}
