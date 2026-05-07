# 📸 How to Add Your Portrait - Quick Setup Guide

## The Easy 3-Step Process

### Step 1: Prepare Your Image File
- **File name**: `portrait.jpg` (or `portrait.png`)
- **Size**: 320×384px (optional - will auto-resize)
- **Format**: JPG or PNG
- **Content**: Your wizard portrait! ✨

### Step 2: Copy to Project
Save your image to this exact location:
```
your-portfolio/
└── public/
    └── images/
        └── portrait.jpg  ← Place image here
```

### Step 3: Update Component
Open: `src/components/EnhancedHeroSection.jsx`

Find line ~130-145 (look for the wizard emoji placeholder):
```jsx
// BEFORE - Placeholder:
<div className="absolute inset-0 bg-gradient-to-br from-midnight-700 to-midnight-900 flex items-center justify-center">
  <div className="text-center">
    <div className="text-6xl mb-4">🧙</div>
    <p className="text-parchment-200/50 font-serif">Your Portrait Here</p>
    <p className="text-xs text-parchment-200/30 mt-2 px-4">
      Add your image to<br />public/images/portrait.jpg
    </p>
  </div>
</div>
```

Replace it with:
```jsx
// AFTER - Your actual image:
<img 
  src="/images/portrait.jpg" 
  alt="Ganesh Gupta" 
  className="w-full h-full object-cover" 
/>
```

### Step 4: Save & Watch the Magic ✨
1. Save the file (Ctrl+S)
2. Browser auto-refreshes at `http://localhost:3000`
3. Your portrait now appears with a gorgeous floating animation!

---

## What Happens When Added

Your portrait will have these automatic effects:

✨ **Floating Animation**  
- Gentle up-down movement (3-second loop)
- Continuous yoyo effect
- Very smooth, professional look

🌟 **Glow Effects**
- Gold border around portrait
- Hover → Border glows brighter
- Soft blur effect on hover
- Gradient overlay transitions

📏 **Perfect Sizing**
- Automatically fits the 320×384px container
- Maintains aspect ratio
- Works on all devices (responsive)

---

## Troubleshooting

### Image not showing?
1. Check file location: `public/images/portrait.jpg` ✓
2. Check file name spelling (case-sensitive on Mac/Linux)
3. Check browser console (F12) for error messages
4. Try PNG format if JPG doesn't work

### Image looks blurry?
- Use a high-quality image (300+ DPI)
- Ideal size is exactly 320×384px
- PNG often has better quality than JPG

### Wrong size/aspect ratio?
- The component auto-scales: `object-cover`
- Upload square or portrait images
- Avoid very wide landscape images

---

## Visual Preview

Before:
```
┌──────────────────────────┐
│  🧙  Your Portrait Here  │
│  Add to public/images... │
└──────────────────────────┘
```

After:
```
┌──────────────────────────┐
│                          │
│   [Your Photo Here]      │
│   ✨ Floating + Glow ✨  │
│                          │
└──────────────────────────┘
```

---

## Need Help?

1. **Image file location wrong?**  
   → Make sure folder exists: `public/images/`  
   → Create if it doesn't exist

2. **Seeing white/blank portrait area?**  
   → File path might be wrong
   → Try `/images/portrait.png` if using PNG
   → Check browser console (F12) for errors

3. **Image looks weird?**  
   → Adjust image size to 320×384px
   → Use high-quality photo
   → PNG format usually better than JPG

---

## Full Component Location Reference

**File**: `src/components/EnhancedHeroSection.jsx`  
**Section**: Look for the `<div ref={portraitRef}...` line (~line 130)  
**Current Code**: Contains the placeholder with wizard emoji  
**Replace**: The inner div with blue background  
**Keep**: The outer div with `ref={portraitRef}` and className

---

## Alternative: Use a URL Instead

If you prefer hosting the image elsewhere, change:
```jsx
<img src="/images/portrait.jpg" ... />
```

To:
```jsx
<img src="YOUR_IMAGE_URL_HERE" ... />
```

Example:
```jsx
<img src="https://via.placeholder.com/320x384" ... />
```

---

## That's It! 🎉

Your portrait is now integrated with:
- ✨ Floating animation
- 🌟 Glow effects on hover
- 📱 Responsive design
- 🎨 Professional appearance

**Time needed**: 2-3 minutes  
**Difficulty**: Super easy  
**Result**: Professional-looking portfolio with your face! 📸✨
