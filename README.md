# 🧙 The Arcane Portfolio - Harry Potter Themed Personal Website

A highly interactive, immersive personal portfolio website inspired by the Harry Potter universe, featuring advanced animations, physics-based effects, and magical interactions using React, Three.js, GSAP, and Tailwind CSS.

## ✨ Features

### 1. **Magical Interactions**
- **Custom Magic Wand Cursor**: Glowing wand with pixie dust particle trail effect
- **Lumos/Nox Toggle**: Dark mode switch that creates a light source emanating from cursor
- **Ink Reveal Animations**: Sections appear as if ink bleeds onto parchment during scroll
- **Levitation Effects (Wingardium Leviosa)**: Project cards float on hover with soft glowing shadows

### 2. **Advanced Animations**
- **Parallax Floating Candles**: Three.js scene with realistic candles that float and flicker
- **Scroll-Triggered Animations**: GSAP ScrollTrigger for dynamic section reveals
- **Physics-Based Particle System**: Smooth particle trails following cursor movement
- **Smooth Page Transitions**: Cinematic entrance and scroll-based section transitions

### 3. **Content Sections**
- **Hero Section (The Great Hall)**: Parallax candles, apparition text effect, animated entrance
- **Projects Section (Room of Requirement)**: Interactive project cards with expandable modals
- **Skills Section (Potions & Charms)**: Interactive potion bottles with skill bubbling effects
- **Experience Section (Dumbledore's Army)**: Timeline of leadership and community impact
- **Contact Section (Send a Raven)**: Call-to-action with contact information

### 4. **Design System**
- Dark academia-inspired color palette (midnight, parchment, gold, emerald)
- Glass morphism effects and gradient text
- Responsive design optimized for all devices
- Smooth transitions and hover states

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- Basic knowledge of React and JavaScript

### Installation

1. **Clone or navigate to the project**
```bash
cd harry-potter-portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The site will open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## 📁 Project Structure

```
harry-potter-portfolio/
├── src/
│   ├── components/
│   │   ├── MagicCursor.jsx          # Custom wand cursor with particles
│   │   ├── FloatingCandles.jsx      # Three.js candle scene
│   │   ├── HeroSection.jsx          # The Great Hall
│   │   ├── ProjectsSection.jsx      # The Room of Requirement
│   │   ├── SkillsSection.jsx        # Potions & Charms
│   │   ├── ExperienceSection.jsx    # Dumbledore's Army
│   │   ├── ContactSection.jsx       # Send a Raven
│   │   ├── Navbar.jsx               # Navigation with theme toggle
│   │   └── index.js                 # Component exports
│   │
│   ├── hooks/
│   │   ├── useAnimations.js         # GSAP animation hooks
│   │   ├── useMagicCursor.js        # Cursor and light effects
│   │   ├── useThemeStore.js         # Zustand theme state
│   │   └── index.js                 # Hook exports
│   │
│   ├── utils/
│   │   └── animations.js            # Animation utility functions
│   │
│   ├── App.jsx                      # Main app component
│   ├── main.jsx                     # React DOM render
│   └── index.css                    # Global styles
│
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🎨 Key Technologies

### Frontend Framework
- **React 18**: Component-based UI
- **Vite**: Lightning-fast build tool and dev server

### Animation Libraries
- **GSAP**: Industry-standard animation library with ScrollTrigger
- **Three.js & React Three Fiber**: 3D graphics and floating candles effect

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Custom CSS**: Magic effects and animations

### State Management
- **Zustand**: Lightweight state management for theme toggle

## 🪄 Core Components

### MagicCursor
Creates a custom wand cursor with pixie dust particle trail:
```jsx
<MagicCursor />
```

### FloatingCandles
Three.js component with realistic floating candles:
```jsx
<FloatingCandles />
```

### HeroSection
The Great Hall with parallax background and apparition text:
- Uses `useParallax()` for candle movement
- Uses `useScrollText()` for text animations
- Features Lumos/Nox toggle for light effects

### ProjectsSection
Interactive project cards with modal expansions:
- `useLevitation()` hook for hover effects
- Project modals with GSAP animations
- Click-to-expand functionality

### SkillsSection
Potion bottles representing skills:
- Interactive bottles with bubble effects
- Skills grouped by category (ML, Languages, Cloud, Tools)
- Certifications displayed with timeline

## 🎯 Custom Hooks

### useAnimations.js
- `useInkReveal()` - Ink reveal effect on scroll
- `useParallax()` - Parallax scrolling effect
- `useLevitation()` - Levitation hover effect
- `useScrollText()` - Text animation on scroll
- `useScrollTimeline()` - GSAP timeline animation
- `useCounterAnimation()` - Animated number counters

### useMagicCursor.js
- `useMagicCursor()` - Magic wand cursor with particles
- `useWandLight()` - Light source from cursor (Lumos charm)

### useThemeStore.js
- Zustand store for theme state management
- Functions: `toggleLumos()`, `setLumos()`, `toggleDarkMode()`

## 🎨 Customization Guide

### Colors
Edit `tailwind.config.js` to customize the color palette:
```javascript
colors: {
  parchment: { /* Warm light colors */ },
  midnight: { /* Dark background colors */ },
  gold: { /* Accent colors */ },
  emerald: { /* Secondary accent */ },
}
```

### Animations
Modify animation durations and effects in component props:
```jsx
<HeroSection 
  duration={1.2} 
  delay={0.5}
  stagger={0.1}
/>
```

### Content
Update personal information in each section:
- Hero: Name, title, description
- Projects: Project details and modals
- Skills: Skill categories and certifications
- Experience: Timeline events and achievements
- Contact: Contact information and links

### Three.js Scene
Customize floating candles in `FloatingCandles.jsx`:
```jsx
<Candle position={[-6, 2, -2]} scale={1.2} />
// Adjust position [x, y, z] and scale
```

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints for:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

All sections adapt dynamically to different screen sizes.

## ⚡ Performance Optimizations

1. **GSAP ScrollTrigger**: Efficient scroll-based animations
2. **Three.js Optimization**: Optimized candle geometry and lighting
3. **Lazy Loading**: Components load as needed
4. **CSS Transitions**: GPU-accelerated animations
5. **Code Splitting**: Vite handles automatic chunking

## 🚀 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Deploy the dist/ folder
```

### Deploy to GitHub Pages
1. Update `vite.config.js` with `base: '/repo-name/'`
2. Push to GitHub
3. Enable GitHub Pages in repository settings

## 📝 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Learning Resources

- [GSAP Documentation](https://greensock.com/gsap/)
- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zustand](https://github.com/pmndrs/zustand)

## 🐛 Troubleshooting

### Cursor not showing
- Check if `MagicCursor` component is rendering in `App.jsx`
- Verify CSS rule `body { cursor: none; }` isn't overridden

### Animations not triggering
- Ensure GSAP ScrollTrigger is registered: `gsap.registerPlugin(ScrollTrigger)`
- Check that `refreshing` is called after dynamic content

### Three.js not rendering
- Verify canvas size matches parent container
- Check browser console for WebGL errors
- Ensure lighting is sufficient (add more lights if needed)

### Performance issues
- Reduce particle count in `useMagicCursor()`
- Lower Three.js mesh complexity
- Disable heavy effects on mobile devices

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**Ganesh Gupta**  
- Machine Learning Enthusiast | AWS Certified Cloud Practitioner
- B.Tech CSE (AI) | KIET Group of Institutions
- [LinkedIn](https://linkedin.com) | [GitHub](https://github.com)

---

**"Happily, I will drink to a magical portfolio!"** 🍺✨

Built with React, Three.js, GSAP, and Tailwind CSS.
