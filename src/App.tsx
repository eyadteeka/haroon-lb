import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { CategoriesSection } from './sections/CategoriesSection'
import { ExchangePolicySection } from './sections/ExchangePolicySection'
import { HeroSection } from './sections/HeroSection'
import { RangeSection } from './sections/RangeSection'
import { VisitSection } from './sections/VisitSection'
import { WhyHarounSection } from './sections/WhyHarounSection'
import { WorkSection } from './sections/WorkSection'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        انتقل إلى المحتوى
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <CategoriesSection />
        <RangeSection />
        <WhyHarounSection />
        <WorkSection />
        <ExchangePolicySection />
        <VisitSection />
      </main>
      <Footer />
    </>
  )
}

export default App
