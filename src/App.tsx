import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { DarkModeProvider } from './contexts/DarkModeContext'
import FaviconSwitcher from './components/FaviconSwitcher'
import Navigation from './components/section/Navigation'
import { BubbleBackground } from '@/components/ui/components-backgrounds-bubble'
import About from './components/section/About'
import './App.css'
import './styles/theme.css'

// Lazy load project pages - add your project page imports here
const PHIIngestionAgent = lazy(() => import('./pages/projects/PHIIngestionAgent'))
const CyberDefenseXR = lazy(() => import('./pages/projects/CyberDefenseXR'))
const BiosphereDigitalTwin = lazy(() => import('./pages/projects/BiosphereDigitalTwin'))
const LundgrenRetailXR = lazy(() => import('./pages/projects/LundgrenRetailXR'))
const AvantSecureDashboard = lazy(() => import('./pages/projects/AvantSecureDashboard'))
const ZeroTrustInfrastructure = lazy(() => import('./pages/projects/ZeroTrustInfrastructure'))
const Contact = lazy(() => import('./pages/Contact'))

// Lazy load below-the-fold components for better initial load
const HowIWork = lazy(() => import('./components/section/HowIWork'))
const Projects = lazy(() => import('./components/section/Projects'))
const StepInside = lazy(() => import('./components/section/StepInside'))
const TeachingVoice = lazy(() => import('./components/section/TeachingVoice'))
const Experience = lazy(() => import('./components/section/Experience'))
const Skills = lazy(() => import('./components/section/Skills'))
const Certifications = lazy(() => import('./components/section/Certifications'))
const Footer = lazy(() => import('./components/Footer'))

function HomePage() {
  return (
    <>
      <BubbleBackground
        interactive
        trackWindow
        aria-hidden="true"
        className="dm-bubbles"
      />
      <About />
      <div className="dm-veil">
      <Suspense fallback={<div className="h-screen" />}>
        <Projects />
        <HowIWork />
        <StepInside />
        <Skills />
        <Experience />
        <TeachingVoice />
        <Certifications />
      </Suspense>
      </div>
    </>
  )
}

function AppContent() {
  return (
    <>
      <FaviconSwitcher />
      <Navigation />
      <div className="app transition-colors duration-300" >
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <main id="main-content" className="main-content">
          <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/contact" element={<Contact />} />
              {/* Project routes */}
              <Route path="/projects/cyber-defense-xr" element={<CyberDefenseXR />} />
              <Route path="/projects/phi-ingestion-agent" element={<PHIIngestionAgent />} />
              <Route path="/projects/biosphere-digital-twin" element={<BiosphereDigitalTwin />} />
              <Route path="/projects/lundgren-retail-xr" element={<LundgrenRetailXR />} />
              <Route path="/projects/avant-secure-dashboard" element={<AvantSecureDashboard />} />
              <Route path="/projects/zero-trust-infrastructure" element={<ZeroTrustInfrastructure />} />
            </Routes>
          </Suspense>
        </main>
        <Suspense fallback={<div className="h-32 flex items-center justify-center">Loading...</div>}>
          <Footer />
        </Suspense>
      </div>
    </>
  )
}

function App() {
  return (
    <DarkModeProvider>
      <AppContent />
    </DarkModeProvider>
  )
}

export default App