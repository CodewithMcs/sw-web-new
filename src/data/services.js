import { img } from './site'
import { Clapperboard, Drama, Film, ListChecks, Megaphone, Tv } from 'lucide-react'

// Casting services (source: shinewoods.com). Text for each lives in
// src/i18n/locales/*.js (services.items), in this order. Images are demo
// stock photography (Unsplash) — replace freely.
export const services = [
  { icon: Film, image: img('1478720568477-152d9b164e26', 800, 500) }, // Feature Film Casting
  { icon: Clapperboard, image: img('1594909122845-11baa439b7bf', 800, 500) }, // Short Film & Documentary Casting
  { icon: Megaphone, image: img('1554048612-b6a482bc67e5', 800, 500) }, // Ad Film Casting
  { icon: Tv, image: img('1503095396549-807759245b35', 800, 500) }, // Television & Series Casting
  { icon: ListChecks, image: img('1496345875659-11f7dd282d1d', 800, 500) }, // Verified Talent Shortlists
  { icon: Drama, image: img('1524504388940-b1c1722653e1', 800, 500) }, // Audition & Casting Support
]
