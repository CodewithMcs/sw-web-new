import { ArrowUpRight } from 'lucide-react'
import TiltCard from './TiltCard'
import SmartImage from './SmartImage'

export default function TalentCard({ person, onView, labels }) {
  return (
    <TiltCard max={9}>
      <article className="group relative overflow-hidden rounded-3xl border-[5px] border-white bg-white shadow-soft transition-shadow duration-500 hover:shadow-float">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
          <SmartImage
            src={person.image}
            alt={`${person.name}, ${person.categoryLabel} — ${labels.demoProfile}`}
            className="h-full w-full"
            imgClassName="[filter:contrast(1.06)_saturate(1.06)_sepia(0.05)] group-hover:scale-[1.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />

          <span className="glass absolute top-3 left-3 rounded-full px-3 py-1 text-[0.7rem] font-semibold text-ink shadow-soft">
            {person.categoryLabel}
          </span>
          <span className="absolute top-3 right-3 rounded-full bg-ink/40 px-2.5 py-1 text-[0.62rem] font-semibold tracking-wide text-white uppercase backdrop-blur">
            {labels.demo}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5 text-white" style={{ transform: 'translateZ(30px)' }}>
            <h3 className="font-display text-2xl font-medium">{person.name}</h3>
            <p className="mt-1.5 line-clamp-2 text-sm text-white/80">{person.intro}</p>
            <button
              type="button"
              onClick={() => onView(person)}
              className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-ink transition-all duration-300 hover:bg-lavender hover:text-accent sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100"
            >
              {labels.view} <ArrowUpRight className="size-3.5" />
            </button>
          </div>
        </div>
      </article>
    </TiltCard>
  )
}
