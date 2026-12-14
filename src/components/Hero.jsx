import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, BadgeCheck, Camera, Clapperboard, Sparkles, Star } from 'lucide-react'
import SmartImage from './SmartImage'
import Viewfinder from './Viewfinder'
import { DotGrid, GradientBlobs, Orb, Ring } from './FloatingElements'
import { img, site } from '../data/site'
import { useFinePointer } from '../hooks/useScrollAnimation'

const ease = [0.22, 1, 0.36, 1]

const heroImages = {
  main: img('1531746020798-e6953c6e8e04', 900, 1150),
  left: img('1507003211169-0a1dd7228f2d', 400, 500),
  right: img('1517841905240-472988babdf9', 400, 500),
}

const categories = ['Actors', 'Models', 'Performers', 'Influencers', 'Creative Artists']

export default function Hero() {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const interactive = fine && !reduce

  // Mouse-driven depth
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const rotY = useTransform(sx, [-1, 1], [-7, 7])
  const rotX = useTransform(sy, [-1, 1], [6, -6])
  const useLayer = (f, z) => ({
    x: useTransform(sx, [-1, 1], [-f, f]),
    y: useTransform(sy, [-1, 1], [-f, f]),
    z,
  })
  const layer1 = useLayer(26, 70)
  const layer2 = useLayer(14, 50)
  const layer3 = useLayer(40, 100)

  // Scroll parallax
  const { scrollY } = useScroll()
  const textY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 80])
  const artY = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -50])

  const onMove = (e) => {
    if (!interactive) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const fade = (delay) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  })

  return (
    <section
      id="home"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="grain-bg relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 lg:min-h-[100svh] lg:pt-40 lg:pb-24"
    >
      <GradientBlobs className="-z-10 opacity-80" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="spot-beam left-[2%] opacity-70" style={{ '--r': '-18deg' }} />
        <div className="spot-beam right-[4%] opacity-60" style={{ '--r': '16deg', animationDelay: '-6s' }} />
      </div>
      <DotGrid className="absolute top-32 left-[46%] -z-10 hidden h-40 w-56 opacity-60 lg:block" />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-8">
        {/* Copy */}
        <motion.div style={{ y: textY }} className="relative z-10 text-center lg:text-left">
          <motion.span {...fade(0.05)} className="eyebrow">
            <Sparkles className="size-3.5" /> Casting · Talent · Celebrity
          </motion.span>

          <motion.h1
            {...fade(0.15)}
            className="mt-6 font-display text-[2.9rem] leading-[1.02] font-medium tracking-[-0.025em] text-balance sm:text-6xl lg:text-[5.2rem]"
          >
            Where <em className="text-gradient italic">Talent</em> Meets Opportunity.
          </motion.h1>

          <motion.p
            {...fade(0.28)}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg lg:mx-0"
          >
            Discover exceptional talent, connect with creative personalities, and bring extraordinary
            entertainment opportunities to life.
          </motion.p>

          <motion.div
            {...fade(0.4)}
            className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
          >
            <a
              href={site.exploreTalentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group h-14 px-7 text-[0.95rem]">
              Explore Talent
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn-ghost h-14 px-7 text-[0.95rem]">
              Let&apos;s Collaborate
            </a>
          </motion.div>

          <motion.ul
            {...fade(0.52)}
            aria-label="Talent categories"
            className="mt-10 flex flex-wrap justify-center gap-2 lg:justify-start"
          >
            {categories.map((c) => (
              <li
                key={c}
                className="rounded-full border border-ink/[0.07] bg-white/70 px-3.5 py-1.5 text-xs font-medium text-ink/70 backdrop-blur"
              >
                {c}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* 3D composition */}
        <motion.div
          style={{ y: artY, perspective: 1400 }}
          initial={{ opacity: 0, scale: reduce ? 1 : 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease }}
          className="relative mx-auto aspect-[4/4.6] w-full max-w-[34rem]"
        >
          <motion.div style={{ rotateX: rotX, rotateY: rotY }} className="preserve-3d absolute inset-0">
            {/* Back layer: tinted frames */}
            <div
              className="absolute inset-x-[12%] top-[4%] bottom-[8%] rotate-[-7deg] rounded-[2.5rem] bg-gradient-to-br from-lavender to-sky shadow-soft"
              style={{ transform: 'translateZ(-80px) rotate(-7deg)' }}
            />
            <div
              className="absolute inset-x-[14%] top-[6%] bottom-[6%] rounded-[2.5rem] bg-gradient-to-tr from-blush to-white shadow-soft"
              style={{ transform: 'translateZ(-40px) rotate(5deg)' }}
            />

            {/* Main portrait */}
            <div
              className="absolute inset-x-[16%] top-[2%] bottom-[10%] overflow-hidden rounded-[2.3rem] border-[6px] border-white shadow-float"
              style={{ transform: 'translateZ(20px)' }}
            >
              <SmartImage
                eager
                src={heroImages.main}
                alt="Portrait of a confident artist in soft studio light (demo image)"
                className="h-full w-full"
                imgClassName="[filter:contrast(1.08)_saturate(1.08)_sepia(0.06)]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/35 to-transparent" />
              <Viewfinder />
              <div className="absolute bottom-6 left-7 flex items-center gap-2 text-white">
                <span className="grid size-8 place-items-center rounded-full bg-white/25 backdrop-blur">
                  <Camera className="size-4" />
                </span>
                <span className="text-xs font-semibold tracking-wide">Featured Talent</span>
              </div>
            </div>

            {/* Floating profile card — left */}
            <motion.div style={layer1} className="absolute top-[14%] -left-1 w-[38%] sm:-left-4">
              <div className="animate-float glass rounded-2xl p-2 shadow-float" style={{ animationDelay: '-2s' }}>
                <SmartImage
                  src={heroImages.left}
                  alt="Demo model profile portrait"
                  className="aspect-[4/4.4] w-full rounded-xl"
                />
                <div className="flex items-center justify-between px-1.5 pt-2 pb-1">
                  <div>
                    <p className="text-[0.7rem] font-semibold sm:text-xs">Model</p>
                    <p className="text-[0.6rem] text-muted sm:text-[0.68rem]">Demo profile</p>
                  </div>
                  <BadgeCheck className="size-4 text-accent" />
                </div>
              </div>
            </motion.div>

            {/* Floating profile card — right */}
            <motion.div style={layer2} className="absolute right-0 bottom-[16%] w-[36%] sm:-right-3">
              <div className="animate-float glass rounded-2xl p-2 shadow-float">
                <SmartImage
                  src={heroImages.right}
                  alt="Demo actor profile portrait"
                  className="aspect-[4/4.4] w-full rounded-xl"
                />
                <div className="flex items-center justify-between px-1.5 pt-2 pb-1">
                  <div>
                    <p className="text-[0.7rem] font-semibold sm:text-xs">Actor</p>
                    <p className="text-[0.6rem] text-muted sm:text-[0.68rem]">Demo profile</p>
                  </div>
                  <Star className="size-4 fill-[#ffc36b] text-[#ffc36b]" />
                </div>
              </div>
            </motion.div>

            {/* Small floating labels */}
            <motion.div style={layer3} className="absolute top-[3%] right-[6%]">
              <div
                className="animate-float glass flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-xs font-semibold shadow-lift"
                style={{ animationDelay: '-4s' }}
              >
                <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-[#F2C27A] to-[#C9772E] text-white">
                  <Clapperboard className="size-3.5" />
                </span>
                Now Casting
              </div>
            </motion.div>

            <motion.div style={layer2} className="absolute bottom-[3%] left-[8%]">
              <div
                className="animate-float glass flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-xs font-semibold shadow-lift"
                style={{ animationDelay: '-1s' }}
              >
                <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-[#E7A94F] to-accent text-white">
                  <Sparkles className="size-3.5" />
                </span>
                Talent · Brands · Stories
              </div>
            </motion.div>

            {/* Decorative 3D shapes */}
            <motion.div style={layer3} className="absolute top-[40%] -right-2 hidden sm:block">
              <Orb hue="lavender" className="animate-float size-14" />
            </motion.div>
            <motion.div style={layer1} className="absolute -top-2 left-[14%]">
              <Orb hue="pink" className="animate-float size-9" style={{ animationDelay: '-3s' }} />
            </motion.div>
            <motion.div style={layer2} className="absolute bottom-[26%] -left-3">
              <Ring className="animate-spin-slow size-16 sm:size-20" />
            </motion.div>
            <motion.div style={layer3} className="absolute right-[18%] bottom-[-2%]">
              <Orb hue="blue" className="animate-float size-7" style={{ animationDelay: '-5s' }} />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
