import Navbar from './components/Navbar'
import BackgroundEffects from './components/BackgroundEffects'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Calculator from './sections/Calculator'
import Features from './sections/Features'
import NutritionGuide from './sections/NutritionGuide'
import Testimonials from './sections/Testimonials'
import FAQ from './sections/FAQ'
import CTASection from './sections/CTASection'

export default function App() {
  return (
    <div className="relative min-h-screen bg-dark">
      <BackgroundEffects />
      <Navbar />
      <Hero />
      <Features />
      <Calculator />
      <NutritionGuide />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Footer />
    </div>
  )
}
