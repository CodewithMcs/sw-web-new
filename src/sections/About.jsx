import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Heart, Users } from 'lucide-react'
import SmartImage from '../components/SmartImage'
import { DotGrid, Orb, Ring } from '../components/FloatingElements'
import { img } from '../data/site'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const pillars = [
  { icon: Users, title: 'Artists & Creators', text: 'Actors, models, performers and creative personalities.' },
  { icon: Heart, title: 'Brands & Productions', text: 'Projects looking for the right face and voice.' },
]

export default function About() {
  const ref = useRef(null)
  const { container, item, viewport, reduce } = useScrollAnimation()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-30, 50])
  const y3 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [90, -90])

  return (
    <section id="about" ref={ref} className="section overflow-hidden">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={viewport}>
          <motion.span variants={item} className="eyebrow">
            <span className="size-1.5 rounded-full bg-accent" /> About Sunshine
          </motion.span>
          <motion.h2
            variants={item}
            className="mt-5 font-display text-[2.1rem] leading-[1.08] font-medium tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            Connecting Talent with <em className="text-gradient italic">Opportunities.</em>
          </motion.h2>
          <motion.p variants={item} className="mt-6 text-lg leading-relaxed text-muted">
            Sunshine Cast &amp; Celeb brings talent, creativity, and opportunities together. We aim to create
            meaningful connections between artists, casting opportunities, brands, and the entertainment
            industry.
          </motion.p>
          <motion.p variants={item} className="mt-4 leading-relaxed text-muted">
            Every great project starts with the right people. We listen closely, understand what a role or
            campaign truly needs, and help bring the right talent into the frame.
          </motion.p>

          <motion.div variants={item} className="mt-9 grid gap-4 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card flex gap-4 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lavender text-accent">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.a variants={item} href="#services" className="btn-primary group mt-9">
            Learn More <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </motion.a>
        </motion.div>

        {/* Layered 3D composition */}
        <div className="relative mx-auto aspect-square w-full max-w-[32rem]" style={{ perspective: 1200 }}>
          <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-lavender via-sky to-blush blur-2xl" />
          <DotGrid className="absolute -top-2 -right-2 h-32 w-32 opacity-70" />

          <motion.div
            style={{ y: y1 }}
            initial={{ opacity: 0, rotateY: reduce ? 0 : -18 }}
            whileInView={{ opacity: 1, rotateY: -8 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-[4%] left-[2%] w-[58%]"
          >
            <SmartImage
              src={img('1488426862026-3ee34a7d66df', 600, 760)}
              alt="Smiling artist during a portrait session (demo image)"
              className="aspect-[4/5] rounded-[2rem] border-[6px] border-white shadow-float"
            />
          </motion.div>

          <motion.div
            style={{ y: y2 }}
            initial={{ opacity: 0, rotateY: reduce ? 0 : 18 }}
            whileInView={{ opacity: 1, rotateY: 8 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-[2%] bottom-[4%] w-[52%]"
          >
            <SmartImage
              src={img('1492684223066-81342ee5ff30', 600, 760)}
              alt="Audience enjoying a live entertainment event (demo image)"
              className="aspect-[4/5] rounded-[2rem] border-[6px] border-white shadow-float"
            />
          </motion.div>

          <motion.div style={{ y: y3 }} className="absolute bottom-[14%] left-[6%]">
            <div className="glass animate-float flex items-center gap-3 rounded-2xl p-3 pr-5 shadow-lift">
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-[#ffb3cd] to-[#f07aa4] text-white">
                <Heart className="size-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold">Talent-first</span>
                <span className="block text-xs text-muted">People before projects</span>
              </span>
            </div>
          </motion.div>

          <Orb hue="lavender" className="animate-float absolute top-[2%] right-[30%] size-12" />
          <Ring className="animate-spin-slow absolute top-[40%] -right-3 size-16" />
          <Orb hue="pink" className="animate-float absolute bottom-[2%] left-[40%] size-7" style={{ animationDelay: '-3s' }} />
        </div>
      </div>
    </section>
  )
}
