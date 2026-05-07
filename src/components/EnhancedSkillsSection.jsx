import { useRef, useState, useEffect } from 'react'
import { useInkReveal, useScrollText } from '../hooks/useAnimations'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Animated Skill Bar with progress animation
 */
const AnimatedSkillBar = ({ name, level, icon, color }) => {
  const barRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(barRef.current, {
        width: `${level}%`,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [level])

  return (
    <div ref={containerRef} className="mb-8 hover:scale-105 transition-transform duration-300">
      <div className="flex items-center justify-between mb-2 gap-3">
        <div className="flex items-center gap-2 flex-1">
          <span className="text-2xl">{icon}</span>
          <span className="font-bold font-display text-gold-300">{name}</span>
        </div>
        <span className="text-sm font-bold text-gold-400">{level}%</span>
      </div>
      <div className="w-full h-3 bg-midnight-700 rounded-full overflow-hidden border border-gold-400/30">
        <div
          ref={barRef}
          className={`h-full rounded-full bg-gradient-to-r from-${color}-400 to-${color}-600 shadow-lg`}
          style={{ width: '0%' }}
        />
      </div>
    </div>
  )
}

/**
 * Skill Category Component
 */
const SkillCategory = ({ category, skills, color }) => {
  const [isExpanded, setIsExpanded] = useState(true)
  const contentRef = useRef(null)

  const toggleExpand = () => {
    gsap.to(contentRef.current, {
      height: isExpanded ? 0 : 'auto',
      opacity: isExpanded ? 0 : 1,
      duration: 0.4,
      ease: 'power2.inOut',
      onComplete: () => setIsExpanded(!isExpanded),
    })
  }

  return (
    <div className="mb-8 glass-effect p-6 rounded-xl border-l-4 border-gold-400/60 hover:border-gold-400 transition-all">
      <button
        onClick={toggleExpand}
        className="w-full flex items-center justify-between cursor-pointer group"
      >
        <h3 className={`text-xl font-bold font-display text-${color}-300 group-hover:text-${color}-200 transition-colors`}>
          {category}
        </h3>
        <svg
          className={`w-6 h-6 text-gold-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7-7m0 0L5 14m7-7v12" />
        </svg>
      </button>

      <div ref={contentRef} className="overflow-hidden" style={{ height: 'auto', opacity: 1 }}>
        <div className="pt-4 mt-4 border-t border-gold-400/20 space-y-4">
          {skills.map((skill, idx) => (
            <AnimatedSkillBar
              key={idx}
              name={skill.name}
              level={skill.level}
              icon={skill.icon}
              color={color}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * Enhanced Interactive Skills Section
 */
export const EnhancedSkillsSection = () => {
  const sectionRef = useInkReveal({ delay: 0, duration: 1.2 })
  const titleRef = useScrollText({ duration: 1, fromY: 50 })

  const skillCategories = [
    {
      category: 'Machine Learning & AI',
      color: 'emerald',
      skills: [
        { name: 'TensorFlow/PyTorch', level: 95, icon: '⚡' },
        { name: 'Computer Vision (OpenCV)', level: 90, icon: '👁️' },
        { name: 'YOLOv8 & Object Detection', level: 92, icon: '🎯' },
        { name: 'Deep Learning Models', level: 88, icon: '🧠' },
        { name: 'NLP & Text Processing', level: 80, icon: '📝' },
      ],
    },
    {
      category: 'Programming Languages',
      color: 'blue',
      skills: [
        { name: 'Python (Advanced)', level: 98, icon: '🐍' },
        { name: 'Java & OOP', level: 85, icon: '☕' },
        { name: 'C/C++', level: 80, icon: '⚙️' },
        { name: 'Kotlin & Android', level: 75, icon: '📱' },
        { name: 'HTML/CSS/JavaScript', level: 85, icon: '🌐' },
      ],
    },
    {
      category: 'Cloud & DevOps',
      color: 'amber',
      skills: [
        { name: 'AWS (EC2, S3, Lambda)', level: 88, icon: '☁️' },
        { name: 'Docker & Containerization', level: 85, icon: '🐳' },
        { name: 'CI/CD Pipelines', level: 82, icon: '🔄' },
        { name: 'Google Cloud Platform', level: 75, icon: '🌤️' },
        { name: 'Microservices Architecture', level: 80, icon: '🏗️' },
      ],
    },
    {
      category: 'Data & Tools',
      color: 'red',
      skills: [
        { name: 'Pandas & Data Analysis', level: 90, icon: '🐼' },
        { name: 'NumPy & Scientific Computing', level: 88, icon: '📊' },
        { name: 'Git & Version Control', level: 95, icon: '🐙' },
        { name: 'Jupyter & Interactive Tools', level: 92, icon: '📓' },
        { name: 'Database Design (SQL)', level: 85, icon: '🗄️' },
      ],
    },
  ]

  const certifications = [
    {
      title: 'AWS Certified Cloud Practitioner',
      date: 'Dec 2025',
      color: 'gold',
      icon: '☁️',
    },
    {
      title: 'AWS Machine Learning Foundations',
      date: 'Dec 2025',
      color: 'emerald',
      icon: '🤖',
    },
    {
      title: 'Cybersecurity Analyst (Tata Forage)',
      date: 'Mar 2025',
      color: 'red',
      icon: '🛡️',
    },
    {
      title: 'AI For Everyone (DeepLearning.AI)',
      date: 'Mar 2025',
      color: 'blue',
      icon: '🧠',
    },
  ]

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900 py-24 px-4">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Title */}
        <div ref={titleRef} className="mb-20 text-center">
          <h2 className="text-6xl md:text-7xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-parchment-100 to-gold-300 mb-4">
            Potions & Charms
          </h2>
          <p className="text-parchment-200/70 font-serif text-lg">
            Magical incantations and brewing ingredients mastered with precision
          </p>
        </div>

        {/* Skills Categories */}
        <div data-ink-reveal className="grid lg:grid-cols-2 gap-8 mb-20">
          {skillCategories.map((category, idx) => (
            <div key={idx} data-ink-reveal>
              <SkillCategory
                category={category.category}
                skills={category.skills}
                color={category.color}
              />
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div data-ink-reveal className="mt-24">
          <div className="flex gap-4 mb-8 items-center">
            <div className="flex-1 h-1 bg-gradient-to-r from-transparent to-emerald-400/50" />
            <h3 className="font-display text-2xl text-emerald-300 px-4">Licenses & Certifications</h3>
            <div className="flex-1 h-1 bg-gradient-to-l from-transparent to-emerald-400/50" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                data-ink-reveal
                className={`glass-effect p-6 rounded-lg border-l-4 border-${cert.color}-400/60 hover:border-${cert.color}-400 transition-all duration-300 transform hover:translate-x-2 hover:shadow-glow group cursor-pointer`}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {cert.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-bold font-display text-${cert.color}-300 mb-1 group-hover:text-${cert.color}-200 transition-colors`}>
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

        {/* Stats Summary */}
        <div data-ink-reveal className="mt-20 grid grid-cols-3 gap-4 bg-gradient-to-r from-gold-500/10 to-emerald-500/10 border border-gold-400/30 rounded-xl p-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-gold-400 mb-2">50+</div>
            <p className="text-parchment-200/70 font-serif">Skills Mastered</p>
          </div>
          <div className="text-center border-l border-r border-gold-400/20">
            <div className="text-4xl font-bold text-emerald-400 mb-2">4</div>
            <p className="text-parchment-200/70 font-serif">Certifications</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">100%</div>
            <p className="text-parchment-200/70 font-serif">Dedication</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default EnhancedSkillsSection
