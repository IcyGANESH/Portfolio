import { useState, useEffect } from 'react'
import { useThemeStore } from '../hooks/useThemeStore'

/**
 * Navbar component - Navigation with theme toggle
 */
export const Navbar = () => {
  const { isLumosActive, toggleLumos } = useThemeStore()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Hero', href: '#hero' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-midnight-900/95 backdrop-blur-sm border-b border-gold-400/20 shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 font-display text-2xl font-bold text-gold-400 hover:text-gold-300 transition-colors">
          <span className="text-3xl">✨</span>
          <span>GG</span>
        </a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-parchment-200 hover:text-gold-300 font-serif transition-colors duration-300 relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleLumos}
          className={`px-4 py-2 rounded-lg font-bold font-display text-sm transition-all duration-300 border-2 ${
            isLumosActive
              ? 'border-emerald-400 text-emerald-400 bg-emerald-400/10 hover:bg-emerald-400/20'
              : 'border-gold-400 text-gold-400 bg-gold-400/10 hover:bg-gold-400/20'
          }`}
        >
          {isLumosActive ? '✨ Nox' : '🕯️ Lumos'}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
