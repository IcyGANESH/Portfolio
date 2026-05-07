import { useRef } from 'react'
import { useInkReveal, useScrollText } from '../hooks/useAnimations'

/**
 * TimelineItem component - Individual experience entry
 */
const TimelineItem = ({ year, title, subtitle, description, icon, color, side = 'left' }) => {
  const itemRef = useRef(null)

  return (
    <div ref={itemRef} data-ink-reveal className={`flex gap-8 ${side === 'right' ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Timeline dot and line */}
      <div className="flex flex-col items-center">
        <div className={`w-12 h-12 rounded-full border-4 border-${color}-400 bg-midnight-800 flex items-center justify-center text-xl hover:scale-125 transition-transform duration-300`}>
          {icon}
        </div>
        <div className={`w-1 h-32 bg-gradient-to-b from-${color}-400/60 to-${color}-400/20`} />
      </div>

      {/* Content */}
      <div className="pb-12 flex-1">
        <div className={`glass-effect p-6 rounded-lg border-l-4 border-${color}-400/60 hover:border-${color}-400 transition-all duration-300 hover:shadow-glow group`}>
          <div className="text-sm font-bold text-gold-400 font-serif mb-1">
            {year}
          </div>
          <h3 className={`text-xl font-bold font-display text-${color}-300 mb-1 group-hover:text-${color}-200 transition-colors`}>
            {title}
          </h3>
          <p className="text-sm font-serif text-parchment-200/70 mb-3">
            {subtitle}
          </p>
          <p className="text-sm text-parchment-200 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}

/**
 * ExperienceSection component - "The Houses / Dumbledore's Army"
 * Timeline of leadership roles and community impact
 */
export const ExperienceSection = () => {
  const sectionRef = useInkReveal({
    delay: 0,
    duration: 1.2,
  })

  const titleRef = useScrollText({
    duration: 1,
    fromY: 50,
  })

  const experiences = [
    {
      year: 'Feb - Apr 2026',
      title: 'MythX Co-Founder & Lead Organizer',
      subtitle: 'KIET Group of Institutions',
      description: 'Co-founded MythX and spearheaded "An Endgame Protocol," a premier Cybersecurity Summit & Innovation Challenge. Successfully scaled the event globally, attracting 600+ registered teams with international participation from India, China, Singapore, and the Philippines. Managed end-to-end event logistics, sponsorship outreach, and execution of both online and offline CTF competitions.',
      icon: '🛡️',
      color: 'red',
    },
    {
      year: 'Feb - Apr 2026',
      title: 'Byte Busters Hackathon Victory',
      subtitle: 'AI & ML Innovation',
      description: 'Led the Byte Busters team to victory in a prestigious hackathon competition. Developed innovative AI/ML solutions under tight time constraints, demonstrating exceptional problem-solving abilities and teamwork in a high-pressure environment.',
      icon: '🏆',
      color: 'gold',
    },
    {
      year: 'Ongoing',
      title: 'NSS Volunteer - Project SMILE',
      subtitle: 'Community Service & Education',
      description: 'Co-led the Unnati Team, organized Secret Santa Week, and hosted digital literacy study jams for grades 6-8. Conducted an interactive AI workshop for Class 11-12th students at Krishna Vidya Niketan School. Making a tangible impact through education and community development.',
      icon: '💡',
      color: 'emerald',
    },
    {
      year: 'Apr 2025',
      title: 'IIT Jodhpur Ignus 2025',
      subtitle: 'Cultural Excellence',
      description: 'Secured 1st Position in Street Play at IIT Jodhpur\'s "Ignus 2025" festival. Demonstrated creative excellence and performance skills on a national collegiate stage.',
      icon: '🎭',
      color: 'purple',
    },
    {
      year: '2025',
      title: 'Innotech 2025 & Frescos 2k25',
      subtitle: 'Core Organizer & Creative Lead',
      description: 'Core Organizer for college fests "Innotech 2025" & "Frescos 2k25". Creative Team volunteer for SIH 2024. Contributing to vibrant campus culture and student innovation initiatives.',
      icon: '🎪',
      color: 'cyan',
    },
  ]

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900 py-24 px-4">
      {/* Magical tapestry background effect */}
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

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Title */}
        <div ref={titleRef} className="mb-20 text-center">
          <h2 className="text-6xl md:text-7xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-parchment-100 to-blue-300 mb-4">
            The Houses & Dumbledore's Army
          </h2>
          <p className="text-parchment-200/70 font-serif text-lg">
            Leadership, community, and impact woven into the fabric of my journey
          </p>
        </div>

        {/* Timeline */}
        <div data-ink-reveal className="space-y-0">
          {experiences.map((exp, index) => (
            <div key={index} data-ink-reveal>
              <TimelineItem
                year={exp.year}
                title={exp.title}
                subtitle={exp.subtitle}
                description={exp.description}
                icon={exp.icon}
                color={exp.color}
                side={index % 2 === 0 ? 'left' : 'right'}
              />
            </div>
          ))}
        </div>

        {/* Timeline end marker */}
        <div className="flex justify-center pt-8">
          <div className="w-12 h-12 rounded-full border-4 border-gold-400 bg-midnight-800 flex items-center justify-center text-xl">
            ⭐
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
