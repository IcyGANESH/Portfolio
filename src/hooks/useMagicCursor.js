import { useEffect, useRef } from 'react'

/**
 * Custom hook for magic wand cursor with particle trail
 * Creates a glowing wand cursor that leaves pixie dust particles
 */
export const useMagicCursor = (enabled = true) => {
  const mouseX = useRef(0)
  const mouseY = useRef(0)
  const cursorX = useRef(0)
  const cursorY = useRef(0)
  const cursorElement = useRef(null)
  const particlesRef = useRef([])
  const animationId = useRef(null)

  useEffect(() => {
    if (!enabled) return

    // Create cursor element
    if (!cursorElement.current) {
      cursorElement.current = document.createElement('div')
      cursorElement.current.className = 'magic-cursor'
      cursorElement.current.innerHTML = `
        <svg viewBox="0 0 30 30" width="30" height="30" style="position: absolute; top: 0; left: 0;">
          <!-- Wand stick -->
          <line x1="2" y1="28" x2="18" y2="4" stroke="#f4a339" stroke-width="2" />
          <!-- Wand tip star -->
          <circle cx="18" cy="4" r="3" fill="#f4a339" opacity="0.8" />
          <circle cx="18" cy="4" r="5" fill="none" stroke="#f4a339" stroke-width="1" opacity="0.4" />
          <!-- Glow aura -->
          <circle cx="15" cy="15" r="12" fill="none" stroke="#f4a339" stroke-width="0.5" opacity="0.3" />
        </svg>
      `
      document.body.appendChild(cursorElement.current)
    }

    const handleMouseMove = (e) => {
      mouseX.current = e.clientX
      mouseY.current = e.clientY

      // Hide default cursor
      document.body.style.cursor = 'none'

      // Create particle effect
      createParticle(e.clientX, e.clientY)
    }

    const createParticle = (x, y) => {
      const particle = document.createElement('div')
      particle.className = 'particle'
      particle.style.left = x + 'px'
      particle.style.top = y + 'px'
      particle.style.width = '4px'
      particle.style.height = '4px'
      particle.style.borderRadius = '50%'
      particle.style.background = `hsl(${Math.random() * 60 + 40}, 100%, 60%)`
      particle.style.opacity = '0.6'
      particle.style.boxShadow = `0 0 10px ${particle.style.background}`

      document.body.appendChild(particle)
      particlesRef.current.push({
        element: particle,
        x,
        y,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4 - 2,
        life: 1,
      })
    }

    const animateCursor = () => {
      // Smooth cursor following
      cursorX.current += (mouseX.current - cursorX.current) * 0.3
      cursorY.current += (mouseY.current - cursorY.current) * 0.3

      if (cursorElement.current) {
        cursorElement.current.style.left = cursorX.current - 15 + 'px'
        cursorElement.current.style.top = cursorY.current - 15 + 'px'
      }

      // Animate particles
      particlesRef.current = particlesRef.current.filter((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vy += 0.2 // gravity
        particle.life -= 0.02

        particle.element.style.left = particle.x + 'px'
        particle.element.style.top = particle.y + 'px'
        particle.element.style.opacity = particle.life.toString()

        if (particle.life <= 0) {
          particle.element.remove()
          return false
        }
        return true
      })

      animationId.current = requestAnimationFrame(animateCursor)
    }

    window.addEventListener('mousemove', handleMouseMove)
    animationId.current = requestAnimationFrame(animateCursor)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (animationId.current) {
        cancelAnimationFrame(animationId.current)
      }
      if (cursorElement.current && cursorElement.current.parentNode) {
        cursorElement.current.parentNode.removeChild(cursorElement.current)
      }
      particlesRef.current.forEach((p) => {
        if (p.element.parentNode) {
          p.element.parentNode.removeChild(p.element)
        }
      })
      document.body.style.cursor = 'auto'
    }
  }, [enabled])
}

/**
 * Hook for wand light effect (Lumos charm)
 * Creates a light source that emanates from cursor
 */
export const useWandLight = (enabled = false) => {
  const lightRef = useRef(null)
  const mouseX = useRef(0)
  const mouseY = useRef(0)

  useEffect(() => {
    if (!lightRef.current) {
      lightRef.current = document.createElement('div')
      lightRef.current.className = 'wand-light'
      lightRef.current.style.width = '200px'
      lightRef.current.style.height = '200px'
      lightRef.current.style.background = 'radial-gradient(circle, rgba(244, 163, 57, 0.3) 0%, transparent 70%)'
      lightRef.current.style.filter = 'blur(40px)'
      lightRef.current.style.opacity = enabled ? '1' : '0'
      document.body.appendChild(lightRef.current)
    }

    const handleMouseMove = (e) => {
      mouseX.current = e.clientX
      mouseY.current = e.clientY

      if (lightRef.current) {
        lightRef.current.style.left = e.clientX - 100 + 'px'
        lightRef.current.style.top = e.clientY - 100 + 'px'
      }
    }

    if (enabled) {
      window.addEventListener('mousemove', handleMouseMove)
      lightRef.current.style.opacity = '1'
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (!enabled && lightRef.current) {
        lightRef.current.style.opacity = '0'
      }
    }
  }, [enabled])

  return lightRef
}
