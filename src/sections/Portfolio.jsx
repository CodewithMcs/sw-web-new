import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import PortfolioCard from '../components/PortfolioCard'
import Modal from '../components/Modal'
import { portfolio, portfolioCategories } from '../data/portfolio'
import { useI18n } from '../i18n'

export default function Portfolio() {
  const { t } = useI18n()
  const pf = t.portfolio
  const [filter, setFilter] = useState('All')
  const [index, setIndex] = useState(-1)

  const items = useMemo(
    () =>
      portfolio
        .map((p, i) => ({ ...p, title: pf.titles[i], categoryLabel: pf.categories[p.category] }))
        .filter((p) => filter === 'All' || p.category === filter),
    [filter, pf],
  )
  const current = items[index]
  const close = useCallback(() => setIndex(-1), [])
  const step = useCallback((d) => setIndex((i) => (i + d + items.length) % items.length), [items.length])

  useEffect(() => {
    if (index < 0) return undefined
    const onKey = (e) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, step])

  return (
    <section id="portfolio" className="section bg-espresso [background-image:radial-gradient(50%_40%_at_50%_0%,rgb(255_194_75/0.12),transparent_70%),radial-gradient(60%_60%_at_0%_100%,rgb(255_138_61/0.3),transparent_70%)]">
      <div className="container-x">
        <SectionTitle
          dark
          eyebrow={pf.eyebrow}
          title={pf.h2[0]}
          highlight={pf.h2[1]}
          text={pf.text}
        />

        <LayoutGroup>
          <div role="tablist" aria-label={pf.filterLabel} className="mt-10 flex flex-wrap justify-center gap-2">
            {portfolioCategories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`relative min-h-11 rounded-full px-5 text-sm font-medium transition-colors ${
                  filter === c ? 'text-espresso' : 'border border-white/15 text-white/70 hover:border-gold/60 hover:text-white'
                }`}
              >
                {filter === c && (
                  <motion.span layoutId="portfolio-filter" className="absolute inset-0 rounded-full bg-gold" />
                )}
                <span className="relative">{pf.categories[c]}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>

        <div className="mt-12 columns-1 gap-5 min-[520px]:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <PortfolioCard key={item.image} item={item} onOpen={() => setIndex(i)} labels={{ open: pf.open, demoImage: t.demoImage }} />
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-8 text-center text-xs text-white/45">
          {pf.note}
        </p>
      </div>

      <Modal open={!!current} onClose={close} label={current ? `${pf.preview}: ${current.title}` : pf.preview} className="max-w-5xl bg-surface">
        {current && (
          <figure>
            <AnimatePresence mode="wait">
              <motion.img
                key={current.image}
                src={current.image.replace('w=900', 'w=1600')}
                alt={`${current.title} — ${t.demoImage}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-h-[72svh] w-full bg-mist object-contain"
              />
            </AnimatePresence>
            <figcaption className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-accent uppercase">{current.categoryLabel}</p>
                <p className="font-display text-xl">{current.title}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-2 hidden text-xs text-muted sm:inline">
                  {index + 1} / {items.length}
                </span>
                <button type="button" onClick={() => step(-1)} aria-label={pf.prev} className="grid size-11 place-items-center rounded-full border border-ink/10 transition hover:bg-lavender hover:text-accent">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label={pf.next} className="grid size-11 place-items-center rounded-full border border-ink/10 transition hover:bg-lavender hover:text-accent">
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </figcaption>
          </figure>
        )}
      </Modal>
    </section>
  )
}
