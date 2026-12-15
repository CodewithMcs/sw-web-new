import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import SmartImage from './SmartImage'

const ratio = { tall: 'aspect-[3/4]', wide: 'aspect-[4/3]', square: 'aspect-square' }

export default function PortfolioCard({ item, onOpen, labels }) {
  return (
    <motion.figure
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-5 break-inside-avoid"
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`${labels.open}: ${item.title}`}
        className="group relative block w-full overflow-hidden rounded-md bg-black text-left ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1.5 hover:ring-gold/60 hover:shadow-[0_30px_60px_-25px_rgb(255_194_75/0.35)]"
      >
        <SmartImage
          src={item.image}
          alt={`${item.title} — ${labels.demoImage}`}
          className={`${ratio[item.size]} w-full bg-black!`}
          imgClassName="[filter:contrast(1.15)_saturate(0.7)_sepia(0.35)_brightness(0.85)] transition-[filter,transform] duration-700 group-hover:scale-[1.06] group-hover:[filter:contrast(1.08)_saturate(1)_sepia(0.1)_brightness(1)]"
        />
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgb(255_194_75/0.22),rgb(255_138_61/0.28))] mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" />
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_45%,transparent_55%,rgb(0_0_0/0.45))]" />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/65 to-transparent p-4 pt-12 text-white opacity-100 transition-opacity duration-500 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
          <span>
            <span className="block text-[0.68rem] font-semibold tracking-[0.14em] text-white/75 uppercase">
              {item.categoryLabel}
            </span>
            <span className="mt-0.5 block font-display text-xl tracking-wide">{item.title}</span>
          </span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/25 backdrop-blur">
            <Expand className="size-4" />
          </span>
        </figcaption>
      </button>
    </motion.figure>
  )
}
