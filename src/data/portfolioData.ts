export interface ProfileLink {
  label: string;
  handle: string;
  href: string;
  kind: 'github' | 'linkedin' | 'leetcode' | 'email';
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'sky' | 'amber' | 'indigo' | 'emerald';
  items: string[];
}

export interface NanoGptStage {
  id: string;
  step: string;
  title: string;
  tensorShape: string;
  summary: string;
  codeHint: string;
}

export interface AmbientTrack {
  id: string;
  title: string;
  artist: string;
  mood: string;
  src: string;
  cover: string;
}

export const PROFILE = {
  firstName: 'bharat',
  fullName: 'Bharat Patel',
  university: 'Parul University',
  semester: '6th Semester · B.Tech CSE',
  targetRole: 'AI/ML & Software Engineer',
  email: 'bharat.patel270609@gmail.com',
  tagline:
    '6th-semester Computer Science student building from first principles—combining sharp algorithmic problem solving, transformer architecture study (nanoGPT), and a deep love for music-fueled focus.',
  links: [
    {
      label: 'GitHub',
      handle: '@Bharat270106',
      href: 'https://github.com/Bharat270106',
      kind: 'github',
    },
    {
      label: 'LinkedIn',
      handle: 'bharat-patel',
      href: 'https://www.linkedin.com/in/bharat-patel-9002aa31a/',
      kind: 'linkedin',
    },
    {
      label: 'LeetCode',
      handle: 'Bharat_02701',
      href: 'https://leetcode.com/u/Bharat_02701/',
      kind: 'leetcode',
    },
    {
      label: 'Email',
      handle: 'bharat.patel270609@gmail.com',
      href: 'mailto:bharat.patel270609@gmail.com',
      kind: 'email',
    },
  ] satisfies ProfileLink[],
};

export const MARQUEE_ROW_ONE = [
  'PROBLEM SOLVING',
  'NANOGPT FROM SCRATCH',
  'PYTORCH',
  'AI / ML ENGINEER',
  'SOFTWARE DEVELOPMENT',
  'DATA STRUCTURES',
  'CAUSAL SELF-ATTENTION',
];

export const MARQUEE_ROW_TWO = [
  'PARUL UNIVERSITY · 6TH SEM',
  'CONTINUOUS LEARNER',
  'TRANSFORMERS',
  'TYPESCRIPT & REACT',
  'PYTHON & C++',
  'CLEAN ALGORITHMS',
  'MUSIC & DEEP FLOW',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'aiml',
    title: 'AI / ML & Deep Learning',
    subtitle: 'Foundations from Andrej Karpathy’s nanoGPT & PyTorch',
    accent: 'sky',
    items: [
      'Python',
      'PyTorch',
      'Transformers',
      'Self-Attention',
      'NumPy',
      'Pandas',
      'Scikit-Learn',
      'Tokenization (BPE)',
      'Hybrid RAG (BM25 + RRF)',
      'FastEmbed',
    ],
  },
  {
    id: 'swe',
    title: 'Software Engineering',
    subtitle: 'Writing clean, testable, maintainable backend & tooling code',
    accent: 'amber',
    items: [
      'C',
      'C++',
      'Java',
      'Python',
      'Node.js',
      'FastAPI',
      'REST APIs',
      'SQL / PostgreSQL',
      'pgvector',
      'Docker',
      'Vercel',
      'Git & GitHub',
      'Linux CLI',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Spatial UI',
    subtitle: 'Interactive interfaces that make ML tools approachable',
    accent: 'indigo',
    items: [
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Motion',
      'HTML5 & CSS3',
      'Responsive Design',
    ],
  },
  {
    id: 'cs',
    title: 'Problem Solving & CS Core',
    subtitle: 'Algorithmic rigor practiced consistently on LeetCode',
    accent: 'emerald',
    items: [
      'Data Structures',
      'Algorithms',
      'Dynamic Programming',
      'Graphs & Trees',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Time/Space Complexity',
    ],
  },
];

