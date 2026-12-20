import {
  ArrowUpRight,
  Brain,
  Code2,
  GraduationCap,
  Headphones,
  Pause,
  Play,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AMBIENT_TRACKS, type AmbientTrack, PROFILE } from '../data/portfolioData';

interface AboutMusicBentoProps {
  isPlaying: boolean;
  activeTrack: AmbientTrack;
  volume: number;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onVolumeChange: (val: number) => void;
}

const EQ_BARS = [0.45, 0.9, 0.65, 1.0, 0.55, 0.8, 0.5];

export function AboutMusicBento({
  isPlaying,
  activeTrack,
  volume,
  onTogglePlay,
  onNextTrack,
  onVolumeChange,
}: AboutMusicBentoProps) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24">
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-sky-400 uppercase">
            01 / About &amp; Mindset
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Curious by default.
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-400">
          Focused on learning deep technical foundations properly—from breaking down LeetCode
          problems to implementing transformer blocks line by line.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Main Bio Spatial Card */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="spatial-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-300">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Parul University · 6th Semester</span>
          </div>

          <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Turning curiosity into problem-solving discipline.
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
            I&apos;m <span className="font-semibold text-white">{PROFILE.fullName}</span>, an
            undergraduate engineering student actively seeking an{' '}
            <span className="text-sky-300">AI/ML or Software Development Internship</span>. I thrive
            when dissecting unfamiliar systems—whether it&apos;s optimizing an algorithm&apos;s time
            complexity or tracing how matrix multiplications power causal self-attention in Andrej
            Karpathy&apos;s <span className="font-mono text-amber-300">nanoGPT</span>.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <Brain className="mb-2 h-4 w-4 text-sky-400" />
              <p className="font-display text-sm font-bold text-white">Fast Learner</p>
              <p className="mt-1 text-xs text-zinc-400">
                Quickly adapts to new papers, frameworks, and team codebases.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <Code2 className="mb-2 h-4 w-4 text-amber-300" />
              <p className="font-display text-sm font-bold text-white">Problem Solver</p>
              <p className="mt-1 text-xs text-zinc-400">
                Breaks ambiguous bugs into clear, testable logical steps.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
              <Headphones className="mb-2 h-4 w-4 text-indigo-400" />
              <p className="font-display text-sm font-bold text-white">Deep Focus</p>
              <p className="mt-1 text-xs text-zinc-400">
                Long coding &amp; study sessions fueled by music and steady iteration.
              </p>
            </div>
          </div>
        </motion.article>

        {/* Right Column: Music Player + LeetCode Card */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Interactive Web Audio Music & Flow Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="spatial-card relative overflow-hidden rounded-3xl p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-amber-300 uppercase">
                  Music &amp; Flow State
                </p>
                <h3 className="font-display mt-1 text-xl font-bold text-white">
                  {activeTrack.title}
                </h3>
                <p className="text-xs text-zinc-400">
                  {activeTrack.mood} · {activeTrack.bpm} BPM · Web Audio Synth
                </p>
              </div>

              {/* Animated Equalizer */}
              <div
                aria-hidden="true"
                className="flex h-9 items-end gap-1 rounded-xl border border-white/10 bg-black/40 px-2.5 py-2"
              >
                {EQ_BARS.map((height, i) => (
                  <motion.span
                    key={i}
                    animate={
                      isPlaying
                        ? {
                            scaleY: [0.3, height, 0.45, height * 0.85, 0.3],
                          }
                        : { scaleY: 0.25 }
                    }
                    transition={
                      isPlaying
                        ? {
                            duration: 0.9 + i * 0.12,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                        : { duration: 0.25 }
                    }
                    style={{ originY: 1 }}
                    className="h-5 w-1 rounded-full bg-gradient-to-t from-sky-400 to-amber-300"
                  />
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onTogglePlay}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause Vibe</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Play Focus Synth</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onNextTrack}
                  aria-label="Next ambient track"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                >
                  <SkipForward className="h-3.5 w-3.5" />
                  <span>
                    {AMBIENT_TRACKS.findIndex((t) => t.id === activeTrack.id) + 1}/
                    {AMBIENT_TRACKS.length}
                  </span>
                </button>
              </div>

              <label className="flex items-center gap-2 text-xs text-zinc-400">
                <Volume2 className="h-3.5 w-3.5 text-zinc-400" />
                <input
                  type="range"
                  min={0.05}
                  max={0.45}
                  step={0.05}
                  value={volume}
                  onChange={(e) => onVolumeChange(Number(e.target.value))}
                  aria-label="Ambient synth volume"
                  className="h-1.5 w-20 accent-sky-400 cursor-pointer"
                />
              </label>
            </div>
          </motion.div>

          {/* LeetCode Problem Solving Card */}
          <motion.a
            href="https://leetcode.com/u/Bharat_02701/"
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="spatial-card group flex flex-1 flex-col justify-between rounded-3xl p-6 transition-colors hover:border-amber-300/40"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-amber-300 uppercase">
                Problem Solving Profile
              </span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
            </div>
            <div className="mt-4">
              <h3 className="font-display text-2xl font-bold text-white">
                LeetCode · Bharat_02701
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Practicing arrays, trees, graphs, recursion, and dynamic programming with a focus
                on clean edge-case handling and optimal complexity.
              </p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
