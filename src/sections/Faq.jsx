import { Plus } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { useI18n } from '../i18n'

/**
 * Frequently asked questions. Uses native <details> so every answer is in the
 * page HTML (good for search engines) and works without JavaScript.
 * The same questions are published as FAQPage structured data.
 */
export default function Faq() {
  const { t } = useI18n()
  const f = t.faq

  return (
    <section id="faq" className="section overflow-hidden bg-mist">
      <div className="container-x">
        <SectionTitle eyebrow={f.eyebrow} title={f.h2[0]} highlight={f.h2[1]} />
        <div className="mx-auto mt-12 grid max-w-3xl gap-3">
          {f.items.map((it, i) => (
            <details
              key={it.q}
              open={i === 0}
              className="group card overflow-hidden p-0 transition-shadow open:shadow-lift"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left font-semibold [&::-webkit-details-marker]:hidden">
                <h3 className="text-base">{it.q}</h3>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-lavender text-accent transition-transform duration-300 group-open:rotate-45">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="px-6 pb-6 leading-relaxed text-muted">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
