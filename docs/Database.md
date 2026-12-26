# Database & Data Layer — Spatial UI Portfolio

## 1. Architecture Decision: Zero-Database Static Data Layer

This portfolio intentionally operates **without a relational or NoSQL database**. All portfolio content, project metadata, audio playlist definitions, and resume records are statically typed in version-controlled TypeScript modules under `src/data/` and compiled directly into the client bundle.

**Why this fits the system:**
- Zero cold-start latency or database downtime for visiting recruiters.
- Compile-time schema validation via TypeScript (`strict: true`).
- Simplified deployment on Vercel static CDN with no database credentials to manage.

---

## 2. Typed Data Schemas (`src/data/`)

### 2.1 `src/data/portfolioData.ts`

#### `PROFILE` & `ProfileLink`
Stores identity, academic status, role target, email, and social profiles:
```ts
export interface ProfileLink {
  label: string;
  handle: string;
  href: string;
  kind: 'github' | 'linkedin' | 'leetcode' | 'email';
}
```
- `PROFILE.fullName`: `"Bharat Patel"`
- `PROFILE.university`: `"Parul University"`
- `PROFILE.semester`: `"6th Semester · B.Tech CSE"`
- `PROFILE.targetRole`: `"AI/ML & Software Engineer"`
- `PROFILE.email`: `"bharat.patel270609@gmail.com"`

#### `SKILL_GROUPS` (`SkillGroup[]`)
```ts
export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'sky' | 'amber' | 'indigo' | 'emerald';
  items: string[];
}
```
Contains 4 categorized skill pillars (`aiml`, `swe`, `frontend`, `cs`).

#### `NANOGPT_STAGES` (`NanoGptStage[]`)
```ts
export interface NanoGptStage {
  id: string;
  step: string;
  title: string;
  tensorShape: string;
  summary: string;
  codeHint: string;
}
```
Models the 5 interactive transformer pipeline stages (`01` tokenization → `05` sampling).

#### `AMBIENT_TRACKS` (`AmbientTrack[]`)
```ts
export interface AmbientTrack {
  id: string;
  title: string;
  artist: string;
  mood: string;
  src: string;
  cover: string;
}
```
Maps the 5 playlist tracks (`alfaaz`, `bairan`, `oh-sahib`, `samandar`, `theekh-hu-mei`) to their static MP3 and JPEG cover assets.

---

### 2.2 `src/data/resumeData.ts`

#### `RESUME_DATA` & `ResumeProject`
Imports `PROFILE` from `portfolioData.ts` to avoid duplicating personal contact details:
```ts
export interface ResumeProject {
  title: string;
  stack: string;
  links: { label: string; href: string }[];
  bullets: string[];
}
```
Contains `pdfPath`, `pdfFileName`, `location` (`"Nashik, India"`), `phoneDisplay` (`"+91 9699899357"`), `summary`, `skills`, `projects` (`nanoGPT Lab & Attention Inspector`, `Spatial UI Developer Portfolio`, `Algorithmic Problem Solving`), `roadmap`, and `education` (`Expected Graduation: 2028 · 6th Semester`, `CGPA: 7.04 / 10`).

---

## 3. Binary Media & Document Catalog (`public/`)

| Directory / File | Count / Format | Purpose |
| --- | --- | --- |
| `public/audio/*.mp3` | 5 MP3 files (`~26 MB` total) | Playlist tracks streamed via `HTMLAudioElement` |
| `public/covers/*.jpg` | 5 JPEG files (`500–800px`, `~284 KB` total) | Dedicated cover art rendered on the vinyl disc |
| `public/avatar.png` | PNG cutout | Floating 3D portrait in `HeroSection` |
| `public/Bharat_Patel_Resume.pdf` | 1-page A4 PDF | ATS-ready downloadable resume |

---

## 4. Client Runtime State (Non-Persistent)

No cookies, `localStorage`, or `sessionStorage` are written. All runtime state (`isPowered`, `isPlaying`, `trackIndex`, `volume`, `currentTime`, `isResumeOpen`) lives ephemerally in React memory per browser tab session.

---

## 5. Future Persistence Guidelines

If future roadmap features (e.g., **Document Q&A API with FastAPI**, vector embeddings, or visitor analytics) introduce a database:
1. Keep database clients, connection strings, and vector store keys strictly on the backend service—never inside `src/` or `VITE_*` client environment variables.
2. Add schema migrations and explicit validation (e.g., Pydantic / Zod) before persisting any external input.
