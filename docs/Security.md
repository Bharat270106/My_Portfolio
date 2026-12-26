# Security & Privacy — Spatial UI Portfolio

## 1. Threat Model & Attack Surface

Because the portfolio is a **static client-side Vite/React application** deployed on Vercel with no backend endpoints, user authentication, or database queries, its primary attack surface is limited to:
- Client-side DOM/XSS risks,
- External outbound link tabnabbing,
- Accidental exposure of local environment files (`.env.local`, `.vercel/`) in Git commits,
- Third-party dependency vulnerabilities and Google Fonts CDN loading.

---

## 2. Implemented Security Controls

### 2.1 Secret & Environment Hygiene
- `.gitignore` explicitly excludes `.env`, `.env.*`, `.env*`, `.vercel`, `node_modules`, `dist`, and `*.log`.
- No API keys, OAuth tokens, or private environment variables are referenced or bundled in `src/`.
- Before any commit, staged paths are restricted to source, static public assets, and documentation.

### 2.2 XSS & Injection Prevention
- Zero usage of `dangerouslySetInnerHTML`, `eval()`, `new Function()`, or manual `innerHTML` mutations anywhere in `src/`.
- All dynamic values (track titles, stage code hints, resume items) render through React's default escaped JSX bindings.

### 2.3 External Link Safety
- External links (`target="_blank"`) include `rel="noreferrer"` or `rel="noopener noreferrer"` across `HeroSection.tsx`, `AboutMusicBento.tsx`, `LabsShowcase.tsx`, `ResumeModal.tsx`, `ResumeSection.tsx`, and `ContactSection.tsx` to prevent reverse tabnabbing and referrer leakage where configured.

### 2.4 Clipboard & Dialog Safety
- Email copy handlers (`HeroSection.tsx`, `ContactSection.tsx`) wrap `navigator.clipboard.writeText(PROFILE.email)` in `try/catch`, falling back gracefully to `mailto:` if clipboard permissions are denied.
- `ResumeModal.tsx` uses a native `<dialog>` element opened via `showModal()`, relying on browser-enforced top-layer isolation rather than custom portal z-index hacks.

### 2.5 Privacy & Minimal Data Footprint
- Zero analytics trackers, third-party cookies, or `localStorage` fingerprinting.
- Only intentionally published portfolio/resume contact information (`bharat.patel270609@gmail.com`, `+91 9699899357`, Nashik, public profile links) is included.

---

## 3. Recommended Hardening Checklist (Optional Next Steps)

1. **HTTP Security Headers in `vercel.json`:**
   - Add `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, and a `Content-Security-Policy` permitting `'self'`, Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`), and `'unsafe-inline'` styles if needed by Motion/Tailwind.
2. **Dependency Auditing:**
   - Run `npm audit` periodically before deploying dependency upgrades.
3. **Future Backend Integrations:**
   - When adding the planned **Document Q&A API (FastAPI)**, enforce strict CORS allowlists, input size limits, rate limiting, and server-side-only API key storage.
