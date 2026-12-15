import { img } from './site'
import { Clapperboard, Star, Sparkles, Handshake, Mic2, Network } from 'lucide-react'

// Text for each service lives in src/i18n/*.js (services.items), in this order.
export const services = [
  {
    image: img('1594909122845-11baa439b7bf', 800, 500),
    icon: Clapperboard,
    tint: 'from-lavender to-surface',
    iconTint: 'from-[#FFC24B] to-[#F5A623]',
  },
  {
    image: img('1496345875659-11f7dd282d1d', 800, 500),
    icon: Star,
    tint: 'from-blush to-surface',
    iconTint: 'from-[#FFE3A3] to-[#FF8A3D]',
  },
  {
    image: img('1460723237483-7a6dc9d0b212', 800, 500),
    icon: Sparkles,
    tint: 'from-sky to-surface',
    iconTint: 'from-[#2B2D4A] to-[#0D0E19]',
  },
  {
    image: img('1521791136064-7986c2920216', 800, 500),
    icon: Handshake,
    tint: 'from-lavender to-surface',
    iconTint: 'from-[#FFC24B] to-[#F5A623]',
  },
  {
    image: img('1511671782779-c97d3d27a1d4', 800, 500),
    icon: Mic2,
    tint: 'from-blush to-surface',
    iconTint: 'from-[#FFE3A3] to-[#F5A623]',
  },
  {
    image: img('1517604931442-7e0c8ed2963c', 800, 500),
    icon: Network,
    tint: 'from-sky to-surface',
    iconTint: 'from-[#FFC24B] to-[#C77700]',
  },
]
