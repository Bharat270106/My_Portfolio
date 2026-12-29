import { useState } from 'react';
import { ArrowUpRight, Cpu, Layers, Rocket, Terminal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NANOGPT_STAGES } from '../data/portfolioData';

export function LabsShowcase() {
  const [selectedStageId, setSelectedStageId] = useState(NANOGPT_STAGES[2].id);
  const selectedStage =
    NANOGPT_STAGES.find((stage) => stage.id === selectedStageId) ?? NANOGPT_STAGES[0];

  return (
    <section id="labs" className="mx-auto max-w-6xl px-4 py-24">
      <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-amber-300 uppercase">
            03 / Labs &amp; Deep Dives
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            How I learn &amp; build.
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-400">
          Transparent proof of hands-on learning—starting from understanding GPT internals from
          scratch, sharpening algorithms, and actively building my first deployed projects.
        </p>
      </div>

      {/* Sticky-stacking inspired vertical showcase */}
      <div className="space-y-8">
        {/* Card 1: Interactive nanoGPT Study Card */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="spatial-card sticky top-24 z-10 overflow-hidden rounded-[2rem] border-sky-400/20 p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 font-mono text-xs text-sky-300">
              <Cpu className="h-3.5 w-3.5" />
              <span>Deep Learning Study · Andrej Karpathy</span>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-300">
              PyTorch · Autoregressive Transformer
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                nanoGPT from Scratch
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Rather than treating LLMs as black boxes, I followed Andrej Karpathy&apos;s{' '}
                <span className="text-white font-medium">nanoGPT</span> curriculum to learn how a
                decoder-only Transformer works down to tensor shapes, causal masking, and gradient
                updates.
              </p>

              <div className="mt-6 flex flex-col gap-2">
                {NANOGPT_STAGES.map((stage) => {
                  const isActive = stage.id === selectedStage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                        isActive
                          ? 'border-sky-400/50 bg-sky-400/15 text-white'
                          : 'border-white/10 bg-black/30 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                      }`}
                    >
                      <span className="flex items-center gap-3 text-xs font-semibold sm:text-sm">
                        <span className="font-mono text-[11px] text-sky-400">{stage.step}</span>
                        <span>{stage.title}</span>
                      </span>
                      <span className="hidden font-mono text-[10px] text-zinc-400 sm:inline">
                        {stage.tensorShape}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Stage Detail Panel */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#08080A] p-6 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedStage.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="font-mono text-xs text-sky-400">
                        PIPELINE STAGE {selectedStage.step}
                      </p>
                      <h4 className="font-display mt-1 text-2xl font-bold text-white">
                        {selectedStage.title}
                      </h4>
                    </div>
                    <span className="rounded-xl border border-amber-300/25 bg-amber-300/10 px-3 py-1 font-mono text-xs text-amber-200">
                      {selectedStage.tensorShape}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                    {selectedStage.summary}
                  </p>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-black/70 p-4">
                    <div className="mb-2 flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                      <Terminal className="h-3.5 w-3.5 text-sky-400" />
                      <span>core_pytorch_concept.py</span>
                    </div>
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-sky-200">
                      <code>{selectedStage.codeHint}</code>
                    </pre>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-zinc-400">
                <span>Click any stage on the left to inspect tensor flow</span>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="https://nanogpt-lab.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-emerald-300 hover:text-emerald-200"
                  >
                    <span>Launch Live Attention Lab</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="https://github.com/Bharat270106/nanogpt-lab"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-sky-300 hover:text-sky-200"
                  >
                    <span>View Source on GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Card 2: Featured System — Hybrid RAG Codebase & Docs Assistant */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="spatial-card sticky top-28 z-20 rounded-[2rem] border-emerald-400/25 p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 font-mono text-xs text-emerald-300">
              <Rocket className="h-3.5 w-3.5" />
              <span>Flagship Build · Applied AI + Backend SWE</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-emerald-400/35 bg-emerald-400/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                MRR@10 0.748 · Recall@10 100%
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-300">
                15.1 ms p50 · Neon pgvector
              </span>
            </div>
          </div>

          <h3 className="font-display mt-6 text-2xl font-extrabold text-white sm:text-4xl">
            Hybrid RAG Codebase &amp; Docs Assistant
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Engineered retrieval as a quantitative systems problem rather than a toy PDF wrapper:
            FastAPI + PostgreSQL (<code className="font-mono text-emerald-300">pgvector</code> HNSW
            + GIN <code className="font-mono text-emerald-300">tsvector</code>) combining BM25
            lexical search and dense vector similarity via Reciprocal Rank Fusion (RRF), AST-aware
            chunking with exact <code className="font-mono text-zinc-200">file:line</code> citations,
            and an automated 40-Q&amp;A evaluation suite.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                title: 'BM25 + pgvector RRF',
                desc: 'Fuses PostgreSQL full-text ranking and 384-dim BAAI/bge-small-en-v1.5 HNSW cosine search with zero hallucinated citations.',
              },
              {
                title: '3×3 Quantitative /eval',
                desc: 'Sweeps 256/512/1024-token chunks across BM25, Vector, and Hybrid RRF — measuring Recall@5/10, MRR@10, and p50/p95 latency.',
              },
              {
                title: 'Hardened Full-Stack UI',
                desc: 'Warm Paper Inspector UI (React/TS) on Vercel Services with X-API-Key admin auth, strict CSP, zip-slip guards, and WAF rate limiting.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-black/35 p-4"
              >
                <p className="font-display text-sm font-bold text-emerald-300">{item.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-zinc-400">
            <span>FastAPI · PostgreSQL (pgvector) · FastEmbed · React + TypeScript · Vercel</span>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://hybrid-rag-assistant.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-emerald-300 hover:text-emerald-200"
              >
                <span>Launch Live RAG Inspector</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="https://github.com/Bharat270106/hybrid-rag-assistant"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-sky-300 hover:text-sky-200"
              >
                <span>View Source on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.article>

        {/* Card 3: Problem Solving & LeetCode Practice */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="spatial-card sticky top-32 z-30 rounded-[2rem] border-amber-300/20 p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3.5 py-1 font-mono text-xs text-amber-200">
              <Layers className="h-3.5 w-3.5" />
              <span>Algorithmic Problem Solving</span>
            </div>
            <a
              href="https://leetcode.com/u/Bharat_02701/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-amber-300/50"
            >
              <span>leetcode.com/u/Bharat_02701</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <h3 className="font-display mt-6 text-2xl font-extrabold text-white sm:text-4xl">
            Structured DSA &amp; Complexity Thinking
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Strong software engineering and ML engineering both rely on breaking messy constraints
            into clean invariants. I regularly train on LeetCode across core patterns—two pointers,
            sliding windows, recursion/backtracking, trees, graphs, and dynamic programming.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                title: '1. Clarify Constraints',
                desc: 'Identify input bounds, edge cases, and expected O(n) / O(n log n) targets before coding.',
              },
              {
                title: '2. Brute → Optimal',
                desc: 'Start with a working baseline, spot redundant work, and refine using the right data structure.',
              },
              {
                title: '3. Clean Implementation',
                desc: 'Write readable, bug-resistant code with clear variable naming and dry-run verification.',
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/10 bg-black/35 p-4"
              >
                <p className="font-display text-sm font-bold text-amber-200">{step.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </motion.article>

        {/* Card 4: Transparent Build Roadmap */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="spatial-card sticky top-36 z-40 rounded-[2rem] border-indigo-400/25 p-6 sm:p-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3.5 py-1 font-mono text-xs text-indigo-300">
            <Rocket className="h-3.5 w-3.5" />
            <span>Shipped Systems &amp; Roadmap</span>
          </div>

          <h3 className="font-display mt-5 text-2xl font-extrabold text-white sm:text-4xl">
            Turning Fundamentals Into Shipped Projects
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Moving from first-principles ML study into production-ready repositories—combining
            retrieval algorithms, typed FastAPI backends, and interactive tooling.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              {
                tag: 'AI / ML · Live',
                title: 'nanoGPT Lab & Attention Inspector',
                status: 'Shipped',
                detail:
                  'From-scratch Char & BPE GPT models trained on Indian lyrical poetry, FastAPI SSE streaming, and causal self-attention heatmaps.',
                liveUrl: 'https://nanogpt-lab.vercel.app',
                repoUrl: 'https://github.com/Bharat270106/nanogpt-lab',
              },
              {
                tag: 'Applied AI + Backend · Live',
                title: 'Hybrid RAG Codebase & Docs Assistant',
                status: 'Shipped',
                detail:
                  'FastAPI + Neon pgvector (HNSW + BM25 RRF) with exact file:line citations, /eval benchmark harness (MRR@10 0.748, 100% Recall@10), and React UI.',
                liveUrl: 'https://hybrid-rag-assistant.vercel.app',
                repoUrl: 'https://github.com/Bharat270106/hybrid-rag-assistant',
              },
              {
                tag: 'SWE',
                title: 'Algorithm Pattern Notes & Tracker',
                status: 'Ongoing',
                detail:
                  'Structured solutions and complexity notes for recurring DSA patterns encountered on LeetCode.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-black/40 p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-indigo-300">{item.tag}</span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                        item.status === 'Shipped'
                          ? 'border-emerald-400/35 bg-emerald-400/15 text-emerald-300'
                          : 'border-white/10 bg-white/5 text-zinc-300'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h4 className="font-display mt-3 text-base font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
                </div>
                {(item.liveUrl || item.repoUrl) && (
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3 text-xs">
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-emerald-300 hover:text-emerald-200"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-sky-300 hover:text-sky-200"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.article>
      </div>
    </section>
  );
}
