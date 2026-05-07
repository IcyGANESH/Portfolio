# 🔧 Extension Guide

How to add new features, sections, and customizations to your Harry Potter portfolio.

---

## Table of Contents
1. [Adding New Sections](#adding-new-sections)
2. [Creating Custom Animations](#creating-custom-animations)
3. [Adding Interactive Features](#adding-interactive-features)
4. [Integrating External Services](#integrating-external-services)
5. [Theme Customization](#theme-customization)
6. [Performance Tuning](#performance-tuning)

---

## Adding New Sections

### Template for New Section

Create a file: `src/components/MyNewSection.jsx`

```javascript
import { useRef } from 'react'
import { useInkReveal, useScrollText } from '../hooks/useAnimations'

export const MyNewSection = () => {
  // Use ink reveal for section container
  const sectionRef = useInkReveal({
    delay: 0,
    duration: 1.2,
    stagger: 0.15,
  })

  // Use scroll text for title
  const titleRef = useScrollText({
    duration: 1,
    fromY: 50,
  })

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-screen w-full bg-gradient-to-b from-midnight-900 to-midnight-800 py-24 px-4"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="text-6xl md:text-7xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-emerald-300 mb-4">
            My New Section
          </h2>
          <p className="text-parchment-200/70 font-serif text-lg">
            Description of section
          </p>
        </div>

        {/* Your content with data-ink-reveal */}
        <div data-ink-reveal className="your-content-here">
          {/* Content automatically animates in */}
        </div>
      </div>
    </section>
  )
}

export default MyNewSection
```

### Add to App.jsx

```javascript
import MyNewSection from './components/MyNewSection'

function App() {
  return (
    <main className="w-full">
      {/* ... existing sections ... */}
      <section id="mynewsection">
        <MyNewSection />
      </section>
    </main>
  )
}
```

### Add Navigation Link

In `src/components/Navbar.jsx`:

```javascript
const navLinks = [
  { name: 'Hero', href: '#hero' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'My New Section', href: '#mynewsection' },  // Add here
  { name: 'Contact', href: '#contact' },
]
```

---

## Creating Custom Animations

### Create a New Hook

Create: `src/hooks/useMyCustomAnimation.js`

```javascript
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const useMyCustomAnimation = (options = {}) => {
  const ref = useRef(null)
  const {
    duration = 1,
    delay = 0,
    fromColor = '#000000',
    toColor = '#ffffff',
    ...triggerOptions
  } = options

  useEffect(() => {
    if (!ref.current) return

    // Create animation
    gsap.fromTo(
      ref.current,
      { 
        color: fromColor,
        opacity: 0,
      },
      {
        color: toColor,
        opacity: 1,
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

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === ref.current) {
          trigger.kill()
        }
      })
    }
  }, [duration, delay, fromColor, toColor, triggerOptions])

  return ref
}
```

### Use Your New Hook

```javascript
import { useMyCustomAnimation } from '../hooks/useMyCustomAnimation'

export const MyComponent = () => {
  const ref = useMyCustomAnimation({
    duration: 2,
    fromColor: '#000000',
    toColor: '#f4a339',
  })

  return <h1 ref={ref}>This text changes color on scroll!</h1>
}
```

---

## Adding Interactive Features

### Create an Interactive Component

```javascript
import { useState } from 'react'
import gsap from 'gsap'

export const InteractiveCard = ({ title, content }) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const cardRef = useRef(null)

  const handleClick = () => {
    gsap.to(cardRef.current, {
      rotationY: isFlipped ? 0 : 180,
      duration: 0.6,
      ease: 'power2.inOut',
    })
    setIsFlipped(!isFlipped)
  }

  return (
    <div
      ref={cardRef}
      onClick={handleClick}
      className="w-64 h-80 bg-midnight-800 border-2 border-gold-400 rounded-lg p-6 cursor-pointer glass-effect transition-all hover:shadow-glow"
      style={{ perspective: '1000px' }}
    >
      <h3 className="text-gold-300 font-display text-xl mb-4">{title}</h3>
      <p className="text-parchment-200 font-serif">{content}</p>
    </div>
  )
}
```

---

## Integrating External Services

### Add Contact Form Backend

Using Firebase Cloud Functions:

```javascript
// In ContactSection.jsx
const handleFormSubmit = async (e) => {
  e.preventDefault()
  
  try {
    const response = await fetch(
      'YOUR_FIREBASE_FUNCTION_URL',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      }
    )
    
    if (response.ok) {
      alert('Message sent successfully!')
      // Reset form
    }
  } catch (error) {
    console.error('Error sending message:', error)
  }
}
```

### Add Google Analytics

In `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Add Email Subscription

```javascript
const handleSubscribe = async (email) => {
  const response = await fetch('/api/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  })
  
  const data = await response.json()
  console.log(data.message)
}
```

---

## Theme Customization

### Add More Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  // ... existing colors ...
  mystique: {
    50: '#f8f6ff',
    100: '#f0ebff',
    200: '#e8dffe',
    300: '#ddc9fc',
    400: '#caa7f5',
    500: '#b680eb',
    600: '#9d4fdd',
    700: '#8839c8',
    800: '#6b2c9e',
    900: '#4a1f72',
  },
}
```

### Custom Font

In `index.html`, add font link:

```html
<link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap" rel="stylesheet">
```

In `tailwind.config.js`:

```javascript
fontFamily: {
  serif: ['Merriweather', 'serif'],
  display: ['Merriweather', 'serif'],
  body: ['Merriweather', 'serif'],
}
```

### Dark/Light Mode Toggle (Extended)

Enhance `useThemeStore.js`:

```javascript
import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  isDarkMode: true,
  isLumosActive: false,
  accentColor: 'gold',  // New
  
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  toggleLumos: () => set((state) => ({ isLumosActive: !state.isLumosActive })),
  setAccentColor: (color) => set({ accentColor: color }),
  // ... rest
}))
```

---

## Performance Tuning

### Reduce Particles

In `useMagicCursor.js`:

```javascript
// Reduce from default
if (Math.random() > 0.3) return  // Only create 70% of particles
```

### Lazy Load Sections

```javascript
import { lazy, Suspense } from 'react'

const LazyProjectsSection = lazy(() => import('./ProjectsSection'))

// In App.jsx
<Suspense fallback={<div>Loading...</div>}>
  <LazyProjectsSection />
</Suspense>
```

### Disable Effects on Mobile

```javascript
const isMobile = window.innerWidth < 768

{!isMobile && <FloatingCandles />}
{!isMobile && <useLevitation />}
```

### Optimize Three.js

```javascript
// In FloatingCandles.jsx
const candle = useCallback(() => (
  // Memoize candle component
), [])
```

---

## Advanced Customization

### Create Custom Cursor Shape

In `useMagicCursor.js`, modify SVG:

```javascript
cursorElement.current.innerHTML = `
  <svg viewBox="0 0 30 30" width="30" height="30">
    <!-- Your custom SVG here -->
    <path d="..." stroke="#f4a339" />
  </svg>
`
```

### Add Sound Effects

Install audio library:

```bash
npm install react-use-sound
```

```javascript
import useSound from 'use-sound'

const [play] = useSound('/sounds/whoosh.mp3')

const handleHover = () => play()
```

### Create Gradient Animation

```javascript
@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.animated-gradient {
  background-size: 200% 200%;
  animation: gradient-shift 3s ease infinite;
}
```

---

## Testing Your Extensions

### Unit Test Hook

```javascript
import { renderHook } from '@testing-library/react'
import { useMyCustomAnimation } from './useMyCustomAnimation'

test('hook returns ref', () => {
  const { result } = renderHook(() => useMyCustomAnimation())
  expect(result.current).toBeDefined()
})
```

### Component Test

```javascript
import { render, screen } from '@testing-library/react'
import MyComponent from './MyComponent'

test('renders component', () => {
  render(<MyComponent />)
  expect(screen.getByText(/content/i)).toBeInTheDocument()
})
```

---

## Deployment After Changes

```bash
# Test locally
npm run dev

# Build
npm run build

# Deploy to Vercel
vercel

# Or rebuild on current deployment
vercel --prod
```

---

## Common Extension Patterns

### Pattern 1: Add a Filter/Search

```javascript
const [filter, setFilter] = useState('')

const filtered = items.filter(item =>
  item.name.toLowerCase().includes(filter.toLowerCase())
)

<input
  type="text"
  value={filter}
  onChange={(e) => setFilter(e.target.value)}
  placeholder="Search..."
/>
```

### Pattern 2: Add Pagination

```javascript
const [page, setPage] = useState(1)
const itemsPerPage = 6

const paginated = items.slice(
  (page - 1) * itemsPerPage,
  page * itemsPerPage
)
```

### Pattern 3: Add Modal Dialog

```javascript
const [isOpen, setIsOpen] = useState(false)

<button onClick={() => setIsOpen(true)}>Open</button>

{isOpen && (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    <button onClick={() => setIsOpen(false)}>Close</button>
    {/* Modal content */}
  </div>
)}
```

---

## Checklist for Extensions

- [ ] Create component/hook file
- [ ] Add necessary imports
- [ ] Implement functionality
- [ ] Test locally: `npm run dev`
- [ ] Check responsive design
- [ ] Verify animations smooth
- [ ] Check performance in DevTools
- [ ] Build successfully: `npm run build`
- [ ] Test on mobile device
- [ ] Deploy: `vercel --prod`

---

## Need Help?

Refer to:
- **ARCHITECTURE.md** - System design
- **QUICKSTART.md** - Basic setup
- **README.md** - Feature overview
- Component source files - Inline comments

---

**Happy extending!** 🧙✨
