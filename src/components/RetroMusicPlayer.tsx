import { Pause, Play, Plug, Power, SkipBack, SkipForward, Unplug, Volume2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { AMBIENT_TRACKS, type AmbientTrack } from '../data/portfolioData';

interface RetroMusicPlayerProps {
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

const EQ_BARS = [0.42, 0.92, 0.68, 1.0, 0.56, 0.84, 0.48];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function RetroMusicPlayer({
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
}: RetroMusicPlayerProps) {
  const shouldReduceMotion = useReducedMotion();

  const statusLabel = !isPowered
    ? 'POWER OFF'
    : isPlaying
      ? 'ON AIR · PLAYING'
      : 'POWER ON · READY';

  const cordHint = isPowered
    ? 'Power cord connected — click cord to unplug & power off'
    : 'Plug in power cord to turn on the retro music system';

  const pickarmHint = !isPowered
    ? 'Connect power cord first'
    : isPlaying
      ? 'Click pickarm to lift & pause'
      : 'Click pickarm to drop needle & play';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: 0.08 }}
      className={`spatial-card relative overflow-hidden rounded-3xl bg-gradient-to-b from-white/[0.06] to-black/75 p-4 transition-colors duration-300 sm:p-5 ${
        isPowered ? 'border-sky-400/25' : 'border-white/10'
      }`}
    >
      {/* Subtle machined retro corner rivets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-1.5 w-1.5 rounded-full bg-white/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-1.5 w-1.5 rounded-full bg-white/20"
      />

      {/* Top Retro Deck Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full transition-colors ${
              !isPowered
                ? 'bg-zinc-600'
                : isPlaying
                  ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]'
                  : 'bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.75)]'
            }`}
          />
          <p className="font-mono text-[10px] tracking-[0.18em] text-amber-300 uppercase">
            Retro Audio Deck · MK-V
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider ${
            !isPowered
              ? 'border-white/10 bg-white/5 text-zinc-400'
              : isPlaying
                ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
                : 'border-amber-300/35 bg-amber-300/10 text-amber-200'
          }`}
        >
          <Power className="h-2.5 w-2.5" />
          <span>{statusLabel}</span>
        </span>
      </div>

      {/* Main Turntable + OLED Readout */}
      <div
        className={`mt-3.5 flex flex-col gap-4 rounded-2xl border p-4 transition-opacity duration-300 sm:flex-row sm:items-center ${
          isPowered
            ? 'border-white/12 bg-[#08090C]/95 opacity-100'
            : 'border-white/5 bg-[#060709]/90 opacity-55'
        }`}
      >
        {/* Vinyl Turntable & Interactive Pickarm */}
        <div className="flex flex-col items-center gap-1.5 sm:shrink-0">
          <div className="relative flex h-32 w-32 items-center justify-center rounded-2xl border border-white/10 bg-[#0D0F14] p-2 shadow-inner">
            {/* Active glow behind spinning disc */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-3 rounded-full blur-md transition-opacity duration-500 ${
                isPowered && isPlaying
                  ? 'bg-gradient-to-tr from-sky-400/35 to-amber-300/35 opacity-100'
                  : 'opacity-0'
              }`}
            />

            {/* Spinning Picture-Disc Vinyl with Dedicated Song Cover Art */}
            <div
              style={{
                animationPlayState: isPowered && isPlaying ? 'running' : 'paused',
              }}
              className="animate-vinyl relative flex h-26 w-26 items-center justify-center overflow-hidden rounded-full border-[3px] border-[#151821] bg-[#0B0D12] shadow-[0_0_24px_rgba(0,0,0,0.85)] ring-1 ring-white/15"
            >
              <img
                src={activeTrack.cover}
                alt={`${activeTrack.title} cover art`}
                draggable={false}
                className={`h-full w-full rounded-full object-cover select-none transition-all duration-300 ${
                  isPowered ? 'brightness-100 saturate-100' : 'brightness-50 saturate-50'
                }`}
              />
              {/* Translucent vinyl groove overlay */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    'repeating-radial-gradient(circle at center, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 3px, rgba(0,0,0,0.34) 4px, rgba(0,0,0,0) 5px)',
                }}
                className="pointer-events-none absolute inset-0 rounded-full"
              />
              {/* Outer vinyl rim & subtle sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border-4 border-black/45 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
              />
              {/* Center Spindle Ring & Hole */}
              <div className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full border border-amber-200/80 bg-[#08090C]/90 shadow">
                <span className="h-2 w-2 rounded-full bg-zinc-950 ring-1 ring-white/60" />
              </div>
            </div>

            {/* Interactive Clickable Pickarm (Play / Pause) */}
            <motion.button
              type="button"
              data-testid="pickarm-toggle"
              disabled={!isPowered}
              onClick={onTogglePlay}
              title={pickarmHint}
              aria-label={pickarmHint}
              initial={false}
              animate={{ rotate: isPowered && isPlaying ? 21 : -6 }}
              whileHover={isPowered && !shouldReduceMotion ? { scale: 1.06 } : undefined}
              whileTap={isPowered && !shouldReduceMotion ? { scale: 0.96 } : undefined}
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : { type: 'spring', bounce: 0.18, visualDuration: 0.36 }
              }
              style={{ transformOrigin: '78% 17%' }}
              className={`group absolute -top-1 -right-1 z-20 h-24 w-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-lg ${
                isPowered ? 'cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              <svg viewBox="0 0 48 96" className="h-full w-full drop-shadow-md">
                {/* Pivot Base */}
                <circle
                  cx="37"
                  cy="16"
                  r="7.5"
                  fill="#27272a"
                  stroke={isPowered ? '#38bdf8' : '#52525b'}
                  strokeWidth="1.6"
                />
                <circle cx="37" cy="16" r="2.6" fill={isPowered ? '#fbbf24' : '#71717a'} />
                {/* Tonearm Tube */}
                <path
                  d="M37 16 L31 56 L20 75"
                  fill="none"
                  stroke={isPowered ? '#f4f4f5' : '#71717a'}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Cartridge / Headshell Grip */}
                <rect
                  x="13"
                  y="71"
                  width="10"
                  height="13"
                  rx="2"
                  transform="rotate(24 18 77)"
                  fill={!isPowered ? '#52525b' : isPlaying ? '#38bdf8' : '#fbbf24'}
                  stroke="#09090b"
                  strokeWidth="1"
                />
                {/* Finger Lift Tab */}
                <path
                  d="M24 72 L29 74"
                  stroke={isPowered ? '#fbbf24' : '#71717a'}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </motion.button>
          </div>

          <span className="font-mono text-[10px] text-zinc-400">
            {isPowered ? (isPlaying ? 'Pickarm: Engaged' : 'Click pickarm to play') : 'Deck offline'}
          </span>
        </div>

        {/* Right OLED Screen: Title, Artist, EQ, Seek */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[10px] tracking-wider text-sky-400 uppercase">
                {isPowered
                  ? `CH ${String(trackIndex + 1).padStart(2, '0')} / ${String(AMBIENT_TRACKS.length).padStart(2, '0')} · ${activeTrack.mood}`
                  : 'NO POWER · STANDBY'}
              </p>
              <h3 className="font-display mt-0.5 truncate text-xl font-extrabold text-white">
                {isPowered ? activeTrack.title : 'Retro Deck Off'}
              </h3>
              <p className="truncate text-xs text-zinc-400">
                {isPowered ? activeTrack.artist : 'Connect power cord below to boot'}
              </p>
            </div>

            {/* Retro Equalizer Bars */}
            <div
              aria-hidden="true"
              className="flex h-9 shrink-0 items-end gap-1 rounded-xl border border-white/10 bg-black/60 px-2 py-2"
            >
              {EQ_BARS.map((height, i) => (
                <motion.span
                  key={i}
                  animate={
                    isPowered && isPlaying && !shouldReduceMotion
                      ? { scaleY: [0.28, height, 0.44, height * 0.85, 0.28] }
                      : { scaleY: 0.22 }
                  }
                  transition={
                    isPowered && isPlaying && !shouldReduceMotion
                      ? {
                          duration: 0.85 + i * 0.11,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                      : { duration: 0.2 }
                  }
                  style={{ originY: 1 }}
                  className={`h-5 w-1 rounded-full ${
                    isPowered
                      ? 'bg-gradient-to-t from-amber-300 to-sky-400'
                      : 'bg-zinc-700'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Seek / Progress Scrub Bar */}
          <div className="mt-3">
            <input
              type="range"
              min={0}
              max={duration > 0 ? duration : 100}
              step={1}
              value={isPowered && duration > 0 ? Math.min(currentTime, duration) : 0}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label="Seek track position"
              disabled={!isPowered || duration <= 0}
              className="h-1.5 w-full cursor-pointer accent-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
            />
            <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span>{isPowered ? formatTime(currentTime) : '--:--'}</span>
              <span>{isPowered ? formatTime(duration) : '--:--'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Retro Track Selector Pills (01 - 05) */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {AMBIENT_TRACKS.map((track, idx) => {
          const isCurrent = idx === trackIndex;
          return (
            <button
              key={track.id}
              type="button"
              disabled={!isPowered}
              onClick={() => onSelectTrack(idx)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                !isPowered
                  ? 'border-white/5 bg-black/30 text-zinc-600 cursor-not-allowed'
                  : isCurrent
                    ? 'border-amber-300/60 bg-amber-300/15 font-semibold text-amber-200 cursor-pointer'
                    : 'border-white/10 bg-black/40 text-zinc-400 hover:border-white/25 hover:text-zinc-200 cursor-pointer'
              }`}
            >
              {String(idx + 1).padStart(2, '0')} · {track.title}
            </button>
          );
        })}
      </div>

      {/* Transport Buttons + Volume Fader */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={!isPowered}
            onClick={onPrevTrack}
            aria-label="Previous song"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/35 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            disabled={!isPowered}
            onClick={onTogglePlay}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-sky-400 px-4 py-2 text-xs font-bold text-zinc-950 transition-transform hover:scale-[1.03] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:scale-100 cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Play Song</span>
              </>
            )}
          </button>

          <button
            type="button"
            disabled={!isPowered}
            onClick={onNextTrack}
            aria-label="Next song"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/35 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>
        </div>

        <label className="flex items-center gap-2 text-xs text-zinc-400">
          <Volume2 className="h-3.5 w-3.5 text-zinc-400" />
          <input
            type="range"
            min={0.05}
            max={1}
            step={0.05}
            value={volume}
            disabled={!isPowered}
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            aria-label="Music volume"
            className="h-1.5 w-20 accent-sky-400 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
          />
        </label>
      </div>

      {/* Interactive Power Cord (Connect to Turn On / Unplug to Turn Off) */}
      <div className="mt-4 border-t border-white/10 pt-3">
        <button
          type="button"
          data-testid="retro-cord"
          onClick={onTogglePower}
          aria-label={
            isPowered
              ? 'Power cord connected. Click to unplug and turn off retro music system.'
              : 'Power cord unplugged. Click to connect power cord and turn on retro music system.'
          }
          className={`group flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
            isPowered
              ? 'border-emerald-400/35 bg-emerald-400/[0.06] hover:border-amber-300/60 hover:bg-amber-300/10'
              : 'border-amber-300/45 bg-amber-300/[0.08] hover:border-sky-400/65 hover:bg-sky-400/10'
          }`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                isPowered
                  ? 'border-emerald-400/45 bg-emerald-400/15 text-emerald-300'
                  : 'border-amber-300/45 bg-amber-300/15 text-amber-200'
              }`}
            >
              {isPowered ? <Plug className="h-3.5 w-3.5" /> : <Unplug className="h-3.5 w-3.5" />}
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold tracking-wider text-zinc-200 uppercase">
                POWER CORD · {isPowered ? 'CONNECTED' : 'UNPLUGGED'}
              </p>
              <p className="truncate text-[11px] text-zinc-400">{cordHint}</p>
            </div>
          </div>

          {/* Animated SVG Power Socket + Cord Plug */}
          <div aria-hidden="true" className="relative h-8 w-28 shrink-0 sm:w-32">
            <svg viewBox="0 0 130 32" className="h-full w-full overflow-visible">
              {/* Socket Housing on Left */}
              <rect
                x="2"
                y="7"
                width="18"
                height="18"
                rx="4"
                fill="#18181b"
                stroke={isPowered ? '#34d399' : '#fcd34d'}
                strokeWidth="1.5"
              />
              <circle cx="11" cy="16" r="3.5" fill={isPowered ? '#34d399' : '#52525b'} />

              {/* Animated Plug + Curved Power Cord */}
              <motion.g
                initial={false}
                animate={{
                  x: isPowered ? 0 : 18,
                  y: isPowered ? 0 : 3,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : { type: 'spring', bounce: 0.22, visualDuration: 0.34 }
                }
              >
                {/* Plug Prong Tip */}
                <rect x="16" y="13.5" width="9" height="5" rx="1" fill="#e4e4e7" />
                {/* Plug Housing */}
                <rect
                  x="24"
                  y="10"
                  width="18"
                  height="12"
                  rx="2.5"
                  fill="#27272a"
                  stroke="#a1a1aa"
                  strokeWidth="1.2"
                />
                <line
                  x1="30"
                  y1="11.5"
                  x2="30"
                  y2="20.5"
                  stroke={isPowered ? '#34d399' : '#fbbf24'}
                  strokeWidth="1.6"
                />
                {/* Braided Cable */}
                <path
                  d={
                    isPowered
                      ? 'M42 16 C 72 16, 92 16, 124 16'
                      : 'M42 16 C 68 16, 84 26, 124 22'
                  }
                  fill="none"
                  stroke={isPowered ? '#38bdf8' : '#fbbf24'}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d={
                    isPowered
                      ? 'M42 16 C 72 16, 92 16, 124 16'
                      : 'M42 16 C 68 16, 84 26, 124 22'
                  }
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  strokeLinecap="round"
                />
              </motion.g>
            </svg>
          </div>
        </button>
      </div>
    </motion.div>
  );
}
