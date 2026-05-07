# Architectural Guide - The Arcane Portfolio

## 📐 System Architecture

This document provides a comprehensive overview of the portfolio's architecture, design patterns, and extensibility guidelines.

---

## 1. Core Architecture

```
┌─────────────────────────────────────────────────────┐
│                    App.jsx (Root)                   │
├─────────────────────────────────────────────────────┤
│  • GSAP ScrollTrigger initialization                │
│  • Theme provider setup                              │
│  • Section routing and layout                        │
└─────────────────────────────────────────────────────┘
           │                    │                    │
           ▼                    ▼                    ▼
    ┌─────────────┐    ┌─────────────┐    ┌──────────────┐
    │  Components │    │    Hooks    │    │   Utilities  │
    ├─────────────┤    ├─────────────┤    ├──────────────┤
    │ • Sections  │    │ • Animation │    │ • Animations │
    │ • Navbar    │    │ • Cursor    │    │ • Helpers    │
    │ • Cards     │    │ • Theme     │    │ • Config     │
    └─────────────┘    └─────────────┘    └──────────────┘
```

---

## 2. Component Hierarchy

### Page Structure
```
App
├── MagicCursor (Global Effect)
├── Navbar (Fixed Navigation)
├── HeroSection (The Great Hall)
│   ├── FloatingCandles (Three.js Scene)
│   └── Text Animations
├── ProjectsSection (Room of Requirement)
│   ├── ProjectCard (Reusable Component)
│   │   ├── Card Body
│   │   └── Modal Overlay
│   └── Grid Layout
├── SkillsSection (Potions & Charms)
│   ├── PotionBottle (Reusable Component)
│   ├── Certifications Grid
│   └── Skill Categories
├── ExperienceSection (Dumbledore's Army)
│   ├── TimelineItem (Reusable Component)
│   └── Timeline Layout
└── ContactSection (Send a Raven)
    ├── Contact Cards
    └── Call-to-Action
```

---

## 3. Animation Architecture

### Animation Pipeline
```
User Scroll
    │
    ▼
ScrollTrigger (GSAP)
    │
    ├─► useInkReveal()      → Clip-path animations
    ├─► useParallax()       → Background movement
    ├─► useScrollText()     → Text fade-in animations
    └─► useLevitation()     → Hover lift effects
    │
    ▼
DOM Update (GPU Accelerated)
```

### Key Animation Hooks

#### 1. **useInkReveal** - Scroll-Triggered Reveals
```javascript
// Usage
const ref = useInkReveal({ delay: 0.2, duration: 1.5 })
<div ref={ref} data-ink-reveal>Content</div>

// What it does
// - Clips content from bottom to top (like ink bleeding)
// - Triggered when element enters viewport
// - Fades in with staggered children
```

#### 2. **useParallax** - Parallax Scrolling
```javascript
// Usage
const ref = useParallax(0.5)
<div ref={ref}>Floating Candles</div>

// What it does
// - Moves element at different speed than scroll
// - Speed multiplier controls depth effect
// - Great for background elements
```

#### 3. **useLevitation** - Hover Effects
```javascript
// Usage
const ref = useLevitation()
<div ref={ref}>Project Card</div>

// What it does
// - Lifts element on mouse enter (Wingardium Leviosa)
// - Adds glow shadow effect
// - Smooth easing for magical feel
```

#### 4. **useScrollText** - Text Animations
```javascript
// Usage
const ref = useScrollText({ fromY: 50, fromOpacity: 0 })
<h1 ref={ref}>Title</h1>

// What it does
// - Fades in and moves up from below
// - Triggered on scroll into view
// - Highly customizable timing
```

---

## 4. State Management

### Zustand Store (useThemeStore)
```javascript
// State structure
{
  isDarkMode: boolean,      // Not actively used, can extend
  isLumosActive: boolean,   // Lumos/Nox toggle state
}

// Functions
toggleDarkMode()      // Toggle dark/light mode
toggleLumos()        // Toggle Lumos/Nox effect
setLumos(active)     // Set Lumos state directly
setDarkMode(dark)    // Set dark mode state directly
```

### Usage Pattern
```javascript
import { useThemeStore } from '../hooks/useThemeStore'

function Component() {
  const { isLumosActive, toggleLumos } = useThemeStore()
  
  return (
    <button onClick={toggleLumos}>
      {isLumosActive ? '✨ Nox' : '🕯️ Lumos'}
    </button>
  )
}
```

---

## 5. Three.js Scene (FloatingCandles)

