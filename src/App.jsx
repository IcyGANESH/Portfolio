import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagicCursor from './components/MagicCursor'
import Navbar from './components/Navbar'
import EnhancedHeroSection from './components/EnhancedHeroSection'
import AchievementTrailSection from './components/AchievementTrailSection'
import EnhancedProjectsSection from './components/EnhancedProjectsSection'
import EnhancedSkillsSection from './components/EnhancedSkillsSection'
import EnhancedExperienceSection from './components/EnhancedExperienceSection'
import ContactSection from './components/ContactSection'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    // Initialize GSAP ScrollTrigger
    ScrollTrigger.refresh()

    // Page load animation
    gsap.from('body', {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
    })

    // Cleanup on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <div className="w-full overflow-x-hidden bg-midnight-900">
      {/* Magic Cursor */}
      <MagicCursor />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="w-full">
        {/* Hero Section - The Great Hall */}
        <section id="hero">
          <EnhancedHeroSection />
        </section>

        {/* Achievement Trail - India Innovates 2026 */}
        <section id="achievement-trail">
          <AchievementTrailSection />
        </section>

        {/* Projects Section - The Room of Requirement */}
        <section id="projects">
          <EnhancedProjectsSection />
        </section>

        {/* Skills Section - Potions & Charms */}
        <section id="skills">
          <EnhancedSkillsSection />
        </section>

        {/* Experience Section - The Houses & Dumbledore's Army */}
        <section id="experience">
          <EnhancedExperienceSection />
        </section>

        {/* Contact Section - Send a Raven */}
        <section id="contact">
          <ContactSection />
        </section>
      </main>

      {/* Scroll to Top Button (Optional Enhancement) */}
      <ScrollToTopButton />
    </div>
  )
}

/**
 * ScrollToTopButton component - Floating action button for scroll to top
 */
const ScrollToTopButton = () => {
  const scrollToTop = () => {
    gsap.to(window, { duration: 1, scrollTo: 0, ease: 'power2.inOut' })
  }

  useEffect(() => {
    const handleScroll = () => {
      const btn = document.getElementById('scroll-to-top')
      if (btn) {
        if (window.scrollY > 300) {
          gsap.to(btn, { opacity: 1, pointerEvents: 'auto', duration: 0.3 })
        } else {
          gsap.to(btn, { opacity: 0, pointerEvents: 'none', duration: 0.3 })
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <button
      id="scroll-to-top"
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-midnight-900 rounded-full flex items-center justify-center font-bold text-xl transition-all duration-300 opacity-0 pointer-events-none z-40 hover:scale-110 shadow-glow button-magical"
      aria-label="Scroll to top"
    >
      ↑
    </button>
  )
}

export default App
