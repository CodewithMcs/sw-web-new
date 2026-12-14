import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowRight, Info } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import TalentCard from '../components/TalentCard'
import SmartImage from '../components/SmartImage'
import Modal from '../components/Modal'
import { talent, talentCategories } from '../data/talent'

export default function FeaturedTalent() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const close = useCallback(() => setSelected(null), [])

  const list = useMemo(
    () => (filter === 'All' ? talent : talent.filter((t) => t.category === filter)),
    [filter],
  )

  return (
    <section id="talent" className="section overflow-hidden">
      <div className="container-x">
        <SectionTitle
          eyebrow="Featured Talent"
          title="Meet the"
          highlight="Faces of Talent."
          text="Explore creative personalities and discover talent across different entertainment categories."
        />

        <LayoutGroup>
          <div role="tablist" aria-label="Filter talent by category" className="mt-10 flex flex-wrap justify-center gap-2">
            {talentCategories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`relative min-h-11 rounded-full px-5 text-sm font-medium transition-colors ${
                  filter === c ? 'text-white' : 'border border-ink/[0.08] bg-white text-ink/70 hover:text-ink'
                }`}
              >
                {filter === c && (
                  <motion.span layoutId="talent-filter" className="absolute inset-0 -z-0 rounded-full bg-accent shadow-[0_8px_20px_-8px_rgb(128_103_245/0.8)]" />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>

        <motion.div layout className="mt-12 grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.name}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={i % 2 === 1 ? 'lg:translate-y-10' : ''}
              >
                <TalentCard person={p} onView={setSelected} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-16 flex items-center justify-center gap-2 text-center text-xs text-muted lg:mt-24">
          <Info className="size-3.5 shrink-0" />
          Sample profiles with illustrated artwork, shown for demonstration only.
        </p>
      </div>

      <Modal open={!!selected} onClose={close} label={selected ? `${selected.name} profile` : 'Profile'} className="max-w-3xl">
        {selected && (
          <div className="grid sm:grid-cols-[0.9fr_1fr]">
            <SmartImage src={selected.image} alt={`${selected.name} — demo profile`} className="aspect-[4/5] sm:aspect-auto sm:h-full" />
            <div className="flex flex-col p-7 sm:p-9">
              <span className="eyebrow self-start">{selected.category}</span>
              <h3 className="mt-4 font-display text-4xl font-medium">{selected.name}</h3>
              <p className="mt-4 leading-relaxed text-muted">{selected.intro}</p>
              <div className="mt-6 rounded-2xl bg-mist p-4 text-sm text-muted">
                This is a <strong className="text-ink">demo profile</strong> illustrating how artist profiles will
                appear. Real profiles will be added with each artist&apos;s approval.
              </div>
              <a href="#contact" onClick={close} className="btn-primary group mt-auto self-start pt-0 sm:mt-8">
                Enquire about talent <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
