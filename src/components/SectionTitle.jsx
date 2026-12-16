import { motion } from 'framer-motion'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function SectionTitle({ id, eyebrow, title, highlight, text, align = 'center', className = '', dark = false }) {
  const { container, item, viewport } = useScrollAnimation()
  const centered = align === 'center'

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'} ${className}`}
    >
      {eyebrow && (
        <motion.span variants={item} className={`eyebrow ${dark ? 'text-accent!' : ''}`}>
          <span className="h-px w-8 bg-gold" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        id={id}
        variants={item}
        className={`mt-5 font-display text-[2rem] text-balance sm:text-4xl lg:text-[2.75rem] ${dark ? 'text-white' : ''}`}
      >
        {title}
        {highlight && <em className="text-accent">{highlight}</em>}
      </motion.h2>
      {text && (
        <motion.p variants={item} className={`mt-5 text-base leading-relaxed text-pretty sm:text-lg ${dark ? 'text-white/65' : 'text-muted'}`}>
          {text}
        </motion.p>
      )}
    </motion.div>
  )
}
