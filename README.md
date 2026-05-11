# KS Budget Friendly Event Management Decoration

Modern, premium-looking, fully responsive event management and decoration website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Live Brand Positioning

**Premium experience at affordable pricing** for:

- Haldi
- Mehendi
- Engagement
- Wedding
- Birthday
- Naming Ceremony
- Anniversary
- Corporate Events
- Welcome Decor

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- Reusable UI components

## Key Features

- Cinematic hero section with elegant call-to-actions
- About section with business stats
- Service cards with premium visuals
- Filterable gallery with accessible lightbox
- Package pricing cards (Basic / Premium / Royal)
- Why choose us feature grid
- Testimonial slider with micro-interactions
- Process timeline
- Validated contact form
- Floating WhatsApp CTA
- Sticky responsive navbar
- Dark/light theme toggle
- SEO metadata + LocalBusiness JSON-LD

## Brand Colors

- Primary: `#0B1F5C`
- Accent: `#D4A017`
- Secondary: `#C2185B`
- Background: warm ivory/cream

## Business Contact

- Name: **Kalyani Borse**
- Phone: **8482888104**

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Start development server

```bash
npm run dev
```

The dev server listens on **port 3000** by default. Open [http://localhost:3000](http://localhost:3000) and the gallery at [http://localhost:3000/gallery](http://localhost:3000/gallery).

**Windows quick start:** double-click `start-local.bat` in the project folder. It installs dependencies if needed, then runs `npm run dev`. Keep that window open while you use the site.

### If the browser shows `ERR_CONNECTION_REFUSED`

That means **no server is running** on that port (it is not a bug in the `/gallery` page). Start the dev server as above, or run `npm run dev` in a terminal and wait until you see **“Ready”**. If port 3000 is taken, Next will suggest another port in the terminal—use that URL instead.

**Access from another device on your Wi‑Fi:** `npm run dev:lan` then open `http://YOUR_PC_IP:3000` on the other device.

## Available Scripts

- `npm run dev` - Run development server on port 3000
- `npm run dev:lan` - Dev server on port 3000, bound to all interfaces (for phone/tablet on same network)
- `npm run build` - Build for production
- `npm run start` - Run production build
- `npm run lint` - Run lint checks

## Project Structure

```text
src/
  app/
    about/
    contact/
    gallery/
    packages/
    services/
    globals.css
    layout.tsx
    page.tsx
  components/
    home/
    layout/
    ui/
    sections.tsx
  data/
  lib/
```

## Deployment

### Deploy on Vercel (recommended)

1. Push code to GitHub
2. Import repository in [Vercel](https://vercel.com/)
3. Keep default Next.js settings
4. Deploy

### Manual Production Run

```bash
npm run build
npm run start
```

## Notes

- Uses Unsplash placeholder images for premium event visuals.
- Replace placeholders with your original portfolio photos before launch.
- You can add backend integration later for inquiry submissions (email/CRM/WhatsApp API).

