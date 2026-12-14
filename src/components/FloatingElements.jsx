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
    lavender: 'radial-gradient(circle at 30% 28%, #ffffff 0%, #F7E3C0 22%, #E7A94F 60%, #B52F28 100%)',
    pink: 'radial-gradient(circle at 30% 28%, #ffffff 0%, #F9E2D6 24%, #F2C27A 62%, #C9772E 100%)',
    blue: 'radial-gradient(circle at 30% 28%, #ffffff 0%, #EFE4DA 24%, #6B4A3A 62%, #2A1A15 100%)',
  }
  return (
    <div
      aria-hidden
      className={`pointer-events-none rounded-full shadow-[0_24px_40px_-14px_rgb(181_47_40/0.45)] ${className}`}
      style={{ background: palettes[hue], ...style }}
    />
  )
}

/** A soft glass ring. */
export function Ring({ className = '', style }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none rounded-full border-[10px] border-white/80 shadow-[0_20px_40px_-18px_rgb(181_47_40/0.5),inset_0_2px_6px_rgb(181_47_40/0.25)] ${className}`}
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
        backgroundImage: 'radial-gradient(rgb(181 47 40 / 0.28) 1.2px, transparent 1.2px)',
        backgroundSize: '16px 16px',
      }}
    />
  )
}
