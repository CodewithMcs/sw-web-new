import { img } from './site'
import { Aperture, Clapperboard, Drama, Film, Sprout, UserCog } from 'lucide-react'

// Text for each service lives in src/i18n/locales/*.js (services.items), in
// this order. Images are demo stock photography (Unsplash) — replace freely.
export const services = [
  { icon: Clapperboard, image: img('1594909122845-11baa439b7bf', 800, 500) }, // Casting & Talent Discovery
  { icon: UserCog, image: img('1496345875659-11f7dd282d1d', 800, 500) }, // Artist Management
  { icon: Sprout, image: img('1524504388940-b1c1722653e1', 800, 500) }, // Fresh Faces Discovery
  { icon: Drama, image: img('1503095396549-807759245b35', 800, 500) }, // Models & Performers
  { icon: Film, image: img('1478720568477-152d9b164e26', 800, 500) }, // Film & Advertisement Casting
  { icon: Aperture, image: img('1554048612-b6a482bc67e5', 800, 500) }, // Production & Creative Support
]
