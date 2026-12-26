# System Design — Spatial UI Portfolio

This document describes the runtime behavior, media streaming mechanics, state orchestration, and deployment lifecycle of **Bharat Patel's Portfolio**.

---

## 1. System Context

The application is a **pure client-side Single Page Application (SPA)** served over Vercel's Edge Network. There is no application backend, database server, or user session store; all interactive features execute directly inside the user's browser.

```text
[User Browser]
   ├── Static Assets (/index.html, /assets/*.js, /assets/*.css)
   ├── Binary Media (/audio/*.mp3 via HTTP 206 Range, /covers/*.jpg, /avatar.png)
   ├── Resume Asset (/Bharat_Patel_Resume.pdf)
   └── External Destinations (nanogpt-lab.vercel.app, github.com, linkedin.com, leetcode.com)
         ▲
         │ HTTPS / Static Edge CDN
[Vercel Production (bharat-patel-portfolio.vercel.app)]
         ▲
         │ GitHub Push Auto-Deploy (main branch)
[GitHub: Bharat270106/My_Portfolio]
```

---

## 2. Core Subsystem Designs

### 2.1 Retro Audio Deck Subsystem (`useAmbientSynth.ts` + `RetroMusicPlayer.tsx`)

Designed around a physical turntable metaphor with two decoupled control layers:

1. **Power Layer (`isPowered`):**
   - Defaults to `false` (`POWER OFF`) so the deck visually boots when the user plugs in the power cord (`data-testid="retro-cord"`).
   - While `isPowered === false`, `play()`, `togglePlay()`, `selectTrack()`, and `seek()` return early, and UI controls render disabled.
   - `toggleFromNavbar()` provides a convenience shortcut from the top `Navbar`: if powered off, it automatically connects power and starts playback immediately.
   - Disconnecting power calls `pause()` and resets `isPowered` to `false`.

2. **Playback & Pickarm Layer (`isPlaying`, `trackIndex`, `currentTime`, `duration`):**
   - Wraps a single persistent `HTMLAudioElement` (`audioRef`) created lazily with `preload="metadata"`.
   - Uses mirrored refs (`isPoweredRef`, `isPlayingRef`, `trackIndexRef`, `volumeRef`) alongside React state so native DOM event listeners (`timeupdate`, `loadedmetadata`, `durationchange`, `ended`) never read stale closure values.
   - Clicking the **Pickarm (`data-testid="pickarm-toggle"`)** or the transport `Play Song` / `Pause` button calls `onTogglePlay()`, which synchronously invokes `audio.play()` / `audio.pause()` within the user gesture handler (satisfying browser autoplay policies).
   - When a song ends (`ended` event), `handleEnded` automatically advances `(trackIndex + 1) % AMBIENT_TRACKS.length` and plays the next track if powered on.
   - While playing, `.animate-vinyl` spins (`animation-play-state: running`) and pauses in place (`paused`) without resetting rotation angle when stopped.

### 2.2 Resume Delivery & Modal Subsystem (`ResumeSection.tsx`, `ResumeModal.tsx`, `resume/`)

- **Build-Time PDF Pipeline:** `resume/Bharat_Patel_Resume.html` serves as the editable print-CSS source of truth (`@page { size: A4; margin: 11mm 13mm; }`). Headless Google Chrome (`--print-to-pdf`) compiles it to `public/Bharat_Patel_Resume.pdf`, which Vite copies verbatim into `dist/Bharat_Patel_Resume.pdf`.
- **In-App Native `<dialog>` Preview:**
  - `ResumeModal` opens a native `<dialog>` via `dialog.showModal()`, moving the modal into the browser top layer and making background DOM inert.
  - Background scrolling is locked (`document.documentElement.style.overflow = 'hidden'`) and restored on exit completion or unmount.
  - Native `onCancel` (Escape key) is intercepted (`e.preventDefault(); onClose()`) so Motion `AnimatePresence` completes its exit animation (`handleExitComplete`) before calling `dialog.close()` and restoring focus to the triggering element.

### 2.3 Magnetic Hero Physics (`HeroSection.tsx`)

- Attaches a single passive `window` `mousemove` listener and `document` `mouseleave` listener when `prefers-reduced-motion: reduce` is not active.
- Checks pointer bounding box against `magnetRef` expanded by `MAGNET_PADDING = 150` px; calculates `(pointer - center) / MAGNET_STRENGTH` (`3`) and applies inline `translate3d(x, y, 0)` with eased CSS transitions.

---

## 3. State Ownership

| State | Owner | Consumers |
| --- | --- | --- |
| `isPowered`, `isPlaying`, `activeTrack`, `trackIndex`, `volume`, `currentTime`, `duration` | `App.tsx` (via `useAmbientSynth`) | `Navbar`, `AboutMusicBento`, `RetroMusicPlayer` |
| `isResumeOpen` | `App.tsx` | `Navbar`, `HeroSection`, `ResumeSection`, `ContactSection`, `ResumeModal` |
| `selectedStageId` | `LabsShowcase.tsx` | Stage buttons & detail panel inside `LabsShowcase` |
| `copied` | `HeroSection.tsx`, `ContactSection.tsx` | Local copy-email button feedback |

---

## 4. Deployment & Asset Flow

1. Developer updates source/assets and runs `npm run build` (`tsc -b && vite build`).
2. `vite.config.ts` (`@vitejs/plugin-react` + `@tailwindcss/vite`) bundles JS/CSS into `dist/assets/` and copies `public/` (`audio/`, `covers/`, `avatar.png`, `Bharat_Patel_Resume.pdf`) into `dist/`.
3. Pushing to `main` on `Bharat270106/My_Portfolio` triggers Vercel (`vercel.json`) to run `npm run build` and publish `dist/` to `https://bharat-patel-portfolio.vercel.app`.
