import { useRef } from 'react'
import { useInkReveal, useScrollText, useLevitation } from '../hooks/useAnimations'
import gsap from 'gsap'

/**
 * ProjectCard component - Individual magical artifact/spellbook
 */
const ProjectCard = ({ title, subtitle, description, status, color, children }) => {
  const ref = useLevitation()
  const overlayRef = useRef(null)

  const handleCardClick = () => {
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.3,
      })
    }
  }

  const handleClose = () => {
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.3,
      })
    }
  }

  return (
    <>
      {/* Card */}
      <div 
        ref={ref}
        onClick={handleCardClick}
        className="glass-effect p-8 rounded-xl cursor-pointer group border border-gold-400/30 hover:border-gold-400/60 transition-all duration-300"
      >
        {/* Glow accent */}
        <div className={`absolute -top-1 -right-1 w-20 h-20 bg-gradient-to-br from-${color}-400 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-300`} />
        
        <div className="relative z-10">
          {/* Status Badge */}
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 bg-${color}-500/20 text-${color}-300 border border-${color}-400/50`}>
            {status}
          </span>

          {/* Title */}
          <h3 className="text-2xl font-bold font-display text-gold-300 mb-2 group-hover:text-gold-200 transition-colors">
            {title}
          </h3>

          {/* Subtitle */}
          <p className="text-sm font-serif text-emerald-400 mb-4">
            {subtitle}
          </p>

          {/* Description */}
          <p className="text-parchment-200 text-sm leading-relaxed mb-6 line-clamp-3">
            {description}
          </p>

          {/* Magic Icon */}
          <div className="flex items-center gap-2 text-gold-400 group-hover:gap-3 transition-all">
            <span className="text-xl">{children}</span>
            <span className="text-sm font-serif">Click to reveal</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Modal Overlay */}
      <div 
        ref={overlayRef}
        onClick={handleClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm opacity-0 pointer-events-none z-50 flex items-center justify-center transition-opacity duration-300"
      >
        <div 
          onClick={(e) => e.stopPropagation()}
          className="bg-gradient-to-br from-midnight-800 to-midnight-900 border-2 border-gold-400/50 rounded-2xl p-12 max-w-2xl max-h-80 overflow-y-auto glass-effect shadow-2xl"
        >
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-4xl font-bold font-display text-gold-300 mb-2">{title}</h2>
              <p className="text-emerald-400 font-serif">{subtitle}</p>
            </div>
            <button 
              onClick={handleClose}
              className="text-gold-400 hover:text-gold-300 text-2xl font-bold transition-colors"
            >
              ✕
            </button>
          </div>
          <p className="text-parchment-200 leading-relaxed font-serif mb-6 text-sm md:text-base">
            {description}
          </p>
          <div className="flex gap-3">
            <div className={`px-4 py-2 rounded-lg bg-${color}-500/20 text-${color}-300 text-sm font-bold border border-${color}-400/50`}>
              {status}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/**
 * ProjectsSection component - "The Room of Requirement"
 * Showcase projects as magical artifacts
 */
export const ProjectsSection = () => {
  const sectionRef = useInkReveal({
    delay: 0,
    duration: 1.2,
    stagger: 0.15,
  })

  const titleRef = useScrollText({
    duration: 1,
    fromY: 50,
  })

  const projectsData = [
    {
      title: 'MythX Cybersecurity Summit',
      subtitle: 'The Endgame Protocol',
      description: 'Co-founded and orchestrated a premier 45-hour Cybersecurity Summit & Innovation Challenge attracting 600+ registered teams globally from India, China, Singapore, and the Philippines. Managed end-to-end logistics, sponsorship outreach, and execution of both online and offline Capture The Flag (CTF) competitions. A beacon of cybersecurity excellence in the wizarding world of tech.',
      status: 'Completed',
      color: 'red',
      icon: '🛡️',
    },
    {
      title: 'Aquacare',
      subtitle: 'Autonomous Water-Cleaning Robot',
      description: 'Engineered an autonomous robotic system utilizing TensorFlow and OpenCV for real-time garbage detection and automated floating waste collection. Deployed an optimized classification model onto an ESP32 edge device. Achieved Top 6 rank out of 7,000+ teams and advanced to Ministry Round. Co-authored a published patent for this enchanted amphibious artifact.',
      status: 'Published Patent',
      color: 'emerald',
      icon: '🤖',
    },
    {
      title: 'DD Robocon 2026 AI Engine',
      subtitle: 'YOLOv8 Autonomous Robotics',
      description: 'Led the AI domain training, developing and optimizing YOLOv8 models for autonomous robotics competition. Created a self-moving sentinel system with real-time object detection and autonomous navigation. Enhanced the robotic team\'s capabilities through cutting-edge computer vision and ML integration.',
      status: 'In Progress',
      color: 'blue',
      icon: '⚙️',
    },
    {
      title: 'AWS Cloud Native Architecture',
      subtitle: 'Serverless Microservices',
      description: 'Designed a scalable cloud-native architecture on AWS leveraging EC2, S3, and Lambda. Implemented serverless solutions and managed containerized microservices via Docker. Established CI/CD pipelines to automate deployment and reduce release time. A masterclass in modern cloud wizardry.',
      status: 'Deployed',
      color: 'amber',
      icon: '☁️',
    },
    {
      title: 'PARK EYE',
      subtitle: 'Smart Parking Vision System',
      description: 'Developed a real-time smart parking system using Computer Vision to monitor space availability. Implemented YOLO object detection for accurate spot classification. Optimized video pipelines for efficient live feed processing, reducing user search time significantly.',
      status: 'Production',
      color: 'cyan',
      icon: '🅿️',
    },
  ]

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900 py-24 px-4">
      {/* Decorative background elements */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="text-6xl md:text-7xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-parchment-100 to-emerald-400 mb-4">
            The Room of Requirement
          </h2>
          <p className="text-parchment-200/70 font-serif text-lg">
            Magical artifacts and spellbooks crafted through innovation
          </p>
        </div>

        {/* Projects Grid */}
        <div data-ink-reveal className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projectsData.map((project, index) => (
            <div key={index} data-ink-reveal>
              <ProjectCard
                title={project.title}
                subtitle={project.subtitle}
                description={project.description}
                status={project.status}
                color={project.color}
              >
                {project.icon}
              </ProjectCard>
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
            Contact the Archivist
          </a>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
