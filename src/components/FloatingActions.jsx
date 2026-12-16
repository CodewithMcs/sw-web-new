import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { whatsappHref } from '../data/site'
import { useI18n } from '../i18n'

export default function FloatingActions() {
  const { t } = useI18n()
  const reduce = useReducedMotion()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    document.getElementById('main')?.focus?.({ preventScroll: true })
  }

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-40 flex flex-col items-center gap-3 sm:right-6 sm:bottom-6 print:hidden">
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="top"
            type="button"
            onClick={toTop}
            aria-label={t.footer.top}
            title={t.footer.top}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto grid size-11 place-items-center rounded-full border border-gold/40 bg-night/85 text-accent shadow-lg shadow-black/30 backdrop-blur transition-colors hover:bg-gold hover:text-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <ArrowUp className="size-5" aria-hidden />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={whatsappHref(t.whatsappText)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contact.whatsapp}
        title={t.contact.whatsapp}
        className="group pointer-events-auto relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
      >
        <span aria-hidden className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping [animation-duration:2.5s]" />
        <FaWhatsapp className="relative size-7" aria-hidden />
      </a>
    </div>
  )
}
