# Shree Samaj Yog Kendra — Website

A premium, responsive yoga and wellness website for Shree Samaj Yog Kendra, built with vanilla HTML, CSS, and JavaScript. Inspired by the elegant aesthetic of Avata Wellness.

## 🌟 Features

- **8 Pages**: Home, About Us, Yoga Programs, Retreats & Events, Gallery, Blog, Blog Detail, Contact Us
- **Design System**: Forest Green (#344E41), Sage (#6B8066), Warm Beige (#E8DFC9), Ivory (#F8F6EF), Earth Brown (#8B7258)
- **Typography**: Playfair Display (headings), Poppins (body)
- **Fully Responsive**: Breakpoints at 1440px, 1280px, 1100px, 1023px, 767px, 380px
- **WhatsApp Integration**: All enquiry buttons generate contextual prefilled messages
- **Google Maps**: Embedded in footer on every page + Contact page
- **Gallery**: Category filtering + accessible lightbox (keyboard, touch, focus trap)
- **Blog**: Search, category filters, featured article, related posts
- **Contact Form**: Client-side validation with WhatsApp summary link
- **Animations**: Scroll reveal, hover effects, counter animations, reduced-motion support
- **SEO Ready**: Semantic HTML, meta tags, Open Graph, sitemap.xml, robots.txt

## 🛠 Technologies

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, clamp(), animations
- **Vanilla JavaScript (ES6+)** — No frameworks, no dependencies
- **Google Fonts** — Playfair Display, Poppins
- **SVG Icons** — Inline, no icon fonts

## 📁 Folder Structure

```
Shree Samaj Yog Kendra/
├── index.html                    # Homepage
├── pages/
│   ├── about.html               # About Us
│   ├── yoga-programs.html       # Yoga Programs
│   ├── retreats.html            # Retreats & Events
│   ├── gallery.html             # Gallery
│   ├── blog.html                # Blog listing
│   ├── blog-detail.html         # Article detail
│   └── contact.html             # Contact Us
├── assets/
│   ├── images/                  # All illustrations (SVG)
│   └── icons/
│       └── favicon.svg
├── css/
│   ├── style.css                # Core styles + design system
│   ├── animations.css           # Animations & reduced-motion
│   └── responsive.css           # All breakpoints
├── js/
│   ├── config.js                # Site configuration (edit this!)
│   ├── data.js                  # Content data (programs, retreats, blog, etc.)
│   ├── components.js            # Shared header/footer/WhatsApp button
│   ├── main.js                  # Navigation, cards, forms, sliders
│   ├── blog.js                  # Blog search, filters, detail rendering
│   └── gallery.js               # Gallery filters + lightbox
├── vercel.json                  # Vercel deployment config
├── netlify.toml                 # Netlify deployment config
├── sitemap.xml                  # SEO sitemap
├── robots.txt                   # SEO robots
└── README.md                    # This file
```

## 🚀 Quick Start (Local Development)

```bash
# Option 1: VS Code Live Server (recommended)
# 1. Open folder in VS Code
# 2. Install "Live Server" extension
# 3. Right-click index.html → "Open with Live Server"

# Option 2: Python
cd "Shree Samaj Yog Kendra"
python -m http.server 8000
# Open http://localhost:8000

# Option 3: Node.js
cd "Shree Samaj Yog Kendra"
npx serve .
# Open shown URL

# Option 4: PHP
cd "Shree Samaj Yog Kendra"
php -S localhost:8000
# Open http://localhost:8000
```

## ✏️ How to Update Content

### 1. Contact Details, WhatsApp, Social Links, Hours, Maps
Edit `js/config.js`:

```javascript
window.SITE_CONFIG = {
  name: "Shree Samaj Yog Kendra",
  tagline: "Breathe · Balance · Belong",
  
  // WhatsApp (digits only, international format)
  whatsappNumber: "9779812345678",
  whatsappDefaultMessage: "Namaste! I would like to know more...",
  
  // Contact info
  phoneDisplay: "+977 1-XXXXXXX",
  phoneLink: "+9771XXXXXXX",  // same, no spaces
  email: "info@shreesamajyogkendra.com",
  address: "123 Yoga Marg, Thamel, Kathmandu, Nepal",
  
  // Opening hours
  hours: [
    { days: "Sunday – Friday", time: "6:00 AM – 8:00 PM" },
    { days: "Saturday", time: "7:00 AM – 6:00 PM" }
  ],
  
  // Google Maps Embed URL (from Google Maps → Share → Embed a map → copy src)
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18...",
  
  // Google Maps Directions URL (from Google Maps → Share → Send a link)
  mapDirectionsUrl: "https://goo.gl/maps/...",
  
  // Social media (empty string = hidden)
  social: {
    facebook: "https://facebook.com/shreesamajyogkendra",
    instagram: "https://instagram.com/shreesamajyogkendra",
    youtube: "https://youtube.com/@shreesamajyogkendra",
    tiktok: ""
  },
  
  announcement: "New batch starting Monday! Join us."
};
```

### 2. Programs, Retreats, Events, Blog Posts, Gallery
Edit `js/data.js`:

```javascript
window.SITE_DATA = {
  programs: [
    {
      id: "hatha",
      category: "foundational",
      level: "All levels",
      title: "Hatha Yoga",
      image: "assets/images/program-hatha.svg",
      short: "Brief description for cards",
      description: "Full description for detail page",
      benefits: ["Benefit 1", "Benefit 2", "Benefit 3"]
    }
    // ... more programs
  ],
  
  retreats: [
    {
      id: "himalayan-retreat",
      title: "Himalayan Yoga Retreat",
      image: "assets/images/retreat-himalaya.svg",
      location: "Pokhara, Nepal",
      duration: "7 days",
      dates: "Mar 15–21, 2027",
      price: "USD 850 (all inclusive)",
      summary: "Daily yoga, meditation, mountain walks..."
    }
  ],
  
  events: [
    {
      id: "pranayama-workshop",
      type: "Workshop",
      title: "Pranayama Foundations",
      image: "assets/images/event-workshop.svg",
      date: "15 Feb 2027",
      time: "10:00 – 13:00",
      location: "Shree Samaj Yog Kendra",
      summary: "Learn core breathing techniques..."
    }
  ],
  
  posts: [
    {
      slug: "benefits-of-daily-yoga",
      featured: true,
      title: "The Benefits of Daily Yoga",
      category: "Yoga Practice",
      date: "15 January 2027",
      readTime: "5 min read",
      image: "assets/images/blog-daily-yoga.svg",
      excerpt: "Even a short daily practice can change how you move...",
      body: [
        "Paragraph text...",
        { h: "Subheading" },
        "More paragraph text..."
      ]
    }
  ],
  
  gallery: [
    { src: "assets/images/gallery-01.svg", category: "yoga", caption: "Morning practice" }
  ],
  
  testimonials: [
    { quote: "Real student quote...", name: "Priya S.", detail: "Hatha Yoga student" }
  ]
};
```

### 3. Images
- Replace SVG files in `assets/images/` with your own photos/illustrations
- Keep filenames the same OR update the paths in `js/data.js`
- Recommended: 1200×800px for hero/card images, 1920×1080px for page heroes
- All images lazy-loaded automatically

## 🗺 Google Maps Configuration

1. Go to [Google Maps](https://maps.google.com)
2. Search for "Shree Samaj Yog Kendra" (or your actual location)
3. Click **Share** → **Embed a map** → **Copy HTML**
4. Extract the `src` URL from the iframe (starts with `https://www.google.com/maps/embed?pb=...`)
5. Paste into `js/config.js` → `mapEmbedUrl`
6. For directions link: Click **Share** → **Send a link** → copy URL → paste into `mapDirectionsUrl`

The map appears:
- In the footer on **every page** (column 5)
- On the **Contact Us** page (full-width section)
- If `mapEmbedUrl` is empty, shows a professional placeholder

## 🎨 Customizing Design

### Colors (in `css/style.css` :root)
```css
:root {
  --forest: #344E41;       /* Primary dark */
  --forest-deep: #26392F;  /* Darker variant */
  --sage: #6B8066;         /* Primary accent */
  --sage-light: #A3AF9C;   /* Lighter accent */
  --beige: #E8DFC9;        /* Warm background */
  --ivory: #F8F6EF;        /* Light background */
  --earth: #8B7258;        /* Warm accent */
  --text: #292D29;         /* Body text */
  --muted: #5E635C;        /* Secondary text */
  --whatsapp: #1F9D55;     /* WhatsApp green */
  --error: #A4362B;        /* Error red */
}
```

### Spacing & Sizing
```css
:root {
  --container: 1240px;           /* Max content width */
  --gutter: clamp(16px, 4vw, 40px);  /* Page padding */
  --section: clamp(72px, 10vw, 128px); /* Section vertical padding */
  --radius: 18px;                /* Standard border radius */
  --radius-lg: 28px;             /* Large border radius */
  --header-h: 84px;              /* Header height */
}
```

## 📦 Deployment

### Vercel (Recommended)
1. Push to GitHub/GitLab/Bitbucket
2. Import project in [Vercel Dashboard](https://vercel.com/dashboard)
3. Framework Preset: **Other**
4. Root Directory: `Shree Samaj Yog Kendra` (or wherever index.html is)
5. Build Command: *leave empty*
6. Output Directory: *leave empty* (or `.`)
7. Deploy!

The `vercel.json` handles:
- Clean URLs (no `.html` extension needed)
- Static asset caching
- Security headers

### Netlify
1. Connect repository in [Netlify Dashboard](https://app.netlify.com)
2. Build Command: *leave empty*
3. Publish Directory: `Shree Samaj Yog Kendra`
4. Deploy!

The `netlify.toml` handles the same features.

### Traditional Hosting (cPanel, FTP, etc.)
Upload the entire `Shree Samaj Yog Kendra` folder contents to your `public_html` or `www` directory.

### GitHub Pages
1. Enable GitHub Pages in repository settings
2. Source: Deploy from branch → `main` → `/ (root)` or `/docs`
3. If using subfolder, move contents to root or `docs/`

## ✅ Pre-Deployment Checklist

- [ ] Update all `[PLACEHOLDER]` values in `js/config.js`
- [ ] Update all `[PLACEHOLDER]` values in `js/data.js` (programs, retreats, events, blog, testimonials)
- [ ] Replace placeholder images in `assets/images/` with real photos
- [ ] Add Google Maps embed URL to `js/config.js`
- [ ] Add Google Maps directions URL to `js/config.js`
- [ ] Test WhatsApp number works (try clicking a button)
- [ ] Test contact form validation
- [ ] Test gallery filters and lightbox
- [ ] Test blog search and category filters
- [ ] Test mobile menu on real device
- [ ] Verify all 8 pages load without console errors
- [ ] Update `sitemap.xml` with your actual domain
- [ ] Update `robots.txt` with your actual domain

## 🔍 SEO Notes

- Each page has unique `<title>`, meta description, Open Graph tags
- Semantic HTML5: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`
- Heading hierarchy: h1 → h2 → h3
- Images have descriptive `alt` attributes
- `sitemap.xml` and `robots.txt` included
- Fast loading: no build step, minimal JS, optimized SVGs, lazy-loading

## ♿ Accessibility

- Skip-to-content link
- ARIA labels on interactive elements
- Focus-visible outlines
- Reduced-motion support (`prefers-reduced-motion`)
- Keyboard navigation for all components
- Sufficient color contrast (WCAG AA)
- Screen-reader friendly (live regions for dynamic content)

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari (iOS 14+)
- Chrome for Android

## 📄 License

Proprietary — All rights reserved by Shree Samaj Yog Kendra.

## 🤝 Support

For technical questions about this website, contact the developer.
For yoga enquiries, use the WhatsApp buttons on the website.