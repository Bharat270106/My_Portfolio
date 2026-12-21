# Bharat Patel — AI/ML & Software Development Portfolio

An interactive, dark-canvas (`#0C0C0C`) developer portfolio built for **Bharat Patel** (6th Semester B.Tech CSE, Parul University), inspired by the **Jack-3D** spatial aesthetic with a transparent floating 3D avatar, magnetic pointer-follow hover, kinetic marquee, sticky-stacking lab cards, and a built-in Web Audio focus synth.

**Live Demo:** https://bharat-patel-portfolio.vercel.app

![Portfolio Hero Preview](docs/preview.png)

## Highlights

- **Magnetic 3D Avatar Hero** (`src/components/HeroSection.tsx`): Borderless transparent PNG cutout (`public/avatar.png`) layered in front of the edge-to-edge **Kanit** gradient headline with pointer-driven `translate3d` hover and `prefers-reduced-motion` support.
- **Kinetic Dual-Track Marquee** (`src/components/KineticMarquee.tsx`): Opposing horizontal marquees highlighting problem solving, PyTorch, nanoGPT, and music-fueled focus.
- **Music & Flow State Synth** (`src/components/AboutMusicBento.tsx`, `src/hooks/useAmbientSynth.ts`): Zero-dependency Web Audio API ambient chord generator (`Late Night Coding`, `Transformer Study`, `DSA Focus Mode`) with animated equalizer bars, track switching, volume slider, and navbar sync.
- **AI/ML & SWE Tech Stack** (`src/components/TechStackSection.tsx`): Curated skill pillars covering AI/ML & Deep Learning, Software Engineering, Frontend & Spatial UI, and CS Fundamentals.
- **Labs & Deep Dives** (`src/components/LabsShowcase.tsx`): Sticky-stacking showcase featuring an interactive 5-stage **nanoGPT** pipeline explorer (Andrej Karpathy curriculum), **LeetCode** problem-solving workflow, and build roadmap.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation:** Motion (`motion/react`)
- **Icons:** Lucide React + custom SVG brand icons
- **Audio:** Web Audio API (`AudioContext`, oscillators, low-pass filter)
- **Hosting:** Vercel (`vercel.json`)

## Project Structure

```text
├── docs/
│   └── preview.png
├── public/
│   ├── avatar.jpg
│   └── avatar.png
├── src/
│   ├── components/
│   │   ├── AboutMusicBento.tsx
│   │   ├── BrandIcons.tsx
│   │   ├── ContactSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── KineticMarquee.tsx
│   │   ├── LabsShowcase.tsx
│   │   ├── Navbar.tsx
│   │   └── TechStackSection.tsx
│   ├── data/
│   │   └── portfolioData.ts
│   ├── hooks/
│   │   └── useAmbientSynth.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deployment

Configured for Vercel via `vercel.json` (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`):

```bash
vercel --prod
```

## Connect

- **GitHub:** https://github.com/Bharat270106
- **LinkedIn:** https://www.linkedin.com/in/bharat-patel-9002aa31a/
- **LeetCode:** https://leetcode.com/u/Bharat_02701/
- **Email:** bharat.patel270609@gmail.com
