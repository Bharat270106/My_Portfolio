# Architecture — Spatial UI Portfolio

## 1. Tech Stack

| Layer | Technology | Version | Role |
| --- | --- | --- | --- |
| **UI Framework** | React + React DOM | `19.3.1` | Component rendering & hooks |
| **Language** | TypeScript | `7.1.2` | Strict static typing (`strict: true`) |
| **Bundler** | Vite + `@vitejs/plugin-react` | `8.4.4` / `6.3.1` | Dev server & production build |
| **Styling** | Tailwind CSS (`@tailwindcss/vite`) | `4.3.5` | Utility styling + `@theme` font tokens |
| **Animation** | Motion (`motion/react`) | `15.0.3` | Spring physics, `AnimatePresence`, scroll reveals |
| **Icons** | `lucide-react` + custom SVGs | `1.94.0` | UI icons + `GitHubIcon` / `LinkedInIcon` |
| **Hosting** | Vercel (`vercel.json`) | — | Static CDN deployment |

---

## 2. Repository Structure

```text
spatial-ui-portfolio/
├── Agents.md                       # AI agent operating guide & invariants
├── index.html                      # Entry HTML, Google Fonts (Inter, Kanit, JetBrains Mono)
├── package.json                    # Scripts (dev, build, preview) & dependencies
├── tsconfig.json                   # Strict TS config (ES2022, bundler resolution)
├── vercel.json                     # Vite framework & dist output config
├── vite.config.ts                  # React + Tailwind v4 Vite plugins
├── docs/                           # Architecture, PKD, security, style & testing docs
│   ├── preview.png                 # Portfolio screenshot
│   ├── PKD.md
│   ├── System_Design.md
│   ├── Architecture.md
│   ├── Database.md
│   ├── Security.md
│   ├── Code_Style.md
│   └── Testing.md
├── public/                         # Static assets copied verbatim to dist/
│   ├── avatar.png                  # Transparent 3D portrait cutout
│   ├── Bharat_Patel_Resume.pdf     # Compiled 1-page A4 ATS resume
│   ├── audio/                      # 5 MP3 tracks (alfaaz, bairan, oh-sahib, samandar, theekh-hu-mei)
│   └── covers/                     # 5 square JPEG cover arts mapped 1:1 to tracks
├── resume/
│   └── Bharat_Patel_Resume.html    # Editable HTML/print-CSS source for PDF generation
└── src/
    ├── main.tsx                    # React root mount
    ├── App.tsx                     # MotionConfig wrapper, section composition, lifted state
    ├── index.css                   # Theme tokens, spatial utilities, marquee & vinyl keyframes
    ├── vite-env.d.ts               # Vite client types
    ├── data/
    │   ├── portfolioData.ts        # Profile, marquee rows, skill groups, nanoGPT stages, tracks
    │   └── resumeData.ts           # Structured resume content referencing PROFILE
    ├── hooks/
    │   └── useAmbientSynth.ts      # HTMLAudioElement playlist, power cord & pickarm state hook
    └── components/
        ├── Navbar.tsx              # Fixed blurred header with section links, Resume & Music toggles
        ├── HeroSection.tsx         # Magnetic 3D avatar hero + headline + primary CTAs
        ├── KineticMarquee.tsx      # Dual opposing horizontal marquees
        ├── AboutMusicBento.tsx     # 01 / About bio cards, RetroMusicPlayer & LeetCode card
        ├── RetroMusicPlayer.tsx    # Responsive turntable, cover-art disc, pickarm & power cord
        ├── TechStackSection.tsx    # 02 / Technical Toolkit 2×2 grid
        ├── LabsShowcase.tsx        # 03 / Sticky-stacking nanoGPT, DSA & Build Roadmap cards
        ├── ResumeSection.tsx       # 04 / On-page credentials card & PDF/Preview actions
        ├── ResumeModal.tsx         # Native <dialog> ATS resume preview modal
        ├── ContactSection.tsx      # 05 / Footer contact CTA & social links
        └── BrandIcons.tsx          # Inline SVG brand icons
```

---

## 3. Component & Data Architecture

```mermaid
flowchart TD
    Main["main.tsx"] --> App["App.tsx (MotionConfig + State)"]
    DataP["src/data/portfolioData.ts"] --> Hero["HeroSection.tsx"]
    DataP --> Marquee["KineticMarquee.tsx"]
    DataP --> About["AboutMusicBento.tsx"]
    DataP --> Tech["TechStackSection.tsx"]
    DataP --> Labs["LabsShowcase.tsx"]
    DataP --> Contact["ContactSection.tsx"]
    DataP --> Hook["hooks/useAmbientSynth.ts"]
    DataP --> DataR["src/data/resumeData.ts"]

    DataR --> RSec["ResumeSection.tsx"]
    DataR --> RMod["ResumeModal.tsx"]

    App --> Hook
    App --> Nav["Navbar.tsx"]
    App --> Hero
    App --> Marquee
    App --> About
    App --> Tech
    App --> Labs
    App --> RSec
    App --> Contact
    App --> RMod

    About --> Retro["RetroMusicPlayer.tsx"]
    Hook --> Audio["HTMLAudioElement (/audio/*.mp3)"]
    Retro --> Covers["/covers/*.jpg"]
    RMod --> Pdf["/Bharat_Patel_Resume.pdf"]
    RSec --> Pdf
```

---

## 4. Visual & Styling Architecture (`src/index.css`)

- **Canvas & Typography:** Fixed dark canvas `#0C0C0C`, foreground `#F5F5F7`, display typography `Kanit`, body `Inter`, technical labels/code `JetBrains Mono`.
- **Spatial Surfaces:**
  - `.spatial-grid`: `28px × 28px` subtle radial dot matrix.
  - `.spatial-card`: Translucent diagonal glass gradient with `1px` white border, inset top highlight, and `backdrop-filter: blur(18px)`.
  - `.hero-gradient-text`: Metallic slate-to-ice-blue vertical text gradient (`#646973` → `#bbccd7`).
  - `.glow-cta`: Dual sky/amber ambient box-shadow highlight for primary actions.
- **Motion Primitives:**
  - CSS keyframe animations (`.animate-marquee-left`, `.animate-marquee-right`, `.animate-vinyl`) for continuous infinite loops, automatically paused or disabled under `@media (prefers-reduced-motion: reduce)`.
  - Motion physics springs for physical UI elements (pickarm tonearm pivot, power cord plug seating) and `whileInView` section entrances.
