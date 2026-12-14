import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

/** Brief letterbox opening, shown once per visit. */
export default function CinemaIntro() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem('sc-intro')
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!show) return undefined
    try {
      sessionStorage.setItem('sc-intro', '1')
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => setShow(false), reduce ? 0 : 1300)
    return () => clearTimeout(t)
  }, [show, reduce])

  const ease = [0.76, 0, 0.24, 1]

  return (
    <AnimatePresence>
      {show && !reduce && (
        <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[300]" exit={{ opacity: 1 }} transition={{ duration: 0.9 }}>
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-[#0f0f16]"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.9, ease }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0f0f16]"
            exit={{ y: '100%' }}
            transition={{ duration: 0.9, ease }}
          />
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.2em' }}
            animate={{ opacity: 1, letterSpacing: '0.42em' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-sm text-white/90 uppercase italic sm:text-base"
          >
            Sunshine Cast &amp; Celeb
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
