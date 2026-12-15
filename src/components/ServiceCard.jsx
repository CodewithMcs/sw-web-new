import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Minus } from 'lucide-react'
import TiltCard from './TiltCard'
import SmartImage from './SmartImage'

export default function ServiceCard({ service, index, labels }) {
  const [open, setOpen] = useState(false)
  const Icon = service.icon
  const detailId = `service-detail-${index}`

  return (
    <TiltCard max={7} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b from-surface to-[#0b0c13] shadow-soft transition-shadow duration-500 hover:shadow-lift">
        {/* Film still */}
        <div className="relative aspect-[16/9] overflow-hidden">
          <SmartImage
            src={service.image}
            alt=""
            className="h-full w-full"
            imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110 [filter:contrast(1.1)_saturate(0.85)_sepia(0.25)_brightness(0.85)]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0f1019] via-[#0f1019]/30 to-transparent" />
          <span aria-hidden className="absolute top-4 right-5 font-display text-4xl leading-none text-white/80 drop-shadow">
            0{index + 1}
          </span>
        </div>

        <div className="relative flex flex-1 flex-col px-7 pb-7 sm:px-8 sm:pb-8">
          <div
            className={`-mt-8 mb-5 grid size-14 place-items-center rounded-2xl bg-gradient-to-br ${service.iconTint} text-white shadow-[0_12px_30px_-10px_rgb(245_166_35/0.6)] ring-4 ring-[#0f1019] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]`}
            style={{ transform: 'translateZ(40px)' }}
          >
            <Icon className="size-6" strokeWidth={1.8} />
          </div>

        <h3 className="font-display text-[1.7rem] leading-none tracking-wide" style={{ transform: 'translateZ(24px)' }}>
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
              className="overflow-hidden text-sm leading-relaxed text-ink/80"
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
          <span className="grid size-7 place-items-center rounded-full bg-white/10 transition-transform duration-300 group-hover:translate-x-1">
            {open ? <Minus className="size-3.5" /> : <ArrowUpRight className="size-3.5" />}
          </span>
        </button>
        </div>
      </article>
    </TiltCard>
  )
}
