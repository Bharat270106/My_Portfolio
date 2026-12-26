# Code Style & Engineering Conventions

## 1. TypeScript Rules (`tsconfig.json`)

All source files under `src/` must compile cleanly under strict TypeScript settings:
- `"target": "ES2022"` with `"moduleResolution": "bundler"` and `"jsx": "react-jsx"`.
- `"strict": true`
- `"noUnusedLocals": true`
- `"noUnusedParameters": true`
- `"noFallthroughCasesInSwitch": true`
- Use `import type` for type-only imports (`import type { SVGProps } from 'react'`).
- Use `satisfies` when exporting structured data constants (`PROFILE.links satisfies ProfileLink[]`, `RESUME_DATA.projects satisfies ResumeProject[]`) so literal shapes are preserved while enforcing contract types.

---

## 2. React Component & Hook Conventions

- **Named Exports:** Components use named PascalCase function exports (`export function RetroMusicPlayer(...)`), with explicit `interface <Name>Props`.
- **Single-Purpose Modules:**
  - UI presentation lives in `src/components/`.
  - Stateful media/browser side effects live in `src/hooks/` (`useAmbientSynth.ts`) with full `useEffect` listener & resource cleanup on unmount.
  - Static content lives in `src/data/` (`portfolioData.ts`, `resumeData.ts`).
- **Avoid Stale Closures in DOM Listeners:** Mirror mutable runtime values (`isPoweredRef`, `isPlayingRef`, `trackIndexRef`, `volumeRef`) alongside React state when registering long-lived `HTMLAudioElement` or `window` listeners.
- **Native Elements Over Div Buttons:** Interactive controls must be native `<button type="button">`, `<a href="...">`, `<input type="range">`, or `<dialog>`—never clickable `<div>`s.

---

## 3. Styling & UI Conventions (`src/index.css` + Tailwind v4)

- **Palette & Fonts:**
  - Canvas `#0C0C0C`, primary text `#F5F5F7`, muted text `zinc-300`/`zinc-400`.
  - Accents: `sky-400`, `amber-300`, `indigo-400`, `emerald-400`.
  - Typography classes: `font-display` (`Kanit`), `font-sans` (`Inter`), `font-mono` (`JetBrains Mono`).
- **Reusable Spatial Classes:** Use `.spatial-grid`, `.spatial-card`, `.hero-gradient-text`, and `.glow-cta` from `src/index.css` rather than duplicating glassmorphism gradients inline.
- **Responsive Design:** Build mobile-first (`375px` width with zero horizontal overflow) and enhance layout via `sm:`, `md:`, and `lg:` breakpoints.

---

## 4. Motion & Accessibility Standards

- Wrap the app in `<MotionConfig reducedMotion="user">` (`src/App.tsx`).
- Use `useReducedMotion()` in animated components (`RetroMusicPlayer.tsx`, `ResumeModal.tsx`) to disable spring travel or continuous motion when reduced motion is preferred, and mirror continuous CSS animations inside `@media (prefers-reduced-motion: reduce)`.
- Prefer GPU-composited transforms (`x`, `y`, `scale`, `rotate`, `translate3d`) and `opacity`.
- Provide descriptive `aria-label` attributes on icon-only buttons, sliders, and SVG controls (`pickarm-toggle`, `retro-cord`, `Previous song`, `Next song`).

---

## 5. Content & Resume Synchronization

- Never hardcode duplicate contact strings across components; import `PROFILE` from `src/data/portfolioData.ts` and `RESUME_DATA` from `src/data/resumeData.ts`.
- Whenever resume details change, update **both** `src/data/resumeData.ts` and `resume/Bharat_Patel_Resume.html`, then recompile `public/Bharat_Patel_Resume.pdf`.
