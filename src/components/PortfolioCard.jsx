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
        className="group relative block w-full overflow-hidden rounded-md bg-black text-left ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1.5 hover:ring-gold/60 hover:shadow-[0_30px_60px_-25px_rgb(255_194_75/0.35)]"
      >
        <SmartImage
          src={crop(item.id, 800)}
          srcSet={widths.map((w) => `${crop(item.id, w)} ${w}w`).join(', ')}
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 520px) 46vw, 92vw"
          alt={`${item.title} — ${labels.demoImage}`}
          className="aspect-[4/5] w-full bg-black!"
          imgClassName="[filter:contrast(1.06)_saturate(0.78)_brightness(0.9)] transition-[filter,transform] duration-700 group-hover:scale-[1.05] group-hover:[filter:none]"
        />
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgb(255_194_75/0.14),rgb(255_138_61/0.14))] mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" />
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_45%,transparent_60%,rgb(0_0_0/0.4))]" />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 pt-16 text-white">
          <span className="min-w-0">
            <span className="block text-[0.68rem] font-semibold tracking-[0.14em] text-gold uppercase">{item.categoryLabel}</span>
            <span className="mt-0.5 block font-display text-xl tracking-wide">{item.title}</span>
          </span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-gold group-hover:text-night">
            <Expand aria-hidden className="size-4" />
          </span>
        </span>
      </button>
    </motion.li>
  )
}
