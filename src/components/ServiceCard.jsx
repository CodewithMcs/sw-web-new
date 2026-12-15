import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Minus } from 'lucide-react'
import TiltCard from './TiltCard'

export default function ServiceCard({ service, index, labels }) {
  const [open, setOpen] = useState(false)
  const Icon = service.icon
  const detailId = `service-detail-${index}`

  return (
    <TiltCard max={7} className="h-full">
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/[0.06] bg-gradient-to-b ${service.tint} p-7 shadow-soft transition-shadow duration-500 hover:shadow-lift sm:p-8`}
      >
        <span
          aria-hidden
          className="absolute top-6 right-7 font-display text-5xl text-ink/[0.05] italic select-none"
        >
          0{index + 1}
        </span>

        {/* 3D icon */}
        <div className="relative mb-8 size-16" style={{ transform: 'translateZ(40px)' }}>
          <div className={`absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-gradient-to-br ${service.iconTint} opacity-25 blur-md`} />
          <div
            className={`relative grid size-16 place-items-center rounded-2xl bg-gradient-to-br ${service.iconTint} text-white shadow-[inset_0_2px_0_rgb(255_255_255/0.45),inset_0_-4px_10px_rgb(0_0_0/0.12)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]`}
          >
            <Icon className="size-7 drop-shadow-sm" strokeWidth={1.8} />
          </div>
        </div>

        <h3 className="font-display text-[1.45rem] leading-snug font-medium tracking-tight" style={{ transform: 'translateZ(24px)' }}>
          {service.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted">{service.text}</p>

        <AnimatePresence initial={false}>
          {open && (
            <motion.p
              id={detailId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden text-sm leading-relaxed text-ink/75"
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
          className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-6 text-sm font-semibold text-accent"
        >
          {open ? labels.showLess : labels.learnMore}
          <span className="grid size-7 place-items-center rounded-full bg-white shadow-soft transition-transform duration-300 group-hover:translate-x-1">
            {open ? <Minus className="size-3.5" /> : <ArrowUpRight className="size-3.5" />}
          </span>
        </button>
      </article>
    </TiltCard>
  )
}
