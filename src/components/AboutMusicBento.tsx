import { ArrowUpRight, Brain, Code2, GraduationCap, Headphones } from 'lucide-react';
import { motion } from 'motion/react';
import { type AmbientTrack, PROFILE } from '../data/portfolioData';
import { RetroMusicPlayer } from './RetroMusicPlayer';

interface AboutMusicBentoProps {
  isPowered: boolean;
  isPlaying: boolean;
  activeTrack: AmbientTrack;
  trackIndex: number;
  volume: number;
  currentTime: number;
  duration: number;
  onTogglePower: () => void;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  onSelectTrack: (idx: number) => void;
  onSeek: (seconds: number) => void;
  onVolumeChange: (val: number) => void;
}

export function AboutMusicBento({
  isPowered,
  isPlaying,
  activeTrack,
  trackIndex,
  volume,
  currentTime,
  duration,
  onTogglePower,
  onTogglePlay,
  onNextTrack,
  onPrevTrack,
  onSelectTrack,
  onSeek,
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
            undergraduate engineering student focused on{' '}
            <span className="text-sky-300">AI/ML and Software Engineering</span>. I thrive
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

        {/* Right Column: Retro Music Player + LeetCode Card */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <RetroMusicPlayer
            isPowered={isPowered}
            isPlaying={isPlaying}
            activeTrack={activeTrack}
            trackIndex={trackIndex}
            volume={volume}
            currentTime={currentTime}
            duration={duration}
            onTogglePower={onTogglePower}
            onTogglePlay={onTogglePlay}
            onNextTrack={onNextTrack}
            onPrevTrack={onPrevTrack}
            onSelectTrack={onSelectTrack}
            onSeek={onSeek}
            onVolumeChange={onVolumeChange}
          />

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
