import { useState, useEffect, lazy, Suspense } from 'react'
import { MotionConfig, AnimatePresence } from 'framer-motion'
import SplashScreen from './components/SplashScreen'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'

const ServicesSection = lazy(() => import('./components/ServicesSection'))
const SolutionsShowcase = lazy(() => import('./components/SolutionsShowcase'))
const ProcessSection = lazy(() => import('./components/ProcessSection'))
const AboutSection = lazy(() => import('./components/AboutSection'))
const ContactSection = lazy(() => import('./components/ContactSection'))
const Footer = lazy(() => import('./components/Footer'))
const FloatingActions = lazy(() => import('./components/FloatingActions'))

export default function App() {
  const [selectedService, setSelectedService] = useState('')
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {showSplash && <SplashScreen onSkip={() => setShowSplash(false)} />}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col bg-white text-slate-900 overflow-x-clip">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <Suspense fallback={null}>
            <ServicesSection onSelectService={setSelectedService} />
            <SolutionsShowcase onSelectService={setSelectedService} />
            <ProcessSection />
            <AboutSection />
            <ContactSection selectedService={selectedService} onSelectService={setSelectedService} />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
          <FloatingActions />
        </Suspense>
      </div>
    </MotionConfig>
  )
}
