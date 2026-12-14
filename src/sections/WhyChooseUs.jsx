import { motion } from 'framer-motion'
import { Gem, Lightbulb, Link2, ShieldCheck } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import TiltCard from '../components/TiltCard'
import { GradientBlobs } from '../components/FloatingElements'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const features = [
  {
    icon: Gem,
    title: 'Talent-First Approach',
    text: 'Artists are at the heart of everything we do — their strengths, comfort and growth come first.',
    grad: 'from-[#FFC24B] to-[#F5A623]',
    bg: 'bg-lavender',
  },
  {
    icon: Lightbulb,
    title: 'Creative Opportunities',
    text: 'We look for projects where talent can genuinely shine and creativity has room to breathe.',
    grad: 'from-[#FFE3A3] to-[#FF8A3D]',
    bg: 'bg-blush',
  },
  {
    icon: ShieldCheck,
    title: 'Professional Coordination',
    text: 'Clear communication and organised coordination, so every collaboration runs smoothly.',
    grad: 'from-[#2B2D4A] to-[#0D0E19]',
    bg: 'bg-sky',
  },
  {
    icon: Link2,
    title: 'Meaningful Connections',
    text: 'Thoughtful introductions between artists, brands and productions that are a real fit.',
    grad: 'from-[#FFC24B] to-[#F5A623]',
    bg: 'bg-lavender',
  },
]

export default function WhyChooseUs() {
  const { container, item, viewport } = useScrollAnimation({ stagger: 0.12 })

  return (
    <section className="section overflow-hidden" aria-labelledby="why-title">
      <GradientBlobs className="opacity-50" />
      <div className="container-x relative">
        <div id="why-title">
          <SectionTitle
            eyebrow="Why Sunshine"
            title="Your Talent."
            highlight="Our Connection."
            text="We believe meaningful opportunities begin with the right connections, creative thinking, and a passion for talent."
          />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
        >
          {features.map(({ icon: Icon, title, text, grad, bg }, i) => (
            <motion.div key={title} variants={item} className={i % 2 ? 'lg:mt-12' : ''}>
              <TiltCard max={8} className="h-full">
                <div className="glass group relative h-full rounded-3xl p-7 shadow-soft transition-shadow duration-500 hover:shadow-lift">
                  {/* Floating 3D icon stack */}
                  <div className="relative mb-10 h-20 w-24" style={{ transform: 'translateZ(50px)' }}>
                    <div className={`absolute top-3 left-5 size-16 rotate-12 rounded-2xl ${bg} transition-transform duration-500 group-hover:rotate-[20deg]`} />
                    <div
                      className={`animate-float relative grid size-16 place-items-center rounded-2xl bg-gradient-to-br ${grad} text-white shadow-[0_16px_30px_-12px_rgb(245_166_35/0.6),inset_0_2px_0_rgb(255_255_255/0.45)]`}
                      style={{ animationDelay: `${-i * 1.5}s` }}
                    >
                      <Icon className="size-7" strokeWidth={1.8} />
                    </div>
                    <span className="absolute -top-1 left-14 size-3 rounded-full bg-[#ffc36b] shadow-sm" />
                  </div>
                  <h3 className="font-display text-xl font-medium">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
