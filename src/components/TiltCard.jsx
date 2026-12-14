import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useFinePointer } from '../hooks/useScrollAnimation'
import { useReducedMotion } from 'framer-motion'

/**
 * Wraps children in a 3D tilt that follows the mouse.
 * Disabled automatically on touch devices and with reduced motion.
 */
export default function TiltCard({ children, className = '', max = 10, glare = true, ...rest }) {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const enabled = fine && !reduce

  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const spring = { stiffness: 180, damping: 18, mass: 0.4 }
  const rotateX = useSpring(useTransform(my, [0, 1], [max, -max]), spring)
  const rotateY = useSpring(useTransform(mx, [0, 1], [-max, max]), spring)
  const glareX = useTransform(mx, [0, 1], ['0%', '100%'])
  const glareY = useTransform(my, [0, 1], ['0%', '100%'])
  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.45), transparent 55%)`,
  )

  const onMove = (e) => {
    if (!enabled) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <div style={{ perspective: 1000 }} className={className} {...rest}>
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={enabled ? { rotateX, rotateY, transformStyle: 'preserve-3d' } : undefined}
        className="group/tilt relative h-full"
      >
        {children}
        {enabled && glare && (
          <motion.div
            aria-hidden
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
          />
        )}
      </motion.div>
    </div>
  )
}
