import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import CinemaIntro from './components/CinemaIntro'
import FilmStripBand from './components/FilmStripBand'
import About from './sections/About'
import Services from './sections/Services'
import FeaturedTalent from './sections/FeaturedTalent'
import WhyChooseUs from './sections/WhyChooseUs'
import Portfolio from './sections/Portfolio'
import InstagramShowcase from './sections/InstagramShowcase'
import Contact from './sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <CinemaIntro />
      <Navbar />
      <main id="main">
        <Hero />
        <FilmStripBand />
        <About />
        <Services />
        <FeaturedTalent />
        <WhyChooseUs />
        <Portfolio />
        <InstagramShowcase />
        <Contact />
      </main>
      <Footer />
      <div aria-hidden className="film-grain" />
    </MotionConfig>
  )
}
