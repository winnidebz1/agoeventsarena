# Ago's Events Arena Group - Mother Brand Homepage

A luxurious, modern, and premium website for Ago's Events Arena Group - Ghana's premier event services company.

## 🌟 Brand Overview

**Location:** Accra, Ghana

**Brand Style:** Luxurious, minimal, modern, sleek, premium

### Brand Colors
- **Deep Purple:** `#6f3189` - Highlights, line dividers, hover accents
- **Black:** `#000000` - Headings and strong text
- **Gold:** `#D4AF37` - Premium accents, icons, animations
- **White:** `#ffffff` - Clean minimal background

## 🎯 Features

### 1. Loading Screen
- Elegant white background with Ago's Events Arena logo
- Rotating gold shimmer ring animation
- Modern purple loading bar with gradient shimmer effect
- 3-second premium loading experience

### 2. Homepage Hero Section
- Geometric subtle background pattern
- Centered headline: "WELCOME TO AGO'S EVENTSARENA GROUP - A HAVEN OF ALL EVENTS NEEDS"
- Four circular brand logos displayed vertically
- Smooth animations and parallax effects

### 3. Sub-Brands

#### Ago's Events Arena
- **Tagline:** Training | Consulting | Excellence
- **Colors:** Purple + Gold accents
- **Services:** Event training programs, consulting, certification, corporate workshops

#### Kingdom Events Organisers
- **Tagline:** Kingdom-centered weddings, conferences, and Christian gatherings
- **Colors:** `#113e2d` (green) + `#f7f3ee` (cream)
- **Services:** Kingdom weddings, Christian conferences, church gatherings, ministry events

#### Akwantu Retreat
- **Tagline:** Reconnect with God, clarity, and purpose
- **Colors:** Clean nude + white colors
- **Services:** Personal retreats, group retreats, spiritual direction, purpose discovery

### 4. Interactive Features
- **Hover Effects:** Brand circles enlarge with gold glow
- **Click Navigation:** Smooth fade transitions to sub-brand pages
- **Parallax Scrolling:** Geometric pattern moves with scroll
- **Responsive Design:** Optimized for mobile, tablet, and desktop

## 🚀 How to View the Website

### Option 1: Direct File Opening
Simply open `index.html` in your web browser by double-clicking the file.

### Option 2: Local Server (Recommended)
1. Open terminal/command prompt in the project directory
2. Run: `python -m http.server 8000`
3. Open browser and navigate to: `http://localhost:8000`

### Option 3: Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📁 File Structure

```
Ago's Events Arena/
├── index.html              # Main homepage
├── agos.html              # Ago's Events Arena brand page
├── kingdom.html           # Kingdom Events Organisers page
├── akwantu.html          # Akwantu Retreat page
├── styles.css            # Main stylesheet with loading screen & homepage
├── brand-pages.css       # Sub-brand pages styling
├── script.js             # JavaScript for animations & interactions
├── Agosevents.png        # Ago's Events Arena logo
├── KEO.png               # Kingdom Events Organisers logo
└── README.md             # This file
```

## 🎨 Design Philosophy

### Typography
- **Headings:** Cormorant Garamond (elegant serif)
- **Body:** Montserrat (modern sans-serif)
- **Letter Spacing:** Wide spacing for luxury feel

### Animations
- **Loading Screen:** 3-second shimmer ring rotation
- **Brand Circles:** Fade-in-up with staggered delays
- **Hover Effects:** Scale, glow, and transform animations
- **Page Transitions:** Smooth fade overlays

### Color Usage
- **Purple (#6f3189):** Used sparingly for premium accents
- **Gold (#D4AF37):** Shimmer effects, gradients, highlights
- **Black (#000000):** Strong typography, professional text
- **White (#ffffff):** Spacious, clean, minimal backgrounds

## 🌐 Browser Compatibility

- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile Browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop:** 1200px and above
- **Tablet:** 768px - 1199px
- **Mobile:** 480px - 767px
- **Small Mobile:** Below 480px

## 🔧 Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --deep-purple: #6f3189;
    --black: #000000;
    --gold: #D4AF37;
    --white: #ffffff;
}
```

### Adjusting Loading Time
Edit `script.js` line 8:
```javascript
setTimeout(() => {
    // Change 3000 to desired milliseconds
}, 3000);
```

### Adding More Brands
1. Create new HTML file (e.g., `newbrand.html`)
2. Add brand circle in `index.html`
3. Add brand-specific styling in `brand-pages.css`

## 💡 Performance Optimizations

- Debounced scroll handlers
- CSS animations using GPU acceleration
- Optimized image loading
- Minimal JavaScript dependencies
- Clean, semantic HTML structure

## 📞 Contact & Support

For questions or customization requests, contact the Ago's Events Arena team.

---

**Built with ❤️ for Ghana's Premier Event Services Company**

*Luxurious. Minimal. Modern. Premium.*
