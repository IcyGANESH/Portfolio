import { useRef, useState } from 'react'
import { useInkReveal, useScrollText, useLevitation } from '../hooks/useAnimations'
import gsap from 'gsap'

/**
 * Interactive ProjectCard with enhanced features
 */
const InteractiveProjectCard = ({ title, subtitle, description, status, color, icon, details }) => {
  const ref = useLevitation()
  const [isExpanded, setIsExpanded] = useState(false)
  const modalRef = useRef(null)

  const handleExpand = () => {
    setIsExpanded(true)
    gsap.to(modalRef.current, {
      opacity: 1,
      pointerEvents: 'auto',
      duration: 0.3,
    })
  }

  const handleClose = () => {
    gsap.to(modalRef.current, {
      opacity: 0,
      pointerEvents: 'none',
      duration: 0.3,
      onComplete: () => setIsExpanded(false),
    })
  }

  const handleCardHover = (entering) => {
    if (entering) {
      gsap.to(ref.current, {
        boxShadow: `0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(244, 163, 57, 0.4)`,
        duration: 0.3,
      })
    }
  }

  return (
    <>
      <div
        ref={ref}
        onMouseEnter={() => handleCardHover(true)}
        onMouseLeave={() => handleCardHover(false)}
        onClick={handleExpand}
        className="glass-effect p-8 rounded-xl cursor-pointer group border border-gold-400/30 hover:border-gold-400/60 transition-all duration-300 h-full flex flex-col"
      >
        {/* Animated glow accent */}
        <div className={`absolute -top-1 -right-1 w-32 h-32 bg-gradient-to-br from-${color}-400 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-300`} />

        <div className="relative z-10 flex-1 flex flex-col">
          {/* Status badge with pulse */}
          <span className={`inline-block w-fit px-4 py-1.5 rounded-full text-xs font-bold mb-4 bg-${color}-500/20 text-${color}-300 border border-${color}-400/50 group-hover:bg-${color}-500/30 transition-all`}>
            {status}
          </span>

          {/* Icon and Title */}
          <div className="flex items-start gap-3 mb-3">
            <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{icon}</span>
            <h3 className="text-2xl font-bold font-display text-gold-300 group-hover:text-gold-200 transition-colors flex-1">
              {title}
            </h3>
          </div>

          {/* Subtitle */}
          <p className="text-sm font-serif text-emerald-400 mb-4 group-hover:text-emerald-300 transition-colors">
            {subtitle}
          </p>

          {/* Description */}
          <p className="text-parchment-200 text-sm leading-relaxed mb-6 flex-1 line-clamp-4 group-hover:line-clamp-none transition-all">
            {description}
          </p>

          {/* CTA */}
          <div className="flex items-center gap-2 text-gold-400 group-hover:gap-3 transition-all pt-4 border-t border-gold-400/20">
            <span className="text-sm font-serif">Explore Further</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Enhanced Modal */}
      <div
        ref={modalRef}
        onClick={handleClose}
        className="fixed inset-0 bg-black/90 backdrop-blur-md opacity-0 pointer-events-none z-50 flex items-center justify-center transition-opacity duration-300"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-gradient-to-br from-midnight-800 to-midnight-900 border-2 border-gold-400/50 rounded-2xl p-10 max-w-3xl w-11/12 max-h-[80vh] overflow-y-auto glass-effect shadow-2xl animate-in fade-in scale-95 duration-300"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-6xl">{icon}</span>
                <div>
                  <h2 className="text-4xl font-bold font-display text-gold-300 mb-1">{title}</h2>
                  <p className="text-emerald-400 font-serif">{subtitle}</p>
                </div>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="text-gold-400 hover:text-gold-300 text-3xl font-bold transition-colors hover:scale-110"
            >
              ✕
            </button>
          </div>

          <div className="space-y-6">
            {/* Main description */}
            <div>
              <h3 className="text-xl font-bold font-display text-gold-300 mb-3">Overview</h3>
              <p className="text-parchment-200 leading-relaxed font-serif">
                {description}
              </p>
            </div>

            {/* Detailed info */}
            {details && (
              <>
                <div>
                  <h3 className="text-xl font-bold font-display text-gold-300 mb-3">Key Achievements</h3>
                  <ul className="space-y-2">
                    {details.achievements?.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-parchment-200">
                        <span className="text-emerald-400 mt-1">✓</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold font-display text-gold-300 mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {details.technologies?.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gold-500/20 text-gold-300 rounded-full text-sm font-serif border border-gold-400/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Status badge */}
            <div className="flex items-center justify-between pt-4 border-t border-gold-400/20">
              <span className={`px-4 py-2 rounded-lg bg-${color}-500/20 text-${color}-300 text-sm font-bold border border-${color}-400/50`}>
                {status}
              </span>
              <button className="px-6 py-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-midnight-900 font-bold rounded-lg transition-all transform hover:scale-105">
                View More →
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/**
 * Enhanced ProjectsSection with filters and interactions
 */
export const EnhancedProjectsSection = () => {
  const [filter, setFilter] = useState('all')
  const sectionRef = useInkReveal({ delay: 0, duration: 1.2, stagger: 0.15 })
  const titleRef = useScrollText({ duration: 1, fromY: 50 })

  const projectsData = [
    {
      title: 'MythX Cybersecurity Summit',
      subtitle: 'The Endgame Protocol',
      description: 'Co-founded and orchestrated a premier 45-hour Cybersecurity Summit & Innovation Challenge attracting 600+ registered teams globally from India, China, Singapore, and the Philippines.',
      status: 'Completed',
      color: 'red',
      icon: '🛡️',
      category: 'leadership',
      details: {
        achievements: [
          'Managed 600+ international teams across 4+ countries',
          'Organized both online and offline CTF competitions',
          'Coordinated end-to-end event logistics and sponsorships',
          'Established global cybersecurity community network'
        ],
        technologies: ['Event Management', 'Cybersecurity', 'Team Leadership', 'CTF Competitions']
      }
    },
    {
      title: 'Aquacare',
      subtitle: 'Autonomous Water-Cleaning Robot',
      description: 'Engineered an autonomous robotic system utilizing TensorFlow and OpenCV for real-time garbage detection. Achieved Top 6 rank out of 7,000+ teams.',
      status: 'Published Patent',
      color: 'emerald',
      icon: '🤖',
      category: 'ml-robotics',
      details: {
        achievements: [
          'Top 6 rank among 7,000+ competing teams',
          'Advanced to Ministry Round',
          'Co-authored published patent',
          'Real-time garbage detection at scale'
        ],
        technologies: ['TensorFlow', 'OpenCV', 'Python', 'ESP32', 'IoT', 'Robotics']
      }
    },
    {
      title: 'DD Robocon 2026 AI Engine',
      subtitle: 'YOLOv8 Autonomous Robotics',
      description: 'Led AI domain training with YOLOv8 models for autonomous robotics. Created self-moving sentinel system with real-time object detection.',
      status: 'In Progress',
      color: 'blue',
      icon: '⚙️',
      category: 'ml-robotics',
      details: {
        achievements: [
          'Optimized YOLOv8 models for real-time detection',
          'Autonomous navigation system implementation',
          'Real-time object classification',
          'Robotics team performance enhancement'
        ],
        technologies: ['YOLOv8', 'Computer Vision', 'Python', 'Robotics', 'Real-time Processing']
      }
    },
    {
      title: 'AWS Cloud Native Architecture',
      subtitle: 'Serverless Microservices',
      description: 'Designed scalable cloud-native architecture on AWS leveraging EC2, S3, Lambda. Established CI/CD pipelines for automated deployment.',
      status: 'Deployed',
      color: 'amber',
      icon: '☁️',
      category: 'cloud',
      details: {
        achievements: [
          'Serverless architecture implementation',
          'Containerized microservices via Docker',
          'Automated CI/CD pipeline setup',
          'Reduced deployment time significantly'
        ],
        technologies: ['AWS', 'EC2', 'S3', 'Lambda', 'Docker', 'CI/CD']
      }
    },
    {
      title: 'PARK EYE',
      subtitle: 'Smart Parking Vision System',
      description: 'Developed real-time smart parking system using Computer Vision. Implemented YOLO for accurate spot classification and optimization.',
      status: 'Production',
      color: 'cyan',
      icon: '🅿️',
      category: 'ml-robotics',
      details: {
        achievements: [
          'Real-time parking space detection',
          'Accurate YOLO-based classification',
          'Optimized video pipeline processing',
          'Significant user search time reduction'
        ],
        technologies: ['YOLO', 'OpenCV', 'Python', 'Computer Vision', 'Real-time Processing']
      }
    },
  ]

  const categories = [
    { id: 'all', label: 'All Projects', icon: '✨' },
    { id: 'ml-robotics', label: 'ML & Robotics', icon: '🤖' },
    { id: 'cloud', label: 'Cloud Architecture', icon: '☁️' },
    { id: 'leadership', label: 'Leadership', icon: '👑' },
  ]

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === filter)

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900 py-24 px-4">
      {/* Decorative backgrounds */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="text-6xl md:text-7xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-parchment-100 to-emerald-400 mb-4">
            The Room of Requirement
          </h2>
          <p className="text-parchment-200/70 font-serif text-lg">
            Magical artifacts and spellbooks crafted through innovation
          </p>
        </div>

        {/* Category Filter */}
        <div data-ink-reveal className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-6 py-3 rounded-lg font-bold font-display transition-all duration-300 transform ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-midnight-900 scale-105 shadow-glow'
                  : 'border-2 border-gold-400/50 text-gold-400 hover:border-gold-400 hover:bg-gold-400/10 hover:scale-105'
              }`}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div data-ink-reveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div key={index} data-ink-reveal className="transform transition-all duration-300">
              <InteractiveProjectCard
                title={project.title}
                subtitle={project.subtitle}
                description={project.description}
                status={project.status}
                color={project.color}
                icon={project.icon}
                details={project.details}
              />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div data-ink-reveal className="text-center mt-20">
          <p className="text-parchment-200 font-serif text-lg mb-6">
            More artifacts are hidden within the restricted section...
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-midnight-900 font-bold font-display text-lg rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-levitate button-magical"
          >
            Collaborate with Me
          </a>
        </div>
      </div>
    </section>
  )
}

export default EnhancedProjectsSection
