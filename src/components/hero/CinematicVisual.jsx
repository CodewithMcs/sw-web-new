import { motion, useReducedMotion } from 'framer-motion'

/**
 * Film reel, clapperboard and golden film strip from the brand reference,
 * floating gently on a soft gold glow. Edges fade into the hero background.
 */
export default function CinematicVisual({ alt, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      <motion.div
        aria-hidden
        className="absolute inset-[12%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(255_181_27/0.45),transparent)] blur-2xl"
        animate={reduce ? undefined : { opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.img
        src="/images/hero/film-reel.webp"
        srcSet="/images/hero/film-reel-sm.webp 535w, /images/hero/film-reel.webp 892w"
        sizes="(min-width: 1280px) 52vw, 100vw"
        alt={alt}
        width="892"
        height="554"
        fetchPriority="high"
        decoding="async"
        className="fade-edges w-full select-none"
        draggable="false"
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
