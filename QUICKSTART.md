# 🚀 Quick Start Guide

Get your magical portfolio running in 5 minutes!

## Step 1: Install Dependencies
```bash
cd harry-potter-portfolio
npm install
```

This installs all required packages:
- React 18
- Three.js & React Three Fiber
- GSAP
- Tailwind CSS
- Zustand

## Step 2: Start Development Server
```bash
npm run dev
```

Your browser will automatically open to `http://localhost:3000`

You should see:
✅ Magic wand cursor with pixie dust trail  
✅ Floating candles in the Hero section  
✅ Smooth scroll animations  
✅ Interactive project cards  
✅ Theme toggle (Lumos/Nox)  

## Step 3: Explore the Site

### Test Each Feature
1. **Magic Cursor** - Move your mouse, see particles trail
2. **Lumos Toggle** - Click the ✨ button for light source effect
3. **Scroll Animations** - Scroll down to see ink reveals
4. **Project Cards** - Click a project to expand modal
5. **Skill Bottles** - Hover over potion bottles
6. **Navigation** - Click nav links to scroll to sections

### View Each Section
1. **Hero** - The Great Hall with floating candles
2. **Projects** - Room of Requirement with 5 artifacts
3. **Skills** - Potions & Charms with interactive bottles
4. **Experience** - Dumbledore's Army timeline
5. **Contact** - Send a Raven section

## Step 4: Customize Content

### Update Hero Section
**File**: `src/components/HeroSection.jsx`

```javascript
<h1>GANESH GUPTA</h1>  // Your name
<div className="...">The Arcane Developer</div>  // Your title
```

### Update Projects
**File**: `src/components/ProjectsSection.jsx`

```javascript
const projectsData = [
  {
    title: 'Your Project Name',
    subtitle: 'Your Project Subtitle',
    description: 'Your project description...',
    status: 'Status badge',
    color: 'color-name',  // emerald, gold, blue, red, etc
    icon: '🎯',
  },
  // Add or modify projects here
]
```

### Update Skills
**File**: `src/components/SkillsSection.jsx`

```javascript
const skillsData = [
  { name: 'Your Skill', icon: '⚡', color: 'gold' },
  // Add your skills here
]

const certifications = [
  { title: 'Your Certification', date: 'Date', color: 'gold' },
  // Add certifications here
]
```

### Update Experience
**File**: `src/components/ExperienceSection.jsx`

```javascript
const experiences = [
  {
    year: 'Date Range',
    title: 'Position Title',
    subtitle: 'Organization',
    description: 'Your description...',
    icon: '🎯',
    color: 'gold',
  },
  // Add or modify experiences here
]
```

### Update Contact Info
**File**: `src/components/ContactSection.jsx`

```javascript
const contactInfo = [
  {
    icon: '📧',
    label: 'Email',
    value: 'your-email@example.com',
    href: 'mailto:your-email@example.com',
  },
  // Update with your contact details
]
```

## Step 5: Customize Appearance

### Change Colors
**File**: `tailwind.config.js`

```javascript
colors: {
  parchment: { /* Light warm colors */ },
  midnight: { /* Dark backgrounds */ },
  gold: { /* Primary color */ },
  emerald: { /* Secondary color */ },
}
```

### Change Fonts
**File**: `index.html`

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont&display=swap" rel="stylesheet">
```

Then in `tailwind.config.js`:
```javascript
fontFamily: {
  serif: ['YourFont', 'serif'],
  display: ['YourFont', 'serif'],
}
```

### Change Animation Speed
**File**: Any component using animations

```javascript
// Faster animations
useInkReveal({ duration: 0.8 })

// Slower animations
useInkReveal({ duration: 2.5 })
```

## Step 6: Build for Production

```bash
npm run build
```

This creates a `dist` folder with optimized production build.

## Step 7: Deploy

### Option A: Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option B: Deploy to Netlify
1. Build: `npm run build`
2. Deploy the `dist` folder to Netlify

### Option C: Deploy to GitHub Pages
1. Update `vite.config.js` with your repo name:
```javascript
export default defineConfig({
  base: '/your-repo-name/',
})
```
2. Build: `npm run build`
3. Push to GitHub
4. Enable Pages in repo settings

### Option D: Deploy to Your Own Server
1. Build: `npm run build`
2. Upload `dist` folder contents to your server
3. Configure server for SPA (single page application)

## File Structure Reference

```
src/
├── components/           # React components
│   ├── HeroSection.jsx
│   ├── ProjectsSection.jsx
│   ├── SkillsSection.jsx
│   ├── ExperienceSection.jsx
│   ├── ContactSection.jsx
│   ├── Navbar.jsx
│   ├── FloatingCandles.jsx
│   └── MagicCursor.jsx
│
├── hooks/               # Custom React hooks
│   ├── useAnimations.js
│   ├── useMagicCursor.js
│   └── useThemeStore.js
│
├── utils/               # Utility functions
│   └── animations.js
│
├── App.jsx              # Main app component
├── main.jsx             # React entry point
└── index.css            # Global styles
```

## Common Tasks

### Hide/Show Floating Candles
In `src/components/HeroSection.jsx`:
```javascript
// Hide on mobile
<div ref={candlesRef} className="hidden md:block absolute inset-0">
  <FloatingCandles />
</div>
```

### Disable Magic Cursor
In `src/App.jsx`:
```javascript
{/* Hide cursor */}
{/* <MagicCursor /> */}
```

### Change Navbar Style
In `src/components/Navbar.jsx`, modify the className conditions and colors.

### Add More Projects
In `src/components/ProjectsSection.jsx`, add to `projectsData` array:
```javascript
{
  title: 'New Project',
  subtitle: 'Subtitle',
  description: 'Description',
  status: 'Status',
  color: 'gold',
  icon: '🎯',
}
```

### Adjust Candle Positions
In `src/components/FloatingCandles.jsx`:
```javascript
<Candle position={[x, y, z]} scale={size} />
// Change x, y, z coordinates and size
```

## Troubleshooting

### Animations Not Working
1. Check browser console for errors
2. Ensure dependencies are installed: `npm install`
3. Restart dev server: `npm run dev`

### Cursor Not Showing
1. Check `MagicCursor` is in `App.jsx`
2. Verify CSS cursor is hidden: `body { cursor: none; }`

### Three.js Not Rendering
1. Check WebGL support in browser
2. Try different browser (Chrome recommended)
3. Check console for WebGL errors

### Performance Issues
1. Reduce particle count in `useMagicCursor()`
2. Hide candles on mobile
3. Disable heavy effects on older devices

## Next Steps

1. ✅ Customize all content with your information
2. ✅ Test all interactive features
3. ✅ Check responsive design (mobile, tablet, desktop)
4. ✅ Build for production
5. ✅ Deploy to your chosen platform
6. ✅ Connect custom domain
7. ✅ Share your magical portfolio! 🧙✨

## Resources

- [React Documentation](https://react.dev)
- [GSAP Documentation](https://greensock.com/gsap/)
- [Three.js Documentation](https://threejs.org)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)

---

**Need help?** Check [ARCHITECTURE.md](ARCHITECTURE.md) for detailed technical documentation.

Happy coding! 🧙✨
