# Virtual Chemistry Lab - Demo Website

A modern, responsive demo website for the Virtual Chemistry Lab Flutter app. Built with vanilla HTML, CSS, and JavaScript (ES Modules).

## Features

- **Fully Responsive** - Mobile-first design, works on all screen sizes
- **Bilingual** - English & Hindi (Devanagari) with instant switching
- **Dark/Light Mode** - System preference detection + manual toggle
- **15 Modules Showcase** - All app modules presented with interactive cards
- **Class Selection** - CBSE Classes 9-12 with chapter breakdown
- **Interactive Demo** - Virtual lab practical simulations with step-by-step guides
- **Quiz System** - Working MCQ quiz with scoring and feedback
- **Focus Timer** - Pomodoro-style timer with progress tracking
- **Progress Dashboard** - Visual progress rings, study path, recent activity
- **Accessible** - WCAG AA compliant, keyboard navigation, screen reader support
- **SEO Ready** - Meta tags, Open Graph, semantic HTML

## Tech Stack

- **HTML5** - Semantic markup, accessibility features
- **CSS Custom Properties** - Design tokens matching Flutter app's LabColors
- **Vanilla JavaScript (ES Modules)** - No framework dependencies
- **Sora Font** - Variable font via Google Fonts (matches Flutter app)
- **Inter Font** - Body text via Google Fonts

## Design Tokens (from Flutter App)

```css
--color-primary: #117A72;        /* Teal primary */
--color-primary-soft: #E3F3F0;   /* Light teal background */
--color-secondary: #2872A6;      /* Blue secondary */
--color-success: #17835D;        /* Green success */
--color-danger: #B42338;         /* Red danger */
--color-warning: #CA7A1B;        /* Amber warning */
--color-amber: #9B5A18;          /* Amber accent */
--color-background: #F3F7F6;     /* Light background */
--color-surface: #FFFFFF;        /* Card surface */
--color-night: #102B35;          /* Dark background */
--color-ink: #142D34;            /* Primary text */
--color-muted: #63777B;          /* Secondary text */
--color-line: rgba(20,45,52,0.08); /* Borders */
```

### Class Accent Colors
- Class 9: `#168C80` (Teal)
- Class 10: `#2872A6` (Blue)
- Class 11: `#9B5A18` (Amber)
- Class 12: `#B42338` (Red)

## Project Structure

```
web/
├── index.html                 # Main HTML file
├── assets/
│   ├── css/
│   │   └── main.css          # All styles (design tokens, components, layouts)
│   ├── js/
│   │   ├── main.js           # Main application entry point
│   │   └── data/
│   │       └── config.js     # Configuration, constants, i18n strings
│   └── images/
│       ├── favicon.svg
│       └── og-image.svg      # Open Graph image (convert to PNG for production)
└── README.md
```

## Getting Started

### Local Development

```bash
# Serve locally (any static server)
npx serve web
# or
python -m http.server 8000 -d web
# or
php -S localhost:8000 -t web
```

Then open `http://localhost:8000`

### Production Deployment

Deploy the `web/` folder to any static hosting:
- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront
- Apache/Nginx

## Key Components

### 1. Navigation (`header.nav`)
- Responsive with mobile hamburger menu
- Language toggle (EN/हि)
- Theme toggle (Light/Dark)
- Active section highlighting on scroll

### 2. Hero Section (`section.hero`)
- Animated statistics counters
- Device mockup with animated SVG
- Dual CTA buttons

### 3. Features Grid (`section.features`)
- 15 module cards rendered from config
- Hover animations
- Tag badges

### 4. Class Selector (`section.classes`)
- Board tabs (CBSE + 6 coming soon)
- Class cards with stats
- Chapter list preview
- Explore buttons

### 5. Interactive Demo (`section.demo`)
- Searchable practical list
- Class/Chapter filters
- Step-by-step practical guide viewer
- Chemical cards with roles
- Safety precautions
- Reaction equations
- Simulation/Quiz action buttons

### 6. Dashboard Preview (`section.dashboard-preview`)
- Study path (5 steps)
- Progress ring (65% animated)
- Recent activity list
- Focus timer (25 min Pomodoro)

### 7. About Section (`section.about`)
- 6 feature cards with icons
- Source verification, offline, bilingual, AI tutor, lab prep, exam focus

### 8. CTA Section (`section.cta`)
- Gradient card with phone mockup
- Download + GitHub buttons

### 9. Footer (`footer.footer`)
- Brand + social links
- 4-column navigation
- Copyright + disclaimer

### 10. Modals
- Practical guide modal (full guide)
- Quiz modal (5 questions, instant feedback, results)

## Internationalization

All user-facing strings in `config.js` under `CONFIG.i18n.en` and `CONFIG.i18n.hi`.

Keys use dot notation: `hero.title`, `demo.filterClass`, etc.

Apply with `data-i18n="key.path"` attribute on any element.

## Adding Content

### New Practical
Add to `CONFIG.practicals` in `config.js`:
```javascript
{
  id: 'unique-id',
  title: { en: 'English Title', hi: 'हिंदी शीर्षक' },
  description: { en: 'Description', hi: 'विवरण' },
  class: 10,
  chapter: 'Chapter Name',
  chapterId: 'ch2',
  topic: 'Topic Name',
  topicId: 'topic-id',
  icon: '🧪',
  color: '#117A72',
  duration: 15,
  difficulty: 'easy', // easy|medium|hard
  chemicals: ['Chem1', 'Chem2'],
  steps: 8,
  tags: ['Tag1', 'Tag2']
}
```

### New Quiz Question
Add to `CONFIG.quizQuestions` in `config.js`:
```javascript
{
  id: 'q6',
  question: { en: 'Question?', hi: 'प्रश्न?' },
  options: {
    en: ['A', 'B', 'C', 'D'],
    hi: ['क', 'ख', 'ग', 'घ']
  },
  correct: 1, // 0-based index
  explanation: { en: 'Explanation', hi: 'व्याख्या' },
  topic: 'Topic Name',
  difficulty: 'medium'
}
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari 14+, Chrome for Android 90+)

## Performance

- No build step required
- ES Modules for code splitting
- CSS custom properties for theming
- IntersectionObserver for scroll animations
- Debounced search/throttled scroll handlers
- ~50KB CSS (gzipped ~8KB)
- ~30KB JS (gzipped ~9KB)

## Accessibility

- Semantic HTML5 elements
- ARIA labels, roles, states
- Focus management in modals
- Keyboard navigation (Tab, Enter, Escape)
- Skip link
- Reduced motion support
- Color contrast ratios (WCAG AA)
- Screen reader announcements for toasts/quiz

## License

Part of the Virtual Chemistry Lab project. See main project LICENSE.