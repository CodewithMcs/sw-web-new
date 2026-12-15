import SmartImage from './SmartImage'
import { talent } from '../data/talent'
import { portfolio } from '../data/portfolio'
import { useI18n } from '../i18n'


const sprockets = {
  backgroundImage:
    'linear-gradient(90deg, transparent 0 6px, #fff 6px 20px, transparent 20px 28px)',
  backgroundSize: '28px 100%',
}

function Strip({ ariaHidden }) {
  const { t } = useI18n()
  const frames = [
    ...portfolio.map((p, i) => ({ src: p.image, alt: t.portfolio.titles[i] })),
    ...talent.map((p) => ({ src: p.image, alt: `${p.name}, ${t.talent.categories[p.category]}` })),
  ]
  return (
    <ul aria-hidden={ariaHidden || undefined} className="flex shrink-0 gap-3 pr-3">
      {frames.map((f, i) => (
        <li key={i} className="relative w-44 shrink-0 sm:w-56">
          <SmartImage
            src={f.src}
            alt={ariaHidden ? '' : `${f.alt} (${t.demoImage})`}
            className="aspect-[3/2] rounded-[4px]"
            imgClassName="[filter:contrast(1.08)_saturate(1.1)_sepia(0.08)]"
          />
          <span className="absolute -bottom-5 left-1 font-mono text-[0.58rem] tracking-[0.2em] text-[#f5a142]">
            {String(i + 12).padStart(2, '0')} ▸ {String(i + 12).padStart(2, '0')}A
          </span>
        </li>
      ))}
    </ul>
  )
}

/** A slowly scrolling strip of 35mm film frames. */
export default function FilmStripBand() {
  const { t } = useI18n()
  return (
    <section aria-label={t.reel.label} className="relative overflow-hidden py-10 sm:py-14">
      <div className="-mx-4 -rotate-2 bg-[#14141c] py-3 shadow-[0_30px_60px_-30px_rgb(23_25_35/0.6)]">
        <div className="h-3 opacity-80" style={sprockets} />
        <div className="group flex overflow-hidden py-3 pb-7">
          <div className="animate-reel flex group-hover:[animation-play-state:paused]">
            <Strip />
            <Strip ariaHidden />
          </div>
        </div>
        <div className="h-3 opacity-80" style={sprockets} />
      </div>
    </section>
  )
}
