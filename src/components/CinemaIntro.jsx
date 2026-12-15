import { useEffect, useLayoutEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useI18n } from '../i18n'

// useLayoutEffect warns during server rendering; fall back to useEffect there.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Brief letterbox opening, shown once per visit. */
export default function CinemaIntro() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  // Starts hidden so the pre-rendered HTML never contains the overlay; it is
  // switched on before the first paint for first-time visitors only.
  const [show, setShow] = useState(false)

  useIsoLayoutEffect(() => {
    try {
      if (!sessionStorage.getItem('sc-intro')) setShow(true)
    } catch {
      /* ignore */
    }
  }, [])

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
            {t.intro}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
