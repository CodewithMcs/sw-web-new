import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

/**
 * Film reel, clapperboard and golden film strip from the brand reference.
 * Floats gently, drifts as the page scrolls and tilts towards the pointer.
 * Edges fade into the hero background.
 */
export default function CinematicVisual({ alt, className = '' }) {
  const reduce = useReducedMotion()

  // Scroll: sink and turn slightly as the hero scrolls away.
  const { scrollY } = useScroll()
  const drift = useTransform(scrollY, [0, 700], [0, 90])
  const turn = useTransform(scrollY, [0, 700], [0, -4])

  // Pointer: a soft 3D tilt, springy so it settles smoothly.
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 })
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 })

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={reduce ? undefined : { y: drift, rotate: turn }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative [perspective:1000px] ${className}`}
    >
      <motion.div
        aria-hidden
        className="absolute inset-[12%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(255_181_27/0.45),transparent)] blur-2xl"
        animate={reduce ? undefined : { opacity: [0.6, 1, 0.6], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div style={reduce ? undefined : { rotateX, rotateY }} className="[transform-style:preserve-3d]">
        <motion.picture
          className="block"
          animate={reduce ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Phones and tablets: tighter crop without the navy swoosh, blended top and bottom. */}
          <source media="(max-width: 1279px)" srcSet="/images/hero/film-reel-m.webp" />
          <img
            src="/images/hero/film-reel.webp"
            srcSet="/images/hero/film-reel-sm.webp 535w, /images/hero/film-reel.webp 892w"
            sizes="52vw"
            alt={alt}
            width="892"
            height="554"
            fetchPriority="high"
            decoding="async"
            draggable="false"
            className="fade-edges w-full select-none"
          />
        </motion.picture>
        {/* Sparkles drifting up through the light. */}
        {!reduce &&
          [
            ['22%', '30%', 0],
            ['58%', '18%', 1.4],
            ['76%', '46%', 2.6],
            ['40%', '62%', 3.4],
          ].map(([left, top, delay]) => (
            <motion.span
              key={left}
              aria-hidden
              className="absolute size-2 rounded-full bg-[#FFD36B] shadow-[0_0_12px_4px_rgb(255_181_27/0.7)]"
              style={{ left, top }}
              animate={{ y: [0, -30, -60], opacity: [0, 1, 0], scale: [0.6, 1, 0.4] }}
              transition={{ duration: 4, delay, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}
      </motion.div>
    </motion.div>
  )
}