### Scene Structure
```
Canvas
├── Camera (position: 0, 0, 15)
├── Lights
│   ├── AmbientLight (base illumination)
│   ├── PointLight (warm gold)
│   └── PointLight (cool emerald)
├── Fog (atmospheric effect)
└── Candles (8 instances)
    ├── Candle Body (cylinder)
    ├── Candle Top (wax pool)
    ├── Flame (inner glow sphere)
    ├── Flame Aura (outer glow)
    ├── Wick (dark cylinder)
    └── Light Source (point light)
```

### Candle Physics
```javascript
// Per frame animation
useFrame((state) => {
  // Vertical float
  position.y = baseY + sin(time * 0.5) * 0.3
  
  // Gentle rotation
  rotation.z = sin(time * 0.3) * 0.1
})
```

---

## 6. Cursor Effects Architecture

### Magic Cursor System
```
Mouse Move Event
    │
    ├─► Position Update (smooth following)
    │   └─► Render Custom SVG Wand
    │
    ├─► Particle Creation (every 16ms)
    │   ├─► Random position offset
    │   ├─► Random velocity
    │   ├─► Gravity simulation
    │   └─► Fade out after 1s
    │
    └─► Lumos Light (optional)
        ├─► Radial gradient
        ├─► Follows cursor
        └─► CSS blur effect
```

### Particle Physics
```javascript
// Per particle per frame
x += vx              // Horizontal velocity
y += vy              // Vertical velocity
vy += 0.2            // Gravity
life -= 0.02         // Fade out

// Position update
element.style.left = x + 'px'
element.style.top = y + 'px'
element.style.opacity = life
```

---

## 7. CSS Architecture

### Color System
```
Colors
├── parchment (light, warm) - Text & accents
├── midnight (dark) - Backgrounds
├── gold (warm accent) - Primary interactive
└── emerald (cool accent) - Secondary interactive
```

### CSS Classes
```
Global Classes
├── .magic-text          - Gradient text effect
├── .glow-text          - Text shadow glow
├── .glass-effect       - Glass morphism
├── .parchment-bg       - Texture overlay
├── .card-levitate      - Hover animation
├── .button-magical     - Button styling
└── .ink-reveal         - Animation class
```

### Tailwind Extensions
```
Custom Animations
├── animate-float       - Floating keyframes
├── animate-glow-pulse  - Glow pulsing
├── animate-shimmer     - Text shimmer
└── animate-ink-reveal  - Ink reveal

Custom Shadows
├── shadow-glow         - Gold glow (small)
├── shadow-glow-lg      - Gold glow (large)
└── shadow-levitate     - Levitation effect

Custom Box Shadows
└── [All applied via utility classes]
```

---

## 8. Data Flow Architecture

### Section Content Flow
```
Section Data (hardcoded in component)
    │
    ▼
Component Renders JSX
    │
    ├─► useInkReveal() applies animation
    ├─► GSAP creates animation timeline
    └─► ScrollTrigger monitors scroll position
    │
    ▼
Element enters viewport
    │
    ▼
ScrollTrigger fires animation
    │
    ▼
gsap.fromTo() animates elements
    │
    ▼
User sees animation effect
```

### Theme State Flow
```
User clicks Lumos Button
    │
    ▼
Button onClick → toggleLumos()
    │
    ▼
Zustand store updates state
    │
    ▼
Component re-renders with new value
    │
    ▼
useWandLight(isLumosActive) updates light effect
    │
    ▼
User sees light source from cursor
```

---

## 9. Extensibility Guide

### Adding a New Section

1. **Create Component File**
```javascript
// src/components/NewSection.jsx
import { useInkReveal, useScrollText } from '../hooks/useAnimations'

export const NewSection = () => {
  const sectionRef = useInkReveal({ delay: 0, duration: 1.2 })
  const titleRef = useScrollText({ duration: 1, fromY: 50 })

  return (
    <section ref={sectionRef} className="relative min-h-screen w-full bg-gradient-to-b from-midnight-900 to-midnight-800 py-24 px-4">
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 ref={titleRef} className="text-6xl font-display text-gold-300 mb-8">
          New Section Title
        </h2>
        
        <div data-ink-reveal className="your-content">
          {/* Content here */}
        </div>
      </div>
    </section>
  )
}
```

2. **Import in App.jsx**
```javascript
import NewSection from './components/NewSection'

// Add to App component
<section id="newsection">
  <NewSection />
</section>
```

3. **Add Navigation Link**
```javascript
// In Navbar.jsx
const navLinks = [
  // ... existing links
  { name: 'New Section', href: '#newsection' },
]
```

### Adding Animation Effects

```javascript
// Create a custom hook
export const useCustomAnimation = (options = {}) => {
  const ref = useRef(null)
  const { duration = 1, delay = 0, ...triggerOptions } = options

  useEffect(() => {
    if (!ref.current) return

    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 20 },  // From state
      {
        opacity: 1,
        y: 0,                  // To state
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
        if (trigger.trigger === ref.current) trigger.kill()
      })
    }
  }, [duration, delay, triggerOptions])

  return ref
}
```

