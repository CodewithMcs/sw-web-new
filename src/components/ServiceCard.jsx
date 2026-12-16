import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Minus } from 'lucide-react'
import SmartImage from './SmartImage'

/** One service: film still, icon, title, short text and an expandable detail. */
export default function ServiceCard({ service, index, labels }) {
  const [open, setOpen] = useState(false)
  const Icon = service.icon
  const detailId = `service-detail-${index}`

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-surface shadow-soft transition duration-300 hover:border-gold/50 hover:shadow-lift">
      <div className="relative aspect-[16/10] overflow-hidden">
        <SmartImage
          src={service.image}
          alt=""
          className="h-full w-full"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="relative flex flex-1 flex-col px-6 pb-6 sm:px-7 sm:pb-7">
        <span className="-mt-7 mb-5 grid size-14 place-items-center rounded-xl bg-gold text-night ring-4 ring-surface">
          <Icon aria-hidden className="size-6" strokeWidth={1.8} />
        </span>

        <h3 className="font-display text-xl">{service.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{service.text}</p>

        <AnimatePresence initial={false}>
          {open && (
            <motion.p
              id={detailId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden text-sm leading-relaxed text-muted"
            >
              <span className="block pt-3">{service.detail}</span>
            </motion.p>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={detailId}
          className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-5 text-sm font-semibold text-accent"
        >
          {open ? labels.showLess : labels.learnMore}
          <span className="grid size-7 place-items-center rounded-full border border-gold/40 transition-transform duration-300 group-hover:translate-x-1">
            {open ? <Minus aria-hidden className="size-3.5" /> : <ArrowUpRight aria-hidden className="size-3.5" />}
          </span>
        </button>
      </div>
    </article>
  )
}
