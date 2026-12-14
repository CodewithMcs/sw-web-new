import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import { Orb } from '../components/FloatingElements'
import { services } from '../data/services'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Services() {
  const { container, item } = useScrollAnimation({ stagger: 0.1 })

  return (
    <section id="services" className="section overflow-hidden bg-mist">
      <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
      <Orb hue="blue" className="animate-float absolute top-28 left-[6%] hidden size-10 md:block" />
      <Orb hue="pink" className="animate-float absolute right-[8%] bottom-24 hidden size-8 md:block" style={{ animationDelay: '-4s' }} />

      <div className="container-x relative">
        <SectionTitle
          eyebrow="Our Services"
          title="Opportunities Begin with the"
          highlight="Right Connection."
          text="From discovering exceptional talent to creating meaningful industry connections, explore opportunities that bring creativity to life."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-6"
        >
          {services.map((s, i) => (
            <motion.div key={s.title} variants={item} className="h-full">
              <ServiceCard service={s} index={i} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
