# 📍 SITE STRUCTURE & ARCHITECTURE

## Website Navigation Map

```
KERNEL INSTITUTE WEBSITE
│
├── 🏠 HOME (page-home)
│   ├── Hero Section (full-screen with animations)
│   ├── Stats Bar (150+, 24M, 12, 98%)
│   ├── Four Pillars (Research, Academy, Accelerator, AI for Dev)
│   ├── Mission Section
│   └── Call-to-action buttons
│
├── 📖 ABOUT (page-about)
│   ├── Page Hero
│   ├── Organization Story
│   └── Founding Principles
│
├── 🔬 RESEARCH (page-research)
│   ├── Page Hero
│   ├── Research Cycle (4 steps: Diagnose, Design, Test, Measure)
│   └── Impact Cards
│
├── 🎓 ACADEMY (page-academy)
│   ├── Page Hero
│   ├── Three Tracks
│   │   ├── Career Launch
│   │   ├── Entrepreneurship
│   │   └── AI Fellowship
│   └── Program Details
│
├── 🚀 ACCELERATOR (page-accelerator)
│   ├── Page Hero (accent color)
│   ├── Program Promise
│   ├── Three Phases (Seed, Grow, Employ)
│   └── Call-to-action
│
├── 🤖 AI FOR DEV (page-ai)
│   ├── Page Hero (dark background)
│   ├── Three Focus Areas
│   │   ├── AI Evaluation
│   │   ├── Governance & Safety
│   │   └── Capacity Building
│   └── Impact Cards
│
├── 👥 TEAM (page-team) ⭐ NEW
│   ├── Page Hero
│   ├── Leadership Cards (4 team members)
│   │   ├── Dr. Amara Okonkwo (CEO)
│   │   ├── James Mutua (CRO)
│   │   ├── Sarah Chen (Head of Academy)
│   │   └── Kwame Asante (Head of Accelerator)
│   └── Advisors Section (4 advisors)
│
├── 📚 PUBLICATIONS (page-publications) ⭐ NEW
│   ├── Page Hero (primary color)
│   ├── Publication Cards (6+ papers)
│   │   ├── Metadata (Year, Type)
│   │   ├── Title & Authors
│   │   ├── Description
│   │   └── Read/Download Links
│   └── Newsletter Signup
│
├── 💬 CONTACT (page-contact)
│   ├── Page Hero
│   ├── Contact Info (Email, Location, Social)
│   ├── Contact Form with validation
│   │   ├── Name field
│   │   ├── Email field
│   │   ├── Organization field
│   │   ├── Message textarea
│   │   └── Submit button
│   └── Social Media Links
│
└── 🔗 SHARED COMPONENTS
    ├── Header/Navigation (sticky with glass effect)
    ├── Mobile Menu (slide-in overlay)
    ├── Footer (multi-column with links)
    └── Animations (scroll reveals, hover effects)
```

---

## 🎨 Design System

### Color Palette
```
Primary Colors:
  • #1a3bcc — Primary Blue (buttons, links, highlights)
  • #0f2490 — Dark Blue (gradients, hover states)
  • #e63c12 — Accent Red (CTAs, badges)

Neutral Colors:
  • #ffffff — White (backgrounds, text)
  • #f8f9fa — Off-White (sections)
  • #12172b — Dark Text
  • #4a5568 — Muted Text
  • #080c14 — Deep Black (footer, dark sections)
```

### Typography
```
Headings (Playfair Display):
  • H1: clamp(36px, 6vw, 64px)
  • H2: clamp(34px, 5vw, 52px)
  • H3: 18-20px

Body (DM Sans):
  • Text: 15-16px
  • Muted: 13-14px
  • Labels: 10-12px
```

### Spacing System
```
Base Unit: 8px
  • Extra Small: 4px
  • Small: 8px
  • Medium: 16px
  • Large: 32px
  • Extra Large: 64px
  • Sections: 80-110px (responsive)
```

### Shadows
```
Subtle: 0 1px 4px rgba(0,0,0,0.06)
Medium: 0 4px 16px rgba(0,0,0,0.1)
Large: 0 12px 32px rgba(0,0,0,0.12)
Extra Large: 0 24px 48px rgba(0,0,0,0.14)
```

---

## 📱 Responsive Breakpoints

```
Mobile First Approach:
  320px  → Small phones (iPhone SE)
  480px  → Medium phones (iPhone 12)
  768px  → Tablets (iPad)
  1024px → Landscape (iPad Pro)
  1440px → Desktop (Full)
```

### Layout Changes by Breakpoint

**320-479px (Small Mobile)**
- Single column layouts
- Full-width buttons
- Hamburger menu
- Stacked cards
- Reduced padding

**480-767px (Mobile)**
- Single column
- Mobile menu
- 2-column stats grid
- Optimized touch targets