### Customizing Colors

```javascript
// In tailwind.config.js, extend colors
colors: {
  mystique: {
    50: '#f8f6ff',
    100: '#f0ebff',
    // ... more shades
  }
}

// Use in components
<div className="bg-mystique-500 text-mystique-900">
```

---

## 10. Performance Optimization Tips

### 1. Animation Optimization
```javascript
// ❌ Avoid: Too many particles
const PARTICLE_COUNT = 1000

// ✅ Good: Limit particles
const PARTICLE_COUNT = 50

// Adjust in useMagicCursor if performance issues
```

### 2. Three.js Optimization
```javascript
// ✅ Reuse geometries and materials
const candle Geometry = useMemo(() => new CylinderGeometry(...), [])

// ✅ Limit light count
// Current: 3 lights (good)
// Maximum recommended: 5-7 lights
```

### 3. Component Optimization
```javascript
// ✅ Use React.memo for expensive components
export const HeavyComponent = React.memo(({ prop }) => {
  return <div>{prop}</div>
})

// ✅ Lazy load sections
const LazySection = React.lazy(() => import('./Section'))
```

### 4. CSS Optimization
```css
/* ✅ Use GPU acceleration */
.animated-element {
  transform: translateZ(0);  /* Force GPU acceleration */
  will-change: transform;    /* Hint to browser */
}

/* ❌ Avoid constant repaints */
/* Don't animate: box-shadow, border-radius, etc */
```

---

## 11. Browser Compatibility

```
Supported Browsers:
✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ Mobile browsers (iOS Safari 14+, Chrome Mobile)

Features:
✅ CSS Grid/Flexbox
✅ CSS Custom Properties
✅ Backdrop Filter (with fallback)
✅ CSS Clip Path
✅ WebGL (for Three.js)
```

---

## 12. Deployment Checklist

```
Before deployment:
□ Run `npm run build` - No errors
□ Test all animations
□ Check responsive design
□ Test theme toggle
□ Verify cursor effects
□ Check Three.js rendering
□ Optimize images (if any)
□ Update metadata in index.html
□ Test on multiple browsers

After deployment:
□ Verify site loads
□ Check animations on live site
□ Test on mobile devices
□ Monitor performance metrics
□ Check for console errors
```

---

## 13. Common Customizations

### Change Candle Count
```javascript
// In FloatingCandles.jsx
// Add or remove <Candle /> components
<Candle position={[x, y, z]} scale={s} />
```

### Change Section Colors
```javascript
// In each Section component
// Update gradient colors
bg-gradient-to-b from-midnight-900 via-midnight-800 to-midnight-900
// Change to your custom colors
```

### Change Animation Duration
```javascript
// In hooks or components
useInkReveal({ duration: 2.5 })  // Slower
useScrollText({ duration: 0.8 })  // Faster
```

### Disable Effects for Performance
```javascript
// In App.jsx, conditionally render
{!isMobileDevice && <FloatingCandles />}
{isHighEndDevice && <useLevitation />}
```

---

## 14. Troubleshooting Guide

### Issue: Cursor Not Showing
**Solution**: Check `MagicCursor` is imported and rendering in App.jsx

### Issue: Animations Not Triggering
**Solution**: 
1. Ensure element has `ref` attribute
2. Check `data-ink-reveal` on children
3. Verify ScrollTrigger is registered

### Issue: Three.js Black Scene
**Solution**:
1. Increase ambient light intensity
2. Check camera position
3. Verify candle positions aren't off-screen

### Issue: Slow Performance
**Solution**:
1. Reduce particle count to 30
2. Disable candles on mobile
3. Use `will-change` sparingly
4. Check for memory leaks in DevTools

---

## 15. Future Enhancement Ideas

1. **Dark/Light Theme Toggle** - Expand useThemeStore
2. **Contact Form Integration** - Add email backend
3. **Blog Section** - Add markdown-based blog
4. **Gallery** - Showcase project screenshots
5. **Music Background** - Add ambient music toggle
6. **Language Support** - i18n for multiple languages
7. **Analytics** - Google Analytics or Vercel Analytics
8. **Search** - Project/skill search functionality
9. **Comments** - Add Disqus or custom comments
10. **Progressive Web App** - Add PWA support

---

## Conclusion

This architecture is designed to be:
- **Modular**: Components are independent and reusable
- **Scalable**: Easy to add new sections or features
- **Maintainable**: Clear structure and naming conventions
- **Performant**: Optimized animations and rendering
- **Magical**: Immersive and interactive user experience

Happy coding! 🧙✨
