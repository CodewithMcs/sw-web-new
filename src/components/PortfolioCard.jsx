import { motion } from 'framer-motion'
import { Expand } from 'lucide-react'
import SmartImage from './SmartImage'

const ratio = { tall: 'aspect-[3/4]', wide: 'aspect-[4/3]', square: 'aspect-square' }

export default function PortfolioCard({ item, onOpen }) {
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
        aria-label={`Open preview: ${item.title}`}
        className="group relative block w-full overflow-hidden rounded-3xl border-[5px] border-white bg-white text-left shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-float"
      >
        <SmartImage
          src={item.image}
          alt={`${item.title} — demo image`}
          className={`${ratio[item.size]} w-full rounded-[1.2rem]`}
          imgClassName="[filter:contrast(1.06)_saturate(1.06)_sepia(0.05)] group-hover:scale-[1.06]"
        />
        <figcaption className="absolute inset-x-[5px] bottom-[5px] flex items-end justify-between rounded-b-[1.2rem] bg-gradient-to-t from-ink/65 to-transparent p-4 pt-12 text-white opacity-100 transition-opacity duration-500 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
          <span>
            <span className="block text-[0.68rem] font-semibold tracking-[0.14em] text-white/75 uppercase">
              {item.category}
            </span>
            <span className="mt-0.5 block font-display text-lg">{item.title}</span>
          </span>
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/25 backdrop-blur">
            <Expand className="size-4" />
          </span>
        </figcaption>
      </button>
    </motion.figure>
  )
}
