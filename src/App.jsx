import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import CinemaIntro from './components/CinemaIntro'
import FloatingActions from './components/FloatingActions'
import FilmStripBand from './components/FilmStripBand'
import About from './sections/About'
import Services from './sections/Services'
import Shinewoods from './sections/Shinewoods'
import FeaturedTalent from './sections/FeaturedTalent'
import Reach from './sections/Reach'
import WhyChooseUs from './sections/WhyChooseUs'
import Portfolio from './sections/Portfolio'
import InstagramShowcase from './sections/InstagramShowcase'
import Faq from './sections/Faq'
import Contact from './sections/Contact'
import { I18nProvider, useI18n } from './i18n'

function Page() {
  const { t } = useI18n()
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        {t.skip}
      </a>
      <CinemaIntro />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <FilmStripBand />
        <About />
        <Services />
        <Shinewoods />
        <FeaturedTalent />
        <Reach />
        <WhyChooseUs />
        <Portfolio />
        <InstagramShowcase />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
      <div aria-hidden className="film-grain" />
    </MotionConfig>
  )
}

export default function App({ lang, dict }) {
  return (
    <I18nProvider lang={lang} dict={dict}>
      <Page />
    </I18nProvider>
  )
}
