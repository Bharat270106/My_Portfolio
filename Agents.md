# Agents.md — Repository Guide for Coding Agents

This file defines the architecture, commands, invariants, and verification rules for AI agents working in `/home/bharat/.gemini/antigravity/scratch/spatial-ui-portfolio`.

---

## 1. Project Overview

- **Project:** Bharat Patel — Spatial UI Developer Portfolio (`bharat-patel-portfolio`)
- **Stack:** React `19.3.1`, TypeScript `7.1.2` (`strict: true`), Vite `8.4.4`, Tailwind CSS `4.3.5`, Motion `15.0.3`, Lucide React `1.94.0`
- **Hosting:** Vercel (`vercel.json` → `dist/`), auto-deployed from GitHub `Bharat270106/My_Portfolio` (`main`)
- **Live URL:** https://bharat-patel-portfolio.vercel.app

---

## 2. Documentation Index

Read the relevant spec in `docs/` before making structural or product changes:
- [docs/PKD.md](docs/PKD.md) — Product requirements, personas, and scope
- [docs/System_Design.md](docs/System_Design.md) — Runtime flows, audio deck mechanics, PDF pipeline, and state ownership
- [docs/Architecture.md](docs/Architecture.md) — Directory layout, component diagram, and CSS design tokens
- [docs/Database.md](docs/Database.md) — Static TypeScript data schemas and `public/` binary asset catalog
- [docs/Security.md](docs/Security.md) — Security controls, secret hygiene, and CSP/header guidance
- [docs/Code_Style.md](docs/Code_Style.md) — TypeScript, React, Tailwind, and accessibility conventions
- [docs/Testing.md](docs/Testing.md) — Build gates, PDF checks, and browser verification matrix

---

## 3. Essential Commands

```bash
# Development server
npm run dev

# Typecheck + production build (REQUIRED after edits)
npm run build

# Preview production build locally
npm run preview -- --port 4173 --host 127.0.0.1

# Recompile ATS 1-page PDF resume from HTML source
google-chrome --headless=new --disable-gpu --no-sandbox --no-pdf-header-footer \
  --print-to-pdf=public/Bharat_Patel_Resume.pdf \
  file://$(pwd)/resume/Bharat_Patel_Resume.html

# Verify PDF page count & text extraction
pdfinfo public/Bharat_Patel_Resume.pdf | grep -E "Pages|Page size"
pdftotext public/Bharat_Patel_Resume.pdf -
```

---

## 4. Non-Negotiable Invariants

1. **Single Source of Truth & Resume Sync:**
   - Contact info and social links live in `src/data/portfolioData.ts` (`PROFILE`) and are imported by `src/data/resumeData.ts`.
   - Any update to resume content must update **both** `src/data/resumeData.ts` and `resume/Bharat_Patel_Resume.html`, followed by regenerating `public/Bharat_Patel_Resume.pdf` and confirming `Pages: 1`.
2. **Truthful Portfolio Content:**
   - Never fabricate internships, metrics, LeetCode counts, or unshipped project claims.
   - Keep `intern` / `internship` wording out of the portfolio and resume (use `AI/ML & Software Engineer` / `Software Engineering`).
3. **Retro Audio Deck Hardware Contract (`RetroMusicPlayer.tsx` + `useAmbientSynth.ts`):**
   - Deck starts powered off (`isPowered = false`).
   - `[data-testid="retro-cord"]` toggles system power (`isPowered`). Playback and track selection remain disabled while powered off (except `Navbar`'s `toggleFromNavbar()` shortcut, which connects power and plays).
   - `[data-testid="pickarm-toggle"]` controls Play/Pause when powered on, animating the tonearm and `.animate-vinyl` circular rotation alongside the active track's cover art (`/covers/*.jpg`).
   - Every track in `AMBIENT_TRACKS` must have matching `/audio/*.mp3` and `/covers/*.jpg` files in `public/`.
4. **Accessibility & Reduced Motion:**
   - Preserve `<MotionConfig reducedMotion="user">`, `useReducedMotion()`, and `@media (prefers-reduced-motion: reduce)`.
   - Preserve native `<dialog>` `showModal()`, `Escape`/backdrop close, and focus restoration in `ResumeModal.tsx`.
5. **Git & Secret Safety:**
   - Never commit `.env*`, `.vercel/`, `dist/`, or `node_modules/`.
   - Always check `git status` before committing and run `npm run build` after the final edit.