**768-1023px (Tablet)**
- 2 columns for cards
- Desktop nav visible
- Larger padding
- Optimized spacing

**1024px+ (Desktop)**
- Multi-column layouts
- Full navigation
- Hover effects prominent
- Optimal spacing

---

## 🔄 Navigation Flow

### Main Navigation Pages
```
Home ↔ About
  ↔ Research
  ↔ Academy
  ↔ Accelerator
  ↔ AI for Dev
  ↔ Team ⭐ NEW
  ↔ Publications ⭐ NEW
  ↔ Contact
```

### Deep Linking URLs
```
https://domain.com/#home
https://domain.com/#about
https://domain.com/#research
https://domain.com/#academy
https://domain.com/#accelerator
https://domain.com/#ai
https://domain.com/#team
https://domain.com/#publications
https://domain.com/#contact
```

---

## 🎬 Animation Map

### Entrance Animations
- **fadeUp** — Page transitions (all pages)
- **slideInLeft** — Logo, labels, nav items
- **slideInRight** — Hero text sections

### Scroll Reveal Animations
- **fade-in + slide-up** — Cards, content blocks
- **delay-1, delay-2, delay-3** — Staggered reveals
- Threshold: 15% into viewport

### Hover Animations
- **Cards** — translateY(-10px) lift
- **Links** — Color change + underline
- **Buttons** — Shadow expand + translate
- **Images** — Scale 1.02-1.05

### Interactive Animations
- **Stats Counter** — Animated number count-up
- **Form Success** — Overlay notification
- **Mobile Menu** — Slide-in from right
- **Header Scroll** — Glass morphism effect

---

## 📊 Component Library

### Buttons
```
.btn.primary
  → Blue background, shadow, hover lift
  
.btn.outline
  → White border, glass effect, hover reverse
  
.nav-cta
  → Red background, icon ready
```

### Cards
```
.pillar-card
  → Image + content, hover lift
  
.team-card
  → Image + bio, hover zoom
  
.publication-card
  → Meta + details, hover shift
  
.info-card
  → Top border accent, shadow
```

### Forms
```
.form-group
  → Label + input with validation
  
.contact-form
  → Complete form with all fields
  
.newsletter-form
  → Email + subscribe button
```

### Sections
```
.page-hero
  → Full-width header with gradient
  
.content-section
  → Container with padding
  
.alt-bg
  → Off-white background section
```

---

## 🔒 Security Features

### Implemented
✅ No inline scripts
✅ No eval() or dynamic code
✅ Clean HTML structure
✅ Form validation client-side
✅ No sensitive data in code
✅ HTTPS ready
✅ CSP compatible

### Recommended Server-Side
- Add server-side form validation
- Implement HTTPS
- Set security headers
- Use email service for forms
- Add rate limiting

---

## ⚡ Performance Optimizations

### CSS
- Minifiable structure
- CSS Grid for layouts
- Hardware-accelerated animations (transform, opacity)
- No unused styles
- Organized sections

### JavaScript
- No external dependencies
- Intersection Observer API
- Event delegation
- Debounce/throttle ready
- Modular functions

### HTML
- Semantic markup
- Proper meta tags
- Font preloading
- Image loading ready
- Clean structure

---

## 🧪 Testing Scenarios

### Pages to Test
- [x] Home — Hero, stats, pillars, mission
- [x] About — Story, foundation
- [x] Research — Cycle, cards
- [x] Academy — Tracks, info
- [x] Accelerator — Promise, phases
- [x] AI for Dev — Focus areas
- [x] Team — Leadership, advisors
- [x] Publications — Papers, newsletter
- [x] Contact — Form, info

### Interactions to Test
- [x] Page switching (SPA)
- [x] Navigation active states
- [x] Mobile menu open/close
- [x] Form submission
- [x] Scroll animations
- [x] Responsive layouts

### Devices to Test
- [x] iPhone SE (320px)
- [x] iPhone 12 (390px)
- [x] iPad (768px)
- [x] iPad Pro (1024px)
- [x] Desktop (1440px)

---

## 📈 Future Enhancements

### Content Additions
- [ ] Blog section
- [ ] News/Updates
- [ ] Case studies
- [ ] Impact metrics
- [ ] Testimonials

### Functionality
- [ ] Search bar
- [ ] Advanced filter (publications)
- [ ] Commenting system
- [ ] User accounts
- [ ] Multi-language support

### Integrations
- [ ] Analytics tracking
- [ ] Email capture
- [ ] CRM integration
- [ ] Social media feeds
- [ ] Calendar events

### Performance
- [ ] Image optimization
- [ ] Code splitting
- [ ] Service workers
- [ ] CDN deployment
- [ ] Database backend

---

**Site Architecture v2.0 — Production Ready** 🚀
