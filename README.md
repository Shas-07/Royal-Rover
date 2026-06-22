# Royal Rover — Premium Web3 Website

A world-class decentralized finance ecosystem website built with Next.js 15, featuring premium animations, 3D visuals, and content extracted from the official Royal Rover theory document.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — UI animations
- **GSAP + ScrollTrigger** — scroll-triggered interactions
- **Lenis** — smooth scrolling
- **Three.js + React Three Fiber** — 3D crown & globe
- **Shadcn UI** — accordion, button components
- **Lucide Icons**

## Brand Colors

| Color | Hex |
|-------|-----|
| Royal Purple | `#6E00FF` |
| Gold | `#FFD700` |
| Deep Black | `#070707` |
| Neon Violet | `#B026FF` |

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repository to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — no configuration needed
4. Deploy

Or use the CLI:

```bash
npx vercel
```

## Project Structure

```
app/                  # Next.js App Router (layout, page, globals)
components/
  effects/            # Particles, MouseGlow, BlockchainBackground
  layout/             # Navbar, Footer, LoadingScreen
  providers/          # Lenis smooth scroll
  sections/           # All page sections (Hero, About, Rewards, etc.)
  shared/             # SectionHeader
  three/              # Crown3D
  ui/                 # Shadcn button, accordion
hooks/                # useScrollProgress, useMediaQuery
lib/                  # constants (PDF content), seo, utils
public/               # logo.png
```

## Sections (from PDF)

| Section | PDF Source |
|---------|-----------|
| About | Vision, Mission, Core Values |
| Global Challenges | Economic challenges + Solution |
| What is DeFi | DeFi education |
| Why BSC | Binance Smart Chain advantages |
| Ecosystem | Network map |
| How to Start | Wallet setup + participation steps |
| Working Flow | 2-Matrix binary structure |
| Rewards | Ranks, bonus, referral, level, royalty |
| Roadmap | Q1 2025 – Q3 2026+ phases |
| Community | Global participation |
| FAQ | Common questions |

## Performance

- Dynamic imports for Three.js components
- Image optimization via Next.js Image
- Code splitting per section
- SEO metadata + Open Graph + JSON-LD structured data

## License

Private — Royal Rover
