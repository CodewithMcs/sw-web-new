/** Decorative, purely visual background glow (hidden from assistive tech). */
export function GradientBlobs({ className = '' }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 bg-[radial-gradient(40%_35%_at_10%_10%,rgb(245_170_32/0.12),transparent_70%),radial-gradient(35%_35%_at_95%_40%,rgb(255_138_61/0.08),transparent_70%),radial-gradient(35%_30%_at_40%_100%,rgb(245_170_32/0.08),transparent_70%)] ${className}`}
    />
  )
}