export const NANOGPT_STAGES: NanoGptStage[] = [
  {
    id: 'tokenization',
    step: '01',
    title: 'Tokenization & Vocabulary',
    tensorShape: '(B, T) → int64',
    summary:
      'Mapped raw text sequences into integer token IDs (character-level & BPE intuition) and constructed batched context windows of length T.',
    codeHint: 'xb, yb = get_batch("train")  # shape: (batch_size, block_size)',
  },
  {
    id: 'embeddings',
    step: '02',
    title: 'Token + Positional Embeddings',
    tensorShape: '(B, T) → (B, T, C)',
    summary:
      'Combined learned token embedding tables with positional embeddings so each token carries both semantic identity and sequence order.',
    codeHint: 'x = tok_emb(idx) + pos_emb(torch.arange(T, device=device))',
  },
  {
    id: 'attention',
    step: '03',
    title: 'Causal Multi-Head Self-Attention',
    tensorShape: '(B, nh, T, T) masked',
    summary:
      'Computed Query, Key, and Value projections, scaled dot-product affinities, and lower-triangular causal masking so tokens only attend to past context.',
    codeHint: 'wei = (q @ k.transpose(-2, -1)) * (hs ** -0.5); wei = wei.masked_fill(tril == 0, -inf)',
  },
  {
    id: 'mlp',
    step: '04',
    title: 'Residual Blocks, LayerNorm & MLP',
    tensorShape: '(B, T, C) → (B, T, 4C) → (B, T, C)',
    summary:
      'Applied pre-LayerNorm residual connections around attention and a 2-layer feed-forward network (GELU/ReLU) to deepen token representations.',
    codeHint: 'x = x + self.sa(self.ln1(x)); x = x + self.ffwd(self.ln2(x))',
  },
  {
    id: 'sampling',
    step: '05',
    title: 'Cross-Entropy Loss & Generation',
    tensorShape: '(B, T, vocab_size)',
    summary:
      'Optimized next-token prediction via cross-entropy with AdamW, then sampled new tokens autoregressively using softmax probabilities.',
    codeHint: 'probs = F.softmax(logits[:, -1, :], dim=-1); idx_next = torch.multinomial(probs, 1)',
  },
];

export const AMBIENT_TRACKS: AmbientTrack[] = [
  {
    id: 'alfaaz',
    title: 'Alfaaz',
    artist: 'Hamza Malik × Zain Zohaib',
    mood: 'Late Night Flow',
    src: '/audio/alfaaz.mp3',
    cover: '/covers/alfaaz.jpg',
  },
  {
    id: 'bairan',
    title: 'Bairan',
    artist: 'Banjaare',
    mood: 'Deep Focus Groove',
    src: '/audio/bairan.mp3',
    cover: '/covers/bairan.jpg',
  },
  {
    id: 'oh-sahib',
    title: 'Oh Sahib',
    artist: 'Zain Zohaib',
    mood: 'Soulful Coding Vibe',
    src: '/audio/oh-sahib.mp3',
    cover: '/covers/oh-sahib.jpg',
  },
  {
    id: 'samandar',
    title: 'Samandar',
    artist: 'Emiway Bantai',
    mood: 'Midnight Drive',
    src: '/audio/samandar.mp3',
    cover: '/covers/samandar.jpg',
  },
  {
    id: 'theekh-hu-mei',
    title: 'Theekh Hu Mei',
    artist: 'Emiway Bantai × Hellac',
    mood: 'Whole Heartedly',
    src: '/audio/theekh-hu-mei.mp3',
    cover: '/covers/theekh-hu-mei.jpg',
  },
  {
    id: 'meri-zindagi-hai-tu',
    title: 'Meri Zindagi Hai Tu',
    artist: 'Asim Azhar × Sabri Sisters',
    mood: 'Soulful Melody',
    src: '/audio/meri-zindagi-hai-tu.mp3',
    cover: '/covers/meri-zindagi-hai-tu.jpg',
  },
];
