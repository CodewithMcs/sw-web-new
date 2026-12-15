import { img } from './site'
import { Clapperboard, Star, Sparkles, Handshake, Mic2, Network } from 'lucide-react'

// Text for each service lives in src/i18n/*.js (services.items), in this order.
export const services = [
  {
    image: img('1485846234645-a62644f84728', 800, 500),
    icon: Clapperboard,
    tint: 'from-lavender to-surface',
    iconTint: 'from-[#FFC24B] to-[#F5A623]',
  },
  {
    image: img('1517841905240-472988babdf9', 800, 500),
    icon: Star,
    tint: 'from-blush to-surface',
    iconTint: 'from-[#FFE3A3] to-[#FF8A3D]',
  },
  {
    image: img('1598387993441-a364f854c3e1', 800, 500),
    icon: Sparkles,
    tint: 'from-sky to-surface',
    iconTint: 'from-[#2B2D4A] to-[#0D0E19]',
  },
  {
    image: img('1469334031218-e382a71b716b', 800, 500),
    icon: Handshake,
    tint: 'from-lavender to-surface',
    iconTint: 'from-[#FFC24B] to-[#F5A623]',
  },
  {
    image: img('1471341971476-ae15ff5dd4ea', 800, 500),
    icon: Mic2,
    tint: 'from-blush to-surface',
    iconTint: 'from-[#FFE3A3] to-[#F5A623]',
  },
  {
    image: img('1489599849927-2ee91cede3ba', 800, 500),
    icon: Network,
    tint: 'from-sky to-surface',
    iconTint: 'from-[#FFC24B] to-[#C77700]',
  },
]
