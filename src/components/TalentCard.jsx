import { ArrowUpRight } from 'lucide-react'
import TiltCard from './TiltCard'
import SmartImage from './SmartImage'

export default function TalentCard({ person, onView }) {
  return (
    <TiltCard max={9}>
      <article className="group relative overflow-hidden rounded-3xl border-[5px] border-white bg-white shadow-soft transition-shadow duration-500 hover:shadow-float">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
          <SmartImage
            src={person.image}
            alt={`${person.name}, ${person.category.toLowerCase()} — demo profile`}
            className="h-full w-full"
            imgClassName="group-hover:scale-[1.07]"
          />
          <span className="glass absolute top-3 left-3 rounded-full px-3 py-1 text-[0.7rem] font-semibold text-ink shadow-soft">
            {person.category}
          </span>
          <span className="absolute top-3 right-3 rounded-full bg-ink/40 px-2.5 py-1 text-[0.62rem] font-semibold tracking-wide text-white uppercase backdrop-blur">
            Demo
          </span>
        </div>

        <div className="px-4 pt-4 pb-3" style={{ transform: 'translateZ(30px)' }}>
          <h3 className="font-display text-[1.35rem] font-medium">{person.name}</h3>
          <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm leading-snug text-muted">{person.intro}</p>
          <button
            type="button"
            onClick={() => onView(person)}
            className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-lavender px-4 text-xs font-semibold text-accent transition-all duration-300 hover:bg-accent hover:text-white"
          >
            View Profile <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </article>
    </TiltCard>
  )
}
