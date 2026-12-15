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
        <motion.span variants={item} className={`eyebrow ${dark ? 'text-gold!' : ''}`}>
          <span className="size-2 rounded-full bg-gold shadow-[0_0_10px_2px_rgb(245_166_35/0.6)]" />
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        id={id}
        variants={item}
        className={`mt-5 font-display text-[2.7rem] leading-[1] tracking-wide text-balance sm:text-6xl lg:text-[4.6rem] ${dark ? 'text-white' : ''}`}
      >
        {title}
        {highlight && <em className="text-gradient italic">{highlight}</em>}
      </motion.h2>
      {text && (
        <motion.p variants={item} className={`mt-5 text-base leading-relaxed text-pretty sm:text-lg ${dark ? 'text-white/65' : 'text-muted'}`}>
          {text}
        </motion.p>
      )}
    </motion.div>
  )
}
