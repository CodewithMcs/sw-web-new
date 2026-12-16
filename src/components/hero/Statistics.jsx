import { Disc3, Sparkles, Users } from 'lucide-react'

/** Three company figures with icons and vertical separators. */
export default function Statistics({ items, className = '' }) {
  const icons = [Users, Disc3, Sparkles]
  return (
    <dl className={`grid grid-cols-1 gap-4 min-[420px]:grid-cols-3 min-[420px]:gap-0 ${className}`}>
      {items.map(({ value, label }, i) => {
        const Icon = icons[i]
        return (
          <div
            key={label}
            className={`flex items-center gap-3 min-[420px]:flex-col min-[420px]:items-start sm:flex-row sm:items-center ${
              i ? 'min-[420px]:border-l min-[420px]:border-[#15243A]/10 min-[420px]:pl-4 sm:pl-6' : ''
            } ${i < 2 ? 'min-[420px]:pr-4 sm:pr-6' : ''}`}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#FFB51B] to-[#E99A00] text-white shadow-[0_8px_18px_-8px_rgb(233_154_0/0.9)]">
              <Icon aria-hidden className="size-5" strokeWidth={2.2} />
            </span>
            <div className="flex flex-col-reverse">
              <dt className="text-[0.78rem] leading-snug text-[#687386]">{label}</dt>
              <dd className="font-display text-[1.6rem] leading-none font-extrabold text-[#15243A]">{value}</dd>
            </div>
          </div>
        )
      })}
    </dl>
  )
}
