# Testing & Verification Guide

This repository currently uses **build-time static verification**, **PDF integrity checks**, and **manual/automated browser verification** against `vite preview`. (No Jest/Vitest/Playwright runner is installed in `package.json` yet; see Section 4 for the recommended automated test setup.)

---

## 1. Typechecking & Production Build Gate (Required)

Run before every commit or deployment:

```bash
npm run build
```

This executes `tsc -b && vite build` and must exit `0` with:
- Zero TypeScript errors (`strict: true`, `noUnusedLocals`, `noUnusedParameters`),
- Production bundles in `dist/assets/`,
- Static assets emitted cleanly:
  - `dist/Bharat_Patel_Resume.pdf`
  - `dist/audio/{alfaaz,bairan,oh-sahib,samandar,theekh-hu-mei}.mp3`
  - `dist/covers/{alfaaz,bairan,oh-sahib,samandar,theekh-hu-mei}.jpg`

---

## 2. Resume PDF Verification Checklist

Whenever `resume/Bharat_Patel_Resume.html` is updated and re-exported to `public/Bharat_Patel_Resume.pdf`:

```bash
# 1. Confirm strictly 1 A4 page
pdfinfo public/Bharat_Patel_Resume.pdf | grep -E "Pages|Page size"

# 2. Confirm ATS-parseable linear text extraction
pdftotext public/Bharat_Patel_Resume.pdf -

# 3. Render PNG for visual margin/overflow inspection
pdftoppm -png -r 150 public/Bharat_Patel_Resume.pdf /tmp/resume_page
```

Expected: `Pages: 1`, `Page size: 594.96 x 841.92 pts (A4)`, zero clipped text, and clean reading order.

---

## 3. Browser E2E Verification Matrix (`npm run preview`)

Serve the production build locally (`npm run preview -- --port 4173 --host 127.0.0.1`) and verify:

| Area | Check | Expected Result |
| --- | --- | --- |
| **Console & Assets** | Load `/` | HTTP `200`, `0` console errors, all 5 `/covers/*.jpg` return `200`. |
| **Responsiveness** | Resize `1280×800` & `375×812` | Zero horizontal overflow (`scrollWidth <= innerWidth`), clean vertical stacking. |
| **Retro Deck Power** | Initial state & `[data-testid="retro-cord"]` | Starts `POWER OFF` with disabled pickarm/tracks; clicking cord switches to `POWER ON · READY`; clicking again powers off. |
| **Pickarm & Vinyl** | `[data-testid="pickarm-toggle"]` | Clicking drops tonearm (`Pickarm: Engaged`), plays selected MP3, rotates `.animate-vinyl` (`running`), updates navbar to `Vibing`; clicking again pauses (`paused`). |
| **Track Switching** | Pills `01`–`05` | Updates title, artist, duration, and vinyl cover art cleanly across all 5 songs. |
| **Labs Showcase** | `#labs` | 5 `nanoGPT` stages switch code hints/tensor shapes; Build Roadmap shows `nanoGPT Lab & Attention Inspector` (`Shipped`) with live links. |
| **Resume Modal** | `Resume` / `Preview` buttons | Opens native `<dialog>`, renders all sections, `Download PDF` points to `/Bharat_Patel_Resume.pdf`, `Escape` closes and restores focus. |

---

## 4. Recommended Future Automated Test Suite

When adding automated CI tests:
1. **Unit / Hook Tests (`Vitest` + `@testing-library/react`):**
   - Mock `HTMLAudioElement` to assert `useAmbientSynth` power gating (`isPowered === false` blocks `play()`), track cycling (`nextTrack`, `prevTrack`, `ended`), and `toggleFromNavbar()`.
2. **E2E Smoke Tests (`Playwright`):**
   - Automate desktop (`1280×800`) and mobile (`375×812`) assertions for `RetroMusicPlayer`, `ResumeModal`, and `LabsShowcase` against `vite preview` in GitHub Actions.
