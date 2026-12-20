import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProofMarquee } from './components/ProofMarquee'
import { Projects } from './components/Projects'
import { Achievements } from './components/Achievements'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { BeyondCode } from './components/BeyondCode'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF8F5] text-[#111827]">
        {/* Warm cream/off-white background with subtle grid lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAF8F5]"
        >
          <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_90%_75%_at_50%_0%,#000_55%,transparent_100%)]" />
        </div>

        <div className="relative z-10">
          <Navbar />
          <main className="bg-transparent">
            <Hero />
            <ProofMarquee />
            <Projects />
            <Achievements />
            <Experience />
            <Skills />
            <BeyondCode />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  )
}
