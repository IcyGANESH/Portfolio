import { useRef } from 'react'
import { useInkReveal, useScrollText } from '../hooks/useAnimations'

/**
 * PotionBottle component - Individual skill potion
 */
const PotionBottle = ({ name, icon, color, delay = 0 }) => {
  const bottleRef = useRef(null)

  const handleHover = () => {
    if (bottleRef.current) {
      bottleRef.current.classList.add('animate-glow-pulse')
    }
  }

  const handleHoverEnd = () => {
    if (bottleRef.current) {
      bottleRef.current.classList.remove('animate-glow-pulse')
    }
  }

  return (
    <div 
      ref={bottleRef}
      className={`flex flex-col items-center gap-3 cursor-pointer transition-all duration-300 transform hover:scale-110`}
      onMouseEnter={handleHover}
      onMouseLeave={handleHoverEnd}
      style={{ animationDelay: `${delay}s` }}
    >
      {/* Bottle */}
      <div className={`w-20 h-28 rounded-b-2xl rounded-t-lg border-2 border-${color}-400/60 flex items-end justify-center overflow-hidden glass-effect relative group`}>
        {/* Potion liquid */}
        <div className={`w-full h-2/3 bg-gradient-to-t from-${color}-500/80 to-${color}-400/40 group-hover:h-full transition-all duration-500`} />
        
        {/* Sparkle effect */}
        <div className={`absolute top-2 right-2 w-2 h-2 bg-${color}-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse`} />
      </div>

      {/* Skill Name */}
      <p className={`text-sm font-bold font-display text-${color}-300 text-center whitespace-nowrap`}>
        {name}
      </p>

      {/* Icon/Emoji */}
      <div className="text-2xl">{icon}</div>

      {/* Hover text */}
      <div className={`absolute -top-12 left-1/2 transform -translate-x-1/2 bg-midnight-800 border border-${color}-400/50 rounded px-3 py-1 text-xs font-serif text-${color}-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none`}>
        Brewing mastery
      </div>
    </div>
  )
}

/**
 * SkillsSection component - "Potions & Charms"
 * Display skills as interactive potion bottles on a shelf
 */
export const SkillsSection = () => {
  const sectionRef = useInkReveal({
    delay: 0,
    duration: 1.2,
  })

  const titleRef = useScrollText({
    duration: 1,
    fromY: 50,
  })

  const skillsData = [
    // Machine Learning & AI
    { name: 'Machine Learning', icon: '🧠', color: 'emerald' },
    { name: 'TensorFlow', icon: '⚡', color: 'amber' },
    { name: 'OpenCV', icon: '👁️', color: 'blue' },
    { name: 'YOLOv8', icon: '🎯', color: 'red' },
    
    // Languages
    { name: 'Python', icon: '🐍', color: 'blue' },
    { name: 'Java', icon: '☕', color: 'amber' },
    { name: 'C++', icon: '⚙️', color: 'slate' },
    { name: 'Kotlin', icon: '📱', color: 'purple' },
    
    // Cloud & DevOps
    { name: 'AWS EC2/S3', icon: '☁️', color: 'gold' },
    { name: 'Lambda', icon: '⚡', color: 'amber' },
    { name: 'Docker', icon: '🐳', color: 'blue' },
    { name: 'CI/CD', icon: '🔄', color: 'emerald' },
    
    // Data & Tools
    { name: 'Pandas', icon: '🐼', color: 'emerald' },
    { name: 'NumPy', icon: '📊', color: 'red' },
    { name: 'Computer Vision', icon: '📷', color: 'cyan' },
    { name: 'Git/GitHub', icon: '🐙', color: 'slate' },
  ]

  const certifications = [
    { title: 'AWS Certified Cloud Practitioner', date: 'Dec 2025', color: 'gold' },
    { title: 'AWS Machine Learning Foundations', date: 'Dec 2025', color: 'emerald' },
    { title: 'Cybersecurity Analyst (Tata Forage)', date: 'Mar 2025', color: 'red' },
    { title: 'AI For Everyone (DeepLearning.AI)', date: 'Mar 2025', color: 'blue' },
  ]

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900 py-24 px-4">
      {/* Shelf decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <div className="absolute top-1/3 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Title */}
        <div ref={titleRef} className="mb-20 text-center">
          <h2 className="text-6xl md:text-7xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-parchment-100 to-gold-300 mb-4">
            Potions & Charms
          </h2>
          <p className="text-parchment-200/70 font-serif text-lg">
            Magical incantations and brewing ingredients mastered
          </p>
        </div>

        {/* Skills Grid - Potion Bottles on Shelf */}
        <div data-ink-reveal className="mb-24">
          <div className="flex gap-4 mb-8 items-center">
            <div className="flex-1 h-1 bg-gradient-to-r from-transparent to-gold-400/50" />
            <h3 className="font-display text-2xl text-gold-300 px-4">Technical Arsenal</h3>
            <div className="flex-1 h-1 bg-gradient-to-l from-transparent to-gold-400/50" />
          </div>

          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-8 py-16 px-4 bg-gradient-to-b from-midnight-700/40 to-transparent rounded-xl border border-gold-400/10">
            {skillsData.map((skill, index) => (
              <div key={index} data-ink-reveal>
                <PotionBottle
                  name={skill.name}
                  icon={skill.icon}
                  color={skill.color}
                  delay={index * 0.05}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <div data-ink-reveal>
          <div className="flex gap-4 mb-8 items-center">
            <div className="flex-1 h-1 bg-gradient-to-r from-transparent to-emerald-400/50" />
            <h3 className="font-display text-2xl text-emerald-300 px-4">Licenses & Certifications</h3>
            <div className="flex-1 h-1 bg-gradient-to-l from-transparent to-emerald-400/50" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} data-ink-reveal className={`glass-effect p-6 rounded-lg border-l-4 border-${cert.color}-400/60 hover:border-${cert.color}-400 transition-all duration-300 transform hover:translate-x-1 hover:shadow-glow`}>
                <div className="flex items-start gap-4">
                  <div className={`text-3xl flex-shrink-0`}>📜</div>
                  <div className="flex-1">
                    <h4 className={`font-bold font-display text-${cert.color}-300 mb-1`}>
                      {cert.title}
                    </h4>
                    <p className="text-parchment-200/60 text-sm font-serif">
                      {cert.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
