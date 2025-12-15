# Catering Nusantara - Landing Page

Modern, conversion-focused landing page for a catering business built with Next.js 15, TypeScript, and Tailwind CSS.

## 🎯 Project Overview

A high-converting landing page designed specifically for UMKM (small-medium business) catering services targeting:
- Small-medium offices
- Daily events (arisan, tasyakuran, meetings)
- Price-sensitive, low-to-middle market customers

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel-ready (static export)

## 📁 Project Structure

```
web-store/
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Main landing page
│   └── globals.css         # Global styles
├── components/
│   ├── Hero.tsx            # Hero section with main CTA
│   ├── SocialProof.tsx     # Testimonials & trust signals
│   ├── MenuPackages.tsx    # Pricing packages
│   ├── WhyUs.tsx           # Benefits section
│   ├── HowItWorks.tsx      # 3-step process
│   ├── CTA.tsx             # Strong CTA + sticky mobile button
│   └── Footer.tsx          # Contact info & service area
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
└── next.config.ts
```

## 🎨 Design Features

- **Mobile-First**: Optimized for mobile users (majority traffic)
- **WhatsApp-First**: Direct conversion path to WhatsApp
- **Sticky CTA**: Always-visible WhatsApp button on mobile
- **Warm Color Palette**: Orange/yellow tones for appetizing feel
- **Clear Hierarchy**: Easy to scan in 5 seconds

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Development

Open [http://localhost:3000](http://localhost:3000) in your browser to see the landing page.

## ⚙️ Configuration

### WhatsApp Number
Update the WhatsApp number in these components:
- `components/Hero.tsx`
- `components/MenuPackages.tsx`
- `components/WhyUs.tsx`
- `components/HowItWorks.tsx`
- `components/CTA.tsx`
- `components/Footer.tsx`

Replace `6281234567890` with your actual WhatsApp business number.

### SEO Metadata
Update metadata in `app/layout.tsx`:
- Title
- Description
- Keywords
- Area/city information

### Service Area
Update service areas in `components/Footer.tsx` to match your delivery zones.

## 🎯 Conversion Optimization

### Why This Layout Works:
1. **Immediate Value Proposition**: Hero section shows benefit in 3 seconds
2. **Early Social Proof**: Trust signals right after hero to reduce skepticism
3. **Transparent Pricing**: Shows prices upfront (key for price-sensitive market)
4. **Zero-Friction Conversion**: One-tap WhatsApp = instant conversion
5. **Sticky Mobile CTA**: Always accessible on mobile devices
6. **Step-by-Step Process**: Reduces anxiety with simple 3-step flow

### WhatsApp-First Strategy:
- ✅ Builds trust through personal conversation
- ✅ Allows custom requests naturally
- ✅ Low commitment (vs. traditional forms)
- ✅ Familiar interface for Indonesian market
- ✅ Instant response expected

## 📱 Key Sections

1. **Hero** - Strong headline, value prop, dual CTAs
2. **Social Proof** - Metrics, testimonials, trust badges
3. **Menu Packages** - 4 pricing tiers with clear benefits
4. **Why Us** - 6 pain-point-focused benefits
5. **How It Works** - Simple 3-step process
6. **CTA** - Strong final push with urgency
7. **Footer** - Contact info, service area, operating hours

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Static Export
The project is configured for static export (`output: 'export'` in `next.config.ts`), making it compatible with any static hosting service.

## 📈 Performance Features

- Static site generation for fast load times
- Optimized images (placeholder system)
- Minimal JavaScript for fast interactivity
- Mobile-optimized with large tap targets
- Proper semantic HTML for SEO

## 🎨 Customization

### Colors
Modify the color palette in `tailwind.config.ts`:
- Primary colors (orange shades)
- Warm colors (yellow shades)

### Content
All content is in Indonesian (Bahasa Indonesia) and can be edited directly in component files.

### Images
Replace placeholder images in:
- `components/Hero.tsx` - Main food image

## 📄 License

This is a custom project for UMKM catering business.

## 🤝 Support

For questions or support, contact through WhatsApp.

---

Built with ❤️ for Indonesian UMKM
