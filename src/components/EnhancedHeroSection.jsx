import { useRef, useState, useEffect } from 'react'
import { useCounterAnimation } from '../hooks/useAnimations'
import gsap from 'gsap'

/**
 * StatCounter - Animated achievement statistics
 */
const StatCounter = ({ number, label, icon }) => {
  const counterRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isVisible) {
        setIsVisible(true)
        
        gsap.fromTo(
          counterRef.current,
          { textContent: '0' },
          {
            textContent: number,
            duration: 2.5,
            snap: { textContent: 1 },
            ease: 'power2.out',
          }
        )
      }
    }, { threshold: 0.5 })

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [number, isVisible])

  return (
    <div className="glass-effect p-6 rounded-lg text-center border border-gold-400/30 hover:border-gold-400/60 transition-all duration-300 hover:shadow-glow">
      <div className="text-4xl mb-2">{icon}</div>
      <div ref={counterRef} className="text-5xl font-bold font-display text-gold-400 mb-2">
        0
      </div>
      <p className="text-parchment-200/70 font-serif text-sm">{label}</p>
    </div>
  )
}

/**
 * EnhancedHeroSection - Interactive hero with portrait and stats
 */
export const EnhancedHeroSection = () => {
  const portraitRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    // Animate portrait entrance
    gsap.fromTo(
      portraitRef.current,
      { opacity: 0, scale: 0.8, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.2,
        delay: 0.5,
        ease: 'back.out',
      }
    )

    // Animate stats cards with stagger
    if (statsRef.current) {
      const statsCards = statsRef.current.querySelectorAll('.stat-card')
      gsap.fromTo(
        statsCards,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          delay: 1,
          ease: 'power2.out',
        }
      )
    }

    // Floating animation on portrait
    gsap.to(portraitRef.current, {
      y: -10,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  }, [])

  const stats = [
    { number: 7000, label: 'Teams Challenged', icon: '🎯' },
    { number: 6, label: 'Top Rank Position', icon: '🏆' },
    { number: 600, label: 'Global Participants', icon: '🌍' },
    { number: 100, label: '% Passion', icon: '⚡' },
  ]

  return (
    <section className="relative min-h-screen w-full bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900 overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating orbs */}
        <div className="absolute top-20 right-20 w-40 h-40 bg-gold-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 left-20 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center min-h-screen">
        {/* Left: Portrait */}
        <div className="flex justify-center items-center">
          <div
            ref={portraitRef}
            className="relative w-80 h-96 rounded-2xl overflow-hidden border-4 border-gold-400/50 shadow-2xl group"
            style={{ perspective: '1000px' }}
          >
            {/* Portrait image */}
            <img
              src="/images/portrait.jpg"
              alt="Portrait of Ganesh Gupta"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gold-400/0 to-gold-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Border glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-gold-400 to-emerald-400 rounded-2xl opacity-30 group-hover:opacity-60 transition-opacity duration-300 -z-10 blur" />
          </div>
        </div>

        {/* Right: Content */}
        <div className="space-y-8">
          {/* Main text */}
          <div>
            <h1 className="text-7xl md:text-8xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-parchment-100 via-gold-400 to-parchment-100 mb-4 drop-shadow-lg">
              GANESH GUPTA
            </h1>
            <p className="text-2xl md:text-3xl font-serif text-gold-300 mb-2">
              The Arcane Developer
            </p>
            <p className="text-lg md:text-xl font-serif text-parchment-200">
              B.Tech CSE (AI) | AWS Certified | Machine Learning Wizard
            </p>
          </div>

          {/* Description */}
          <p className="text-parchment-200/80 text-lg leading-relaxed max-w-xl font-serif">
            Crafting spells in code. Building intelligent systems with Machine Learning & Cloud Architecture. 
            A wanderer through AI, IoT, and Cybersecurity realms. Ready to turn your vision into magical reality.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 pt-6">
            <div className="bg-gold-500/10 border border-gold-400/30 rounded-lg p-4 hover:bg-gold-500/20 transition-all">
              <div className="text-3xl font-bold text-gold-400">5+</div>
              <p className="text-sm text-parchment-200/70">Projects Deployed</p>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-400/30 rounded-lg p-4 hover:bg-emerald-500/20 transition-all">
              <div className="text-3xl font-bold text-emerald-400">4</div>
              <p className="text-sm text-parchment-200/70">Certifications</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-midnight-900 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-glow button-magical"
            >
              ✨ Explore Magic
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border-2 border-emerald-400 text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-all duration-300 font-bold button-magical"
            >
              📨 Send Raven
            </a>
          </div>
        </div>
      </div>

      {/* Stats Section Below */}
      <div ref={statsRef} className="relative z-10 max-w-6xl mx-auto px-4 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <StatCounter
                number={stat.number}
                label={stat.label}
                icon={stat.icon}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

export default EnhancedHeroSection
