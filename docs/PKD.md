# Product Requirement Document (PKD) — Bharat Patel Portfolio

**Document ID:** `PKD.md`  
**Product:** Spatial UI Developer Portfolio (`bharat-patel-portfolio`)  
**Owner:** Bharat Patel (`bharat.patel270609@gmail.com`)  
**Live URL:** https://bharat-patel-portfolio.vercel.app  
**Repository:** https://github.com/Bharat270106/My_Portfolio  

---

## 1. Product Vision & Purpose

This portfolio is a personal engineering showcase designed to communicate **Bharat Patel's** technical depth in **AI/ML (PyTorch, Transformers / `nanoGPT`)** and **Software Engineering (C, C++, Java, Python, TypeScript, React)** in a memorable, high-craft dark-canvas spatial interface. Rather than presenting a static résumé page, the product combines tactile interactive experiences—such as a 5-stage `nanoGPT` tensor pipeline explorer, a hardware-inspired retro turntable deck, and an integrated ATS-ready resume viewer—to differentiate Bharat in front of technical recruiters and engineering teams.

---

## 2. Target Audience & Personas

| Persona | Goal When Visiting | Key Signals Needed |
| --- | --- | --- |
| **Technical Recruiter** | Assess role fit, education, contact info, and downloadable resume within 15–30 seconds. | Clear headline, Parul University B.Tech CSE (Class of 2028, CGPA 7.04/10), 1-click PDF resume download, GitHub/LinkedIn/LeetCode links. |
| **Engineering Hiring Manager** | Verify real hands-on depth beyond buzzwords. | `nanoGPT Lab & Attention Inspector` live app, tensor shape breakdowns (`(B, T)` → `(B, nh, T, T)`), clean React/TypeScript UI craft, DSA workflow. |
| **Peer / Collaborator** | Explore live demos, code structure, and personality. | Interactive labs, GitHub repositories, retro music player experience, direct email copy/contact actions. |

---

## 3. Core Functional Requirements

### FR-1: Spatial 3D Hero (`HeroSection.tsx`)
- Display an edge-to-edge **Kanit** gradient headline (`HI, I'M BHARAT`) layered behind a borderless transparent 3D portrait (`/avatar.png`).
- Track pointer movement within `150px` padding (`MAGNET_STRENGTH = 3`) to drive smooth `translate3d` hover motion, disabled automatically under `prefers-reduced-motion`.
- Provide immediate hero actions: social links (`GitHub`, `LinkedIn`, `LeetCode`), `Resume` modal trigger, `Copy Email` (with `Copied` feedback), and `Contact Me` (`mailto:`).

### FR-2: Kinetic Focus Marquee (`KineticMarquee.tsx`)
- Render dual opposing horizontal marquees (`MARQUEE_ROW_ONE` left, `MARQUEE_ROW_TWO` right) highlighting core focus domains (`NANOGPT FROM SCRATCH`, `PYTORCH`, `AI / ML ENGINEER`, `TYPESCRIPT & REACT`, `PYTHON & C++`).
- Pause animation on hover and disable motion under `prefers-reduced-motion`.

### FR-3: About & Interactive Retro Audio Deck (`AboutMusicBento.tsx`, `RetroMusicPlayer.tsx`, `useAmbientSynth.ts`)
- Present Bharat's engineering mindset (`Fast Learner`, `Problem Solver`, `Deep Focus`) and `LeetCode · Bharat_02701` card.
- Provide a responsive **Retro Audio Deck (`MK-V`)** supporting 5 MP3 tracks (`Alfaaz`, `Bairan`, `Oh Sahib`, `Samandar`, `Theekh Hu Mei`):
  - **Power Cord (`data-testid="retro-cord"`):** Deck starts powered off (`POWER OFF`). Connecting the power cord turns the system on (`POWER ON · READY`) and unlocks controls; unplugging stops audio and powers off.
  - **Pickarm (`data-testid="pickarm-toggle"`):** Clicking the tonearm drops/lifts the needle to Play/Pause playback.
  - **Vinyl Cover Art:** Spinning picture-disc vinyl displays the active song's dedicated cover art (`/covers/*.jpg`) and rotates smoothly in circular motion while playing.
  - **Transport & Controls:** Channel selector pills (`01`–`05`), `Prev` / `Play Song` / `Pause` / `Next`, seek scrubber (`mm:ss`), volume slider, and navbar `Music` / `Vibing` sync (clicking navbar `Music` while powered off auto-connects power and plays).

