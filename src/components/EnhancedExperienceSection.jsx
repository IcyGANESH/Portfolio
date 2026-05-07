import { useRef, useState } from 'react'
import { useInkReveal, useScrollText } from '../hooks/useAnimations'
import gsap from 'gsap'

/**
 * Interactive Timeline Item with expanded details
 */
const InteractiveTimelineItem = ({ year, title, subtitle, description, icon, color, side = 'left', details }) => {
  const itemRef = useRef(null)
  const [isExpanded, setIsExpanded] = useState(false)
  const contentRef = useRef(null)

  const toggleExpand = () => {
    if (!isExpanded) {
      gsap.to(contentRef.current, {
        height: 'auto',
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out',
      })
    } else {
      gsap.to(contentRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
      })
    }
    setIsExpanded(!isExpanded)
  }

  return (
    <div ref={itemRef} data-ink-reveal className={`flex gap-8 ${side === 'right' ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Timeline dot and line */}
      <div className="flex flex-col items-center">
        <button
          onClick={toggleExpand}
          className={`w-14 h-14 rounded-full border-4 border-${color}-400 bg-midnight-800 flex items-center justify-center text-2xl hover:scale-125 hover:shadow-glow transition-all duration-300 group cursor-pointer`}
        >
          {icon}
          <div className={`absolute w-20 h-20 rounded-full border-2 border-${color}-400/30 group-hover:border-${color}-400/60 transition-all`} />
        </button>
        <div className={`w-1 h-40 bg-gradient-to-b from-${color}-400/60 to-${color}-400/20`} />
      </div>

      {/* Content */}
      <div className="pb-20 flex-1">
        <div
          onClick={toggleExpand}
          className={`glass-effect p-6 rounded-lg border-l-4 border-${color}-400/60 hover:border-${color}-400 transition-all duration-300 hover:shadow-glow group cursor-pointer hover:bg-midnight-700/50`}
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="text-sm font-bold text-gold-400 font-serif mb-1">
                {year}
              </div>
              <h3 className={`text-2xl font-bold font-display text-${color}-300 mb-1 group-hover:text-${color}-200 transition-colors`}>
                {title}
              </h3>
              <p className="text-sm font-serif text-parchment-200/70">
                {subtitle}
              </p>
            </div>
            <svg
              className={`w-6 h-6 text-gold-400 transition-transform duration-300 flex-shrink-0 ml-2 ${isExpanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>

          {/* Main description */}
          <p className="text-sm text-parchment-200 leading-relaxed mb-4">
            {description}
          </p>

          {/* Expandable details */}
          <div ref={contentRef} className="overflow-hidden" style={{ height: 0, opacity: 0 }}>
            {details && (
              <div className="pt-4 border-t border-gold-400/20 space-y-3">
                {details.highlights && (
                  <div>
                    <p className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-2">
                      Highlights
                    </p>
                    <ul className="space-y-1">
                      {details.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-parchment-200/80 flex items-start gap-2"
                        >
                          <span className="text-emerald-400 mt-0.5">→</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {details.impact && (
                  <div>
                    <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
                      Impact
                    </p>
                    <p className="text-xs text-parchment-200/70">
                      {details.impact}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Expand indicator */}
          {details && (
            <div className="pt-2 text-xs text-gold-400/60 text-center group-hover:text-gold-400 transition-colors">
              {isExpanded ? 'Click to collapse' : 'Click to expand details'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * Enhanced Experience Section with Interactive Timeline
 */
export const EnhancedExperienceSection = () => {
  const sectionRef = useInkReveal({ delay: 0, duration: 1.2 })
  const titleRef = useScrollText({ duration: 1, fromY: 50 })

  const experiences = [
    {
      year: 'Feb - Apr 2026',
      title: 'MythX Co-Founder & Lead Organizer',
      subtitle: 'KIET Group of Institutions',
      description: 'Co-founded MythX and spearheaded "An Endgame Protocol," a premier Cybersecurity Summit & Innovation Challenge. Successfully scaled the event globally, attracting 600+ registered teams.',
      icon: '🛡️',
      color: 'red',
      details: {
        highlights: [
          'Scaled event to 600+ international teams across 4+ countries',
          'Managed sponsorship outreach and partnership coordination',
          'Executed both online and offline CTF competitions',
          'Established global cybersecurity community network'
        ],
        impact: 'Created one of the largest cybersecurity events in India with global participation.'
      }
    },
    {
      year: '2026',
      title: 'India Innovates 2026 Finalist',
      subtitle: 'Where Code Meets Constitution',
      description: 'Result of India Innovates 2026: India\'s national civic tech hackathon building for Viksit Bharat 2047. Delivered a civic-first solution aligned to Constitution-driven governance and citizen empowerment.',
      icon: '🧑‍⚖️',
      color: 'gold',
      details: {
        highlights: [
          'National civic tech hackathon focused on Constitution and public good',
          'Built for Viksit Bharat 2047 with civic empowerment goals',
          'Presented a solution under the theme “Where Code Meets Constitution”',
          'Finalist among top civic-tech teams nationwide'
        ],
        impact: 'Recognized for creating technology that advances civic engagement and constitutional awareness.'
      }
    },
    {
      year: 'Feb - Apr 2026',
      title: 'Byte Busters Hackathon Victory',
      subtitle: 'AI & ML Innovation Championship',
      description: 'Led the Byte Busters team to victory in a prestigious hackathon competition. Developed innovative AI/ML solutions under tight time constraints.',
      icon: '🏆',
      color: 'gold',
      details: {
        highlights: [
          'Won hackathon against 50+ competing teams',
          'Developed AI/ML solution in 24-hour sprint',
          'Led team coordination and problem-solving',
          'Demonstrated exceptional technical and leadership skills'
        ],
        impact: 'Showcased ability to deliver high-quality solutions under pressure.'
      }
    },
    {
      year: 'Ongoing',
      title: 'NSS Volunteer - Project SMILE',
      subtitle: 'Community Service & Education',
      description: 'Co-led the Unnati Team, organized Secret Santa Week, and hosted digital literacy study jams for grades 6-8. Conducted interactive AI workshops for high school students.',
      icon: '💡',
      color: 'emerald',
      details: {
        highlights: [
          'Organized digital literacy programs for 100+ students',
          'Conducted interactive AI workshops at multiple schools',
          'Created Secret Santa Week initiative for campus community',
          'Mentored younger students in technology and personal development'
        ],
        impact: 'Impacted education and community development in underserved areas.'
      }
    },
    {
      year: 'Apr 2025',
      title: 'IIT Jodhpur Ignus 2025',
      subtitle: 'Cultural Excellence Achievement',
      description: 'Secured 1st Position in Street Play at IIT Jodhpur\'s "Ignus 2025" festival. Demonstrated creative excellence and performance skills on a national collegiate stage.',
      icon: '🎭',
      color: 'purple',
      details: {
        highlights: [
          'Won 1st Position among 50+ college performances',
          'Showcased creativity and dramatic excellence',
          'Performed on prestigious IIT stage',
          'Demonstrated versatility beyond technical domains'
        ],
        impact: 'Achieved national recognition in cultural activities.'
      }
    },
    {
      year: '2025',
      title: 'Campus Event Organizer',
      subtitle: 'Innotech 2025 & Frescos 2k25',
      description: 'Core Organizer for college fests "Innotech 2025" & "Frescos 2k25". Creative Team volunteer for SIH 2024. Contributing to vibrant campus culture.',
      icon: '🎪',
      color: 'cyan',
      details: {
        highlights: [
          'Organized fests attracting 1000+ participants',
          'Coordinated event logistics and volunteer teams',
          'Volunteered for Smart India Hackathon 2024',
          'Created memorable campus experiences'
        ],
        impact: 'Built strong campus community and organizational experience.'
      }
    },
  ]

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900 py-24 px-4">
      {/* Magical tapestry effect */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="tapestry" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M0,0 Q5,5 10,0 T20,0" stroke="currentColor" fill="none" />
              <path d="M0,10 Q5,15 10,10 T20,10" stroke="currentColor" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tapestry)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Title */}
        <div ref={titleRef} className="mb-20 text-center">
          <h2 className="text-6xl md:text-7xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-parchment-100 to-blue-300 mb-4">
            The Houses & Dumbledore's Army
          </h2>
          <p className="text-parchment-200/70 font-serif text-lg">
            Leadership, community, and impact woven into my journey. Click items to reveal more details.
          </p>
        </div>

        {/* Timeline */}
        <div data-ink-reveal className="space-y-2">
          {experiences.map((exp, index) => (
            <div key={index} data-ink-reveal>
              <InteractiveTimelineItem
                year={exp.year}
                title={exp.title}
                subtitle={exp.subtitle}
                description={exp.description}
                icon={exp.icon}
                color={exp.color}
                side={index % 2 === 0 ? 'left' : 'right'}
                details={exp.details}
              />
            </div>
          ))}
        </div>

        {/* Timeline end marker */}
        <div className="flex justify-center pt-12">
          <div className="w-14 h-14 rounded-full border-4 border-gold-400 bg-midnight-800 flex items-center justify-center text-2xl hover:scale-125 hover:shadow-glow transition-all cursor-pointer">
            ⭐
          </div>
        </div>

        {/* Future vision */}
        <div data-ink-reveal className="mt-20 text-center">
          <p className="text-parchment-200/70 font-serif text-lg">
            This is just the beginning of my magical journey...
          </p>
        </div>
      </div>
    </section>
  )
}

export default EnhancedExperienceSection
