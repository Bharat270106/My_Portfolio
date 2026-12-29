import { PROFILE } from './portfolioData';

export interface ResumeProject {
  title: string;
  stack: string;
  links: { label: string; href: string }[];
  bullets: string[];
}

export const RESUME_DATA = {
  pdfPath: '/Bharat_Patel_Resume.pdf',
  pdfFileName: 'Bharat_Patel_Resume.pdf',
  location: 'Nashik, India',
  phoneDisplay: '+91 9699899357',
  phoneHref: 'tel:+919699899357',
  portfolioUrl: 'https://bharat-patel-portfolio.vercel.app',
  portfolioDisplay: 'bharat-patel-portfolio.vercel.app',
  summary:
    'First-principles B.Tech Computer Science undergraduate (6th Semester) bridging hybrid retrieval systems (BM25 + pgvector RRF), transformer internals in PyTorch via nanoGPT, full-stack TypeScript & React engineering, and disciplined algorithmic problem solving. Focused on AI/ML and Software Engineering roles to contribute clean, testable code and ship high-impact systems on production engineering teams.',
  skills: [
    {
      category: 'AI / ML & Retrieval',
      items:
        'Python, PyTorch, Hybrid RAG (BM25 + RRF), FastEmbed (bge-small-en-v1.5), Transformers (Decoder-Only), Causal Self-Attention, Tokenization (BPE), NumPy, Pandas, Scikit-Learn',
    },
    {
      category: 'Languages & Backend',
      items:
        'C, C++, Java, Python, TypeScript, Node.js, FastAPI, REST / SSE APIs, PostgreSQL (pgvector HNSW + GIN tsvector), Neon',
    },
    {
      category: 'Frontend & Infra',
      items:
        'React 19, Tailwind CSS v4, Motion, Web Audio API, Vite, Docker Compose, Vercel Services & WAF, Strict CSP, pytest, Vitest',
    },
    {
      category: 'CS Core & Tooling',
      items:
        'Data Structures & Algorithms, Dynamic Programming, Graphs & Trees, OOP, DBMS, Operating Systems, Git & GitHub, Linux CLI',
    },
  ],
  projects: [
    {
      title: 'Hybrid RAG Codebase & Docs Assistant',
      stack: 'Python · FastAPI · PostgreSQL (pgvector) · FastEmbed · React/TS · Docker · Neon · Vercel',
      links: [
        { label: 'Live Demo', href: 'https://hybrid-rag-assistant.vercel.app' },
        { label: 'GitHub', href: 'https://github.com/Bharat270106/hybrid-rag-assistant' },
      ],
      bullets: [
        'Architected a full-stack retrieval engine fusing PostgreSQL BM25 full-text search (tsvector GIN) and 384-dim dense vector cosine search (pgvector HNSW) via Reciprocal Rank Fusion (RRF k=60), with AST-aware Python and heading-aware Markdown chunkers tracking exact file:line citations.',
        'Built an automated 40-Q&A /eval harness sweeping 256/512/1024-token chunks across BM25, Vector, and Hybrid RRF on an 18-file corpus: achieved 0.7484 MRR@10, 100% Recall@10, 0.0% hallucinated citations, and 15.14 ms p50 latency on live Neon Postgres.',
        'Hardened for public deployment with pluggable LLM/embedding adapters, constant-time X-API-Key admin auth, SSRF-restricted GitHub zipball ingestion, zip-slip upload guards, strict CSP headers, Vercel WAF rules, and 100 backend + 24 frontend automated tests.',
      ],
    },
    {
      title: 'nanoGPT Lab & Attention Inspector',
      stack: 'Python · PyTorch · FastAPI · SSE Streaming · Causal Self-Attention · Vercel',
      links: [
        { label: 'Live Demo', href: 'https://nanogpt-lab.vercel.app' },
        { label: 'GitHub', href: 'https://github.com/Bharat270106/nanogpt-lab' },
      ],
      bullets: [
        'Built and deployed from-scratch Char & BPE GPT models in PyTorch trained on Indian lyrical poetry, implementing batched context windows (B, T), token + positional embeddings (B, T, C), and pre-LayerNorm residual transformer blocks.',
        'Engineered causal multi-head self-attention (B, nh, T, T) with lower-triangular -inf masking alongside interactive attention heatmaps to inspect token-to-token weights.',
        'Built a FastAPI SSE streaming inference pipeline for real-time autoregressive softmax sampling and shipped the full interactive lab to production on Vercel.',
      ],
    },
    {
      title: 'Spatial UI Developer Portfolio & Interactive Pipeline Explorer',
      stack: 'React 19 · TypeScript · Tailwind CSS v4 · Motion · Web Audio API · Vercel',
      links: [
        { label: 'Live Demo', href: 'https://bharat-patel-portfolio.vercel.app' },
        { label: 'GitHub', href: 'https://github.com/Bharat270106/My_Portfolio' },
      ],
      bullets: [
        'Engineered and deployed an interactive dark-canvas portfolio featuring a custom 5-stage nanoGPT pipeline explorer that traces decoder-only tensor shapes from (B, T) batches to (B, T, vocab_size) logits.',
        'Built a zero-dependency Web Audio API ambient focus synthesizer (AudioContext, oscillators, low-pass filter, BPM-timed chord voicings) synchronized across components via a custom useAmbientSynth hook.',
        'Implemented pointer-driven translate3d magnetic hero physics, dual-track kinetic marquees, sticky-stacking lab cards, and prefers-reduced-motion accessibility support.',
      ],
    },
    {
      title: 'Algorithmic Problem Solving & DSA Pattern Practice',
      stack: 'C++ · Python · Data Structures & Algorithms · Complexity Analysis',
      links: [{ label: 'LeetCode Profile', href: 'https://leetcode.com/u/Bharat_02701/' }],
      bullets: [
        'Actively practice algorithmic problem solving on LeetCode across core patterns: Two Pointers, Sliding Window, Recursion/Backtracking, Trees, Graphs, and Dynamic Programming.',
        'Apply a structured 3-step engineering workflow: constraint analysis for O(n) / O(n log n) targets, brute-force to optimal data-structure refinement, and edge-case dry-run verification.',
      ],
    },
  ] satisfies ResumeProject[],
  roadmap: [
    {
      title: 'Algorithm Pattern Notes & Tracker',
      detail:
        'Organizing structured solutions and complexity breakdowns for recurring LeetCode DSA patterns.',
    },
  ],
  education: {
    university: PROFILE.university,
    status: 'Expected Graduation: 2028 · 6th Semester',
    degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
    cgpa: '7.04 / 10',
    coursework:
      'Data Structures & Algorithms, Object-Oriented Programming (OOP), Database Management Systems (DBMS), Operating Systems, Deep Learning & Transformer Architectures.',
  },
};
