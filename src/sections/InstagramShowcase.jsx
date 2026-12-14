import { motion } from 'framer-motion'
import { ArrowUpRight, Heart } from 'lucide-react'
import { FaInstagram } from 'react-icons/fa6'
import SectionTitle from '../components/SectionTitle'
import SmartImage from '../components/SmartImage'
import { instagramTiles } from '../data/portfolio'
import { site } from '../data/site'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function InstagramShowcase() {
  const { container, item, viewport } = useScrollAnimation({ stagger: 0.07 })

  return (
    <section className="section overflow-hidden" aria-labelledby="ig-title">
      <div className="container-x">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div id="ig-title">
            <SectionTitle
              align="left"
              className="text-center lg:text-left"
              eyebrow={site.instagramHandle}
              title="Stay Connected with"
              highlight="Sunshine."
              text="Follow our journey, explore creative moments, and stay updated with talent and entertainment highlights."
            />
          </div>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn group shrink-0 bg-gradient-to-r from-[#8067F5] via-[#c46bd8] to-[#f58aa8] px-7 text-white shadow-[0_14px_34px_-12px_rgb(196_107_216/0.8)] hover:-translate-y-0.5"
          >
            <FaInstagram className="size-5" /> Follow Us on Instagram
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6"
        >
          {instagramTiles.map((src, i) => (
            <motion.li key={src} variants={item} className={i % 2 ? 'lg:translate-y-8' : ''}>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${site.name} on Instagram`}
                className="group relative block overflow-hidden rounded-2xl shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
              >
                <SmartImage src={src} alt="" className="aspect-square" imgClassName="group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-gradient-to-br from-accent/70 to-[#f58aa8]/70 text-white opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <FaInstagram className="size-5" />
                    <Heart className="size-4 fill-white" />
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </motion.ul>
        <p className="mt-14 text-center text-xs text-muted">
          Static preview with sample artwork — visit Instagram for the latest posts.
        </p>
      </div>
    </section>
  )
}
