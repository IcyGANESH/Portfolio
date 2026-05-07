import { useRef } from 'react'
import { useInkReveal, useScrollText } from '../hooks/useAnimations'

/**
 * ContactSection component - Call to action and contact information
 */
export const ContactSection = () => {
  const sectionRef = useInkReveal({
    delay: 0,
    duration: 1.2,
  })

  const titleRef = useScrollText({
    duration: 1,
    fromY: 50,
  })

  const contactInfo = [
    {
      icon: '📞',
      label: 'Phone',
      value: '+91 9044417261',
      href: 'tel:+919044417261',
    },
    {
      icon: '📧',
      label: 'Email',
      value: 'ganeshg17m@gmail.com',
      href: 'mailto:ganeshg17m@gmail.com',
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: 'linkedin.com/in/ganesh-gupta',
      href: 'https://linkedin.com',
    },
    {
      icon: '🐙',
      label: 'GitHub',
      value: 'github.com/ganesh-gupta',
      href: 'https://github.com',
    },
  ]

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900 py-24 px-4 flex items-center justify-center">
      {/* Magical background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Section Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="text-6xl md:text-7xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-parchment-100 to-emerald-300 mb-4">
            Send a Raven
          </h2>
          <p className="text-parchment-200/70 font-serif text-lg">
            Let's create magic together. Reach out through any of these channels.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div data-ink-reveal className="grid md:grid-cols-2 gap-8 mb-16">
          {contactInfo.map((item, index) => (
            <a
              key={index}
              data-ink-reveal
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group glass-effect p-8 rounded-xl border border-gold-400/30 hover:border-gold-400/60 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-levitate"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold font-display text-gold-300 mb-2 group-hover:text-gold-200 transition-colors">
                {item.label}
              </h3>
              <p className="text-parchment-200 font-serif text-sm break-all">
                {item.value}
              </p>
            </a>
          ))}
        </div>

        {/* Main CTA */}
        <div data-ink-reveal className="text-center">
          <div className="glass-effect p-12 rounded-2xl border-2 border-gold-400/50 mb-8">
            <h3 className="text-3xl font-bold font-display text-parchment-100 mb-4">
              Ready to discuss your next magical project?
            </h3>
            <p className="text-parchment-200/80 font-serif text-lg mb-8 max-w-2xl mx-auto">
              Whether you need an arcane architecture review, cutting-edge ML solutions, or innovative cloud implementations, I'm ready to contribute my expertise to your endeavor.
            </p>
            <a
              href="mailto:ganeshg17m@gmail.com"
              className="inline-block px-10 py-4 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-midnight-900 font-bold font-display text-lg rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-glow-lg button-magical"
            >
              Initiate Contact Spell ✨
            </a>
          </div>
        </div>

        {/* Footer */}
        <div data-ink-reveal className="text-center pt-12 border-t border-gold-400/20">
          <p className="text-parchment-200/60 font-serif text-sm mb-4">
            Designed and crafted with magic by Ganesh Gupta
          </p>
          <p className="text-parchment-200/40 font-serif text-xs">
            © 2026 The Arcane Portfolio. All spells reserved.
          </p>
          <div className="flex justify-center gap-4 mt-6">
            {['LinkedIn', 'GitHub', 'Twitter'].map((social, index) => (
              <a
                key={index}
                href="#"
                className="text-gold-400 hover:text-gold-300 transition-colors font-serif text-sm"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
