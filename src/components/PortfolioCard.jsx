import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import SmartImage from './SmartImage'
import { img } from '../data/site'

// Every card uses the same 4:5 crop, centred on faces where there are any.
const crop = (id, w) => `${img(id, w, Math.round(w * 1.25))}&crop=faces,center`
const widths = [400, 600, 800, 1000]

export default function PortfolioCard({ item, onOpen, labels }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full min-[520px]:w-[calc(50%-0.625rem)] lg:w-[calc((100%-2.5rem)/3)]"
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`${labels.open}: ${item.title}`}
        className="group relative block w-full overflow-hidden rounded-xl bg-espresso text-left shadow-soft ring-1 ring-ink/10 transition-shadow duration-300 hover:shadow-lift"
      >
        <SmartImage
          src={crop(item.id, 800)}
          srcSet={widths.map((w) => `${crop(item.id, w)} ${w}w`).join(', ')}
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 520px) 46vw, 92vw"
          alt={`${item.title} — ${labels.demoImage}`}
          className="aspect-[4/5] w-full bg-espresso!"
          imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-espresso/85 via-espresso/30 to-transparent p-4 pt-16 text-white">
          <span className="min-w-0">
            <span className="block text-xs font-semibold text-gold">{item.categoryLabel}</span>
            <span className="mt-0.5 block font-display text-lg">{item.title}</span>
          </span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-gold group-hover:text-night">
            <Expand aria-hidden className="size-4" />
          </span>
        </span>
      </button>
    </motion.li>
  )
}
