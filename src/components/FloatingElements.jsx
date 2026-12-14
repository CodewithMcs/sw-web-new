/** Decorative, purely visual background layers (hidden from assistive tech). */

export function GradientBlobs({ className = '' }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="animate-blob absolute -top-24 -left-24 size-[28rem] rounded-full bg-lavender blur-3xl" />
      <div
        className="animate-blob absolute top-1/3 -right-32 size-[26rem] rounded-full bg-sky blur-3xl"
        style={{ animationDelay: '-6s' }}
      />
      <div
        className="animate-blob absolute -bottom-32 left-1/3 size-[24rem] rounded-full bg-blush blur-3xl"
        style={{ animationDelay: '-12s' }}
      />
    </div>
  )
}

/** A glossy 3D-looking sphere made with layered gradients. */
export function Orb({ className = '', hue = 'lavender', style }) {
  const palettes = {
    lavender: 'radial-gradient(circle at 30% 28%, #ffffff 0%, #FFF0CC 22%, #FFC24B 60%, #F5A623 100%)',
    pink: 'radial-gradient(circle at 30% 28%, #ffffff 0%, #FFE9D6 24%, #FFE3A3 62%, #FF8A3D 100%)',
    blue: 'radial-gradient(circle at 30% 28%, #ffffff 0%, #E6E8F2 24%, #2B2D4A 62%, #0D0E19 100%)',
  }
  return (
    <div
      aria-hidden
      className={`pointer-events-none rounded-full shadow-[0_24px_40px_-14px_rgb(245_166_35/0.45)] ${className}`}
      style={{ background: palettes[hue], ...style }}
    />
  )
}

/** A soft glass ring. */
export function Ring({ className = '', style }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none rounded-full border-[10px] border-white/80 shadow-[0_20px_40px_-18px_rgb(245_166_35/0.5),inset_0_2px_6px_rgb(245_166_35/0.25)] ${className}`}
      style={style}
    />
  )
}

/** Subtle dot grid. */
export function DotGrid({ className = '' }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none ${className}`}
      style={{
        backgroundImage: 'radial-gradient(rgb(245 166 35 / 0.28) 1.2px, transparent 1.2px)',
        backgroundSize: '16px 16px',
      }}
    />
  )
}
