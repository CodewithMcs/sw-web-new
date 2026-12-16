import { motion } from 'framer-motion'

/** White service card with a golden icon tile and a soft lift on hover. */
export default function OverviewCard({ icon: Icon, title, text, variants }) {
  return (
    <motion.article
      variants={variants}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-[#FFB51B]/20 bg-white px-3 py-6 text-center sm:rounded-3xl sm:px-6 sm:py-8 shadow-[0_18px_40px_-24px_rgb(233_154_0/0.55)] transition-shadow hover:shadow-[0_26px_50px_-22px_rgb(233_154_0/0.7)]"
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#FFB51B] to-[#E99A00] transition-transform duration-500 group-hover:scale-x-100" />
      <span className="grid size-12 place-items-center rounded-xl sm:size-16 sm:rounded-2xl bg-gradient-to-br from-[#FFF4DA] to-[#FFE3A6] text-[#E99A00] shadow-inner transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:from-[#FFB51B] group-hover:to-[#E99A00] group-hover:text-white">
        <Icon aria-hidden className="size-6 sm:size-8" strokeWidth={1.9} />
      </span>
      <h3 className="mt-4 font-display text-base leading-snug font-bold text-[#071B35] sm:mt-5 sm:text-xl">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#687386] sm:mt-2 sm:text-[0.95rem]">{text}</p>
    </motion.article>
  )
}
