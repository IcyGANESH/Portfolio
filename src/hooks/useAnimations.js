import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Hook for ink reveal animations on scroll
 * Usage: const ref = useInkReveal(); <div ref={ref}>Content</div>
 */
export const useInkReveal = (options = {}) => {
  const ref = useRef(null)
  const {
    delay = 0,
    duration = 1.5,
    stagger = 0.2,
    ...triggerOptions
  } = options

  useEffect(() => {
    if (!ref.current) return

    const elements = ref.current.querySelectorAll('[data-ink-reveal]')
    
    if (elements.length === 0) {
      // Animate the ref itself if no children have the attribute
      gsap.fromTo(
        ref.current,
        { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
        {
          opacity: 1,
          clipPath: 'inset(0 0 0 0)',
          duration,
          delay,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
            ...triggerOptions,
          },
        }
      )
    } else {
      gsap.fromTo(
        elements,
        { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
        {
          opacity: 1,
          clipPath: 'inset(0 0 0 0)',
          duration,
          stagger,
          delay,
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
            ...triggerOptions,
          },
        }
      )
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === ref.current) {
          trigger.kill()
        }
      })
    }
  }, [delay, duration, stagger, triggerOptions])

  return ref
}

/**
 * Hook for parallax effect
 * Usage: const ref = useParallax(0.5); <div ref={ref}>Content</div>
 */
export const useParallax = (speed = 0.5) => {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    gsap.to(ref.current, {
      scrollTrigger: {
        trigger: ref.current,
        scrub: true,
      },
      y: window.innerHeight * speed,
      ease: 'none',
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === ref.current) {
          trigger.kill()
        }
      })
    }
  }, [speed])

  return ref
}

/**
 * Hook for levitation hover effect (Wingardium Leviosa)
 */
export const useLevitation = () => {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    ref.current.addEventListener('mouseenter', () => {
      gsap.to(ref.current, {
        y: -10,
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3), 0 0 20px rgba(244, 163, 57, 0.3)',
        duration: 0.3,
        ease: 'power2.out',
      })
    })

    ref.current.addEventListener('mouseleave', () => {
      gsap.to(ref.current, {
        y: 0,
        boxShadow: '0 0 0px rgba(244, 163, 57, 0)',
        duration: 0.3,
        ease: 'power2.out',
      })
    })
  }, [])

  return ref
}

/**
 * Hook for scroll-triggered text animations
 */
export const useScrollText = (options = {}) => {
  const ref = useRef(null)
  const {
    delay = 0,
    duration = 1,
    fromOpacity = 0,
    fromY = 50,
    ...triggerOptions
  } = options

  useEffect(() => {
    if (!ref.current) return

    gsap.fromTo(
      ref.current,
      { opacity: fromOpacity, y: fromY },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
          ...triggerOptions,
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === ref.current) {
          trigger.kill()
        }
      })
    }
  }, [delay, duration, fromOpacity, fromY, triggerOptions])

  return ref
}

/**
 * Hook to animate elements along scroll timeline
 */
export const useScrollTimeline = (options = {}) => {
  const ref = useRef(null)
  const { ...triggerOptions } = options

  useEffect(() => {
    if (!ref.current) return

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ref.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
        ...triggerOptions,
      },
    })

    return () => {
      timeline.kill()
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === ref.current) {
          trigger.kill()
        }
      })
    }
  }, [triggerOptions])

  return ref
}

/**
 * Hook for number counter animation
 */
export const useCounterAnimation = (targetValue = 0, duration = 2) => {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    gsap.fromTo(
      { value: 0 },
      { value: targetValue, duration, ease: 'power2.out' },
      {
        onUpdate: function() {
          if (ref.current) {
            ref.current.textContent = Math.round(this.targets()[0].value)
          }
        },
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === ref.current) {
          trigger.kill()
        }
      })
    }
  }, [targetValue, duration])

  return ref
}
