import { useRef } from 'react'
import { useScrollText, useInkReveal, useParallax } from '../hooks/useAnimations'
import { useThemeStore } from '../hooks/useThemeStore'
import FloatingCandles from './FloatingCandles'

/**
 * HeroSection component - "The Great Hall"
 * Features parallax candles, apparition text effect, and scroll-triggered animations
 */
export const HeroSection = () => {
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const candlesRef = useParallax(0.3)
  const { toggleLumos, isLumosActive } = useThemeStore()

  // Animate title text
  useScrollText({
    delay: 0.2,
    duration: 1.2,
    fromOpacity: 0,
    fromY: 100,
  })

  // Animate subtitle with stagger
  const inkRef = useInkReveal({
    delay: 0.5,
    duration: 1.5,
    stagger: 0.1,
  })

  return (
    <section className="relative h-screen w-full bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900 overflow-hidden">
      {/* Floating Candles Background */}
      <div ref={candlesRef} className="absolute inset-0 w-full h-full">
        <FloatingCandles />
      </div>

      {/* Magical vignette effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-midnight-900/80 pointer-events-none" />

      {/* Content Container */}
      <div className="relative h-full w-full flex flex-col items-center justify-center px-4 z-10">
        {/* Top decoration - magical stars */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2">
          <div className="relative w-32 h-32 opacity-40">
            <div className="absolute inset-0 border-2 border-gold-400 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
            <div className="absolute inset-4 border-2 border-gold-500 rounded-full animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />
            <div className="absolute inset-8 border-2 border-emerald-500 rounded-full" />
          </div>
        </div>

        {/* Main Content */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Name - Apparition Effect */}
          <div ref={titleRef} className="mb-4 overflow-hidden">
            <h1 className="text-7xl md:text-8xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-parchment-100 via-gold-400 to-parchment-100 drop-shadow-lg" style={{
              animation: 'fadeInUp 1.2s ease-out',
              textShadow: '0 0 30px rgba(244, 163, 57, 0.4)',
            }}>
              GANESH GUPTA
            </h1>
          </div>

          {/* Title and Credentials - Ink Reveal */}
          <div ref={inkRef} className="space-y-2 mb-12">
            <div data-ink-reveal className="text-2xl md:text-3xl font-serif text-gold-300">
              The Arcane Developer
            </div>
            <div data-ink-reveal className="text-lg md:text-xl font-serif text-parchment-200 tracking-wide">
              B.Tech CSE (AI) | AWS Certified Cloud Practitioner
            </div>
            <div data-ink-reveal className="text-base md:text-lg font-serif text-emerald-400">
              Machine Learning Enthusiast • AI & Robotics Engineer
            </div>
          </div>

          {/* Descriptive paragraph */}
          <p className="text-parchment-200/80 text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed font-serif">
            Crafting spells in Python & Java. Building artifacts with Machine Learning & Cloud Architecture. 
            A wanderer through the realms of AI, IoT, and Cybersecurity. Welcome to my corner of the wizarding world.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a 
              href="#projects"
              className="px-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-midnight-900 font-bold font-display text-lg rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-glow-lg button-magical"
            >
              Explore Artifacts
            </a>
            
            <button 
              onClick={toggleLumos}
              className={`px-8 py-4 font-bold font-display text-lg rounded-lg transition-all duration-300 transform hover:scale-105 button-magical border-2 ${
                isLumosActive 
                  ? 'border-emerald-400 text-emerald-400 hover:bg-emerald-400/10 hover:shadow-emerald-500' 
                  : 'border-gold-400 text-gold-400 hover:bg-gold-400/10 hover:shadow-gold'
              }`}
            >
              {isLumosActive ? '✨ Nox' : '🕯️ Lumos'}
            </button>
          </div>
        </div>

        {/* Scroll Indicator - Footprint Animation */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="text-gold-400 text-center">
            <div className="text-sm mb-2 font-serif">Scroll Down</div>
            <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>

        {/* Floating Footprints (decorative) */}
        <div className="absolute bottom-32 left-10 text-4xl opacity-20 animate-pulse">👣</div>
        <div className="absolute bottom-24 left-20 text-3xl opacity-15 animate-pulse" style={{ animationDelay: '0.2s' }}>👣</div>
        <div className="absolute bottom-40 right-10 text-4xl opacity-20 animate-pulse" style={{ animationDelay: '0.4s' }}>👣</div>
      </div>

      {/* CSS Animation for Apparition Effect */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
            filter: blur(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }
      `}</style>
    </section>
  )
}

export default HeroSection
