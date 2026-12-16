import { motion } from 'framer-motion'
import { Clapperboard, Disc3, Handshake, Star } from 'lucide-react'
import OverviewCard from '../components/OverviewCard'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useI18n } from '../i18n'

const icons = [Clapperboard, Star, Disc3, Handshake]

/** "Our Services" — four headline services, straight after the hero. */
export default function ServicesOverview() {
  const { t } = useI18n()
  const o = t.overview
  const { container, item } = useScrollAnimation({ stagger: 0.08 })

  return (
    <section id="our-services" aria-labelledby="our-services-title" className="relative bg-white pt-6 pb-16 sm:pb-20 lg:pb-24">
      <div className="container-x">
        <div className="flex items-center justify-center gap-5">
          <span aria-hidden className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-[#E99A00]/40 sm:block" />
          <h2 id="our-services-title" className="text-center font-display text-[2rem] font-extrabold text-[#071B35] sm:text-4xl lg:text-[2.75rem]">
            {o.h2[0]}
            <em className="text-[#E99A00]">{o.h2[1]}</em>
          </h2>
          <span aria-hidden className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-[#E99A00]/40 sm:block" />
        </div>
        <p className="mx-auto mt-3 max-w-2xl text-center text-base text-pretty text-[#687386] sm:text-lg">{o.text}</p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:mt-12 lg:grid-cols-4 lg:gap-6"
        >
          {o.items.map((s, i) => (
            <OverviewCard key={s.title} icon={icons[i]} title={s.title} text={s.text} variants={item} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
