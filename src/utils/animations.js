/**
 * Animation utilities and helper functions
 */

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Trigger an ink reveal animation on an element
 */
export const triggerInkReveal = (element, options = {}) => {
  const { duration = 1.5, delay = 0, ...triggerOptions } = options

  return gsap.fromTo(
    element,
    { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
    {
      opacity: 1,
      clipPath: 'inset(0 0 0 0)',
      duration,
      delay,
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
        ...triggerOptions,
      },
    }
  )
}

/**
 * Create a staggered text reveal effect
 */
export const staggerTextReveal = (container, options = {}) => {
  const { duration = 0.05, delay = 0, ...triggerOptions } = options
  const words = container.querySelectorAll('span')

  return gsap.fromTo(
    words,
    { opacity: 0, y: 10 },
    {
      opacity: 1,
      y: 0,
      stagger: duration,
      delay,
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
        ...triggerOptions,
      },
    }
  )
}

/**
 * Create a floating animation
 */
export const createFloatingAnimation = (element, options = {}) => {
  const { duration = 4, distance = 20, delay = 0 } = options

  return gsap.to(element, {
    y: -distance,
    duration: duration / 2,
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut',
    delay,
  })
}

/**
 * Create a glow pulse effect
 */
export const createGlowPulse = (element, options = {}) => {
  const { duration = 2, color = '#f4a339', intensity = 20 } = options

  return gsap.to(element, {
    boxShadow: [
      `0 0 ${intensity}px rgba(244, 163, 57, 0.5)`,
      `0 0 ${intensity * 2}px rgba(244, 163, 57, 0.8)`,
      `0 0 ${intensity}px rgba(244, 163, 57, 0.5)`,
    ],
    duration,
    repeat: -1,
    ease: 'sine.inOut',
  })
}

/**
 * Utility function to clean up all triggers
 */
export const killAllTriggers = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
}