### FR-4: Technical Toolkit (`TechStackSection.tsx`)
- Display 4 color-coded skill pillars from `SKILL_GROUPS`:
  1. `AI / ML & Deep Learning`
  2. `Software Engineering` (including `C`, `C++`, `Java`, `Python`, `Node.js`, `FastAPI`, `REST APIs`, `SQL / PostgreSQL`, `Git & GitHub`, `Linux CLI`)
  3. `Frontend & Spatial UI`
  4. `Problem Solving & CS Core`

### FR-5: Labs & Deep Dives (`LabsShowcase.tsx`)
- **Card 1 (`nanoGPT from Scratch`):** Interactive 5-stage pipeline inspector (`Tokenization`, `Embeddings`, `Causal Multi-Head Self-Attention`, `Residual Blocks / LayerNorm / MLP`, `Cross-Entropy & Generation`) with tensor shapes, PyTorch code hints, and links to the live Attention Lab (`https://nanogpt-lab.vercel.app`) and GitHub repo (`https://github.com/Bharat270106/nanogpt-lab`).
- **Card 2 (`Algorithmic Problem Solving`):** 3-step LeetCode/DSA methodology (`Clarify Constraints`, `Brute → Optimal`, `Clean Implementation`).
- **Card 3 (`Build Roadmap`):** Showcases shipped `nanoGPT Lab & Attention Inspector` (`Shipped`) alongside upcoming work (`Document Q&A API with FastAPI`, `Algorithm Pattern Notes & Tracker`).

### FR-6: Recruiter Resume Section, Modal & ATS PDF (`ResumeSection.tsx`, `ResumeModal.tsx`, `resume/Bharat_Patel_Resume.html`)
- **On-Page Section (`#resume`):** Summarizes education (`Parul University`, `B.Tech CSE`, `CGPA 7.04 / 10`, `Class of 2028`), location (`Nashik, India`), direct phone/email, and actions (`Download PDF Resume`, `Preview`, `Open PDF`).
- **Accessible Modal (`ResumeModal.tsx`):** Native `<dialog>` preview with `Download PDF`, `Open Raw PDF`, `Escape`/backdrop dismiss, scroll lock, and focus restoration.
- **1-Page ATS PDF (`/Bharat_Patel_Resume.pdf`):** Vector-text A4 PDF compiled from `resume/Bharat_Patel_Resume.html` with clickable links and verified linear text order.

### FR-7: Contact Footer (`ContactSection.tsx`)
- Closing CTA (`05 / Open to Opportunities`) with `View Resume`, `Email Me`, clipboard email copy, and social links.

---

## 4. Non-Functional Requirements

| Category | Requirement |
| --- | --- |
| **Responsiveness** | Zero horizontal overflow across mobile (`375×812`) and desktop (`1280×800+`) viewports. |
| **Accessibility** | Semantic landmarks, keyboard-operable native `<dialog>`, visible focus rings, `aria-label` on icon buttons, and `prefers-reduced-motion` support across CSS and Motion. |
| **Performance** | Static Vite production build; optimized `512–800px` JPEG covers (`~33–74 KB` each); `preload="metadata"` on audio tracks. |
| **Truthfulness** | All skills, projects, links, and academic metrics in the portfolio and resume reflect verified work only. |

---

## 5. Future Roadmap (Out of Current Scope)
- **Document Q&A API with FastAPI:** Chunking, embeddings, and retrieval pipeline exposed behind a typed REST API.
- **Algorithm Pattern Notes & Tracker:** Structured LeetCode solutions and complexity notes repository.
