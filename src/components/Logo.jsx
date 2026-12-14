/** Typographic wordmark (not an official logo). */
export default function Logo({ className = '', dark = false }) {
  return (
    <a href="#home" aria-label="Sunshine Cast & Celeb — back to top" className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative grid size-9 place-items-center rounded-xl bg-gradient-to-br from-[#E7A94F] to-accent shadow-[0_8px_20px_-8px_rgb(181_47_40/0.8)] transition-transform duration-500 group-hover:rotate-[8deg]">
        <span className="font-display text-lg leading-none text-white italic">S</span>
        <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full bg-[#ffc36b] ring-2 ring-white" />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-[1.2rem] font-semibold tracking-tight ${dark ? 'text-white' : ''}`}>Sunshine</span>
        <span className={`mt-0.5 block text-[0.62rem] font-semibold tracking-[0.28em] uppercase ${dark ? 'text-gold' : 'text-accent'}`}>
          Cast &amp; Celeb
        </span>
      </span>
    </a>
  )
}
