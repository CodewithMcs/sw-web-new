import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServicesOverview from './sections/ServicesOverview'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'
import About from './sections/About'
import Services from './sections/Services'
import Shinewoods from './sections/Shinewoods'
import WhyChooseUs from './sections/WhyChooseUs'
import Faq from './sections/Faq'
import Approach from './sections/Approach'
import Reviews from './sections/Reviews'
import { showReviews } from './data/reviews'
import Contact from './sections/Contact'
import { I18nProvider, useI18n } from './i18n'

function Page() {
  const { t } = useI18n()
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-night focus:px-4 focus:py-2 focus:text-white"
      >
        {t.skip}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ServicesOverview />
        <About />
        <Services />
        <Shinewoods />
        <WhyChooseUs />
        <Approach />
        {showReviews && <Reviews />}
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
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
