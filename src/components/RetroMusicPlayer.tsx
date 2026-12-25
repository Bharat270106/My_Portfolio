import { useRef, useState } from 'react';
import { Pause, Play, Plug, SkipBack, SkipForward, Unplug, Volume2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { AMBIENT_TRACKS, type AmbientTrack } from '../data/portfolioData';

interface RetroMusicPlayerProps {
  isPlaying: boolean;
  activeTrack: AmbientTrack;
  trackIndex: number;
  volume: number;
  currentTime: number;
  duration: number;
  onPlay: () => void;
  onPause: () => void;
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
  isPlaying,
  activeTrack,
  trackIndex,
  volume,
  currentTime,
  duration,
  onPlay,
  onPause,
  onTogglePlay,
  onNextTrack,
  onPrevTrack,
  onSelectTrack,
  onSeek,
  onVolumeChange,
}: RetroMusicPlayerProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isCordHovered, setIsCordHovered] = useState(false);
  const [cordStatus, setCordStatus] = useState<'idle' | 'hover-paused' | 'click-paused'>('idle');
  const lastHoverPauseAtRef = useRef<number>(0);

  const isCordPulled = !isPlaying || isCordHovered;

  function handleCordMouseEnter() {
    setIsCordHovered(true);
    if (isPlaying) {
      lastHoverPauseAtRef.current = Date.now();
      setCordStatus('hover-paused');
      onPause();
    }
  }

  function handleCordMouseLeave() {
    setIsCordHovered(false);
  }

  function handleCordClick() {
    if (isPlaying) {
      setCordStatus('click-paused');
      onPause();
      return;
    }

    // If user just entered and immediately clicked the cord to pause, keep it paused.
    if (Date.now() - lastHoverPauseAtRef.current < 450) {
      setCordStatus('click-paused');
      return;
    }

    setCordStatus('idle');
    onPlay();
  }

  const statusLabel = isPlaying
    ? 'ON AIR · PLUGGED'
    : cordStatus === 'hover-paused'
      ? 'CORD HOVERED · PAUSED'
      : cordStatus === 'click-paused'
        ? 'CORD UNPLUGGED · PAUSED'
        : 'STANDBY';

  const cordHint = isPlaying
    ? 'Hover or click cord to pause'
    : cordStatus === 'hover-paused'
      ? 'Paused on cord hover — click cord or Play to resume'
      : 'Unplugged — click cord or Play to resume';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: 0.08 }}
      className="spatial-card relative overflow-hidden rounded-3xl border-white/12 bg-gradient-to-b from-white/[0.06] to-black/70 p-4 sm:p-5"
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
              isPlaying
                ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]'
                : 'bg-amber-300/70'
            }`}
          />
          <p className="font-mono text-[10px] tracking-[0.18em] text-amber-300 uppercase">
            Retro Audio Deck · MK-V
          </p>
        </div>
        <span
          className={`rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wider ${
            isPlaying
              ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
              : 'border-amber-300/30 bg-amber-300/10 text-amber-200'
          }`}
        >
          {statusLabel}
        </span>
      </div>

      {/* Main Turntable + OLED Readout */}
      <div className="mt-3.5 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#08090C]/90 p-4 sm:flex-row sm:items-center">
        {/* Vinyl Turntable & Tonearm */}
        <div className="relative mx-auto flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#0D0F14] p-2 shadow-inner sm:mx-0">
          {/* Spinning Vinyl Record */}
          <div
            style={{
              animationPlayState: isPlaying ? 'running' : 'paused',
              background:
                'repeating-radial-gradient(circle at center, #14161c 0px, #14161c 2px, #090a0d 3px, #090a0d 5px)',
            }}
            className="animate-vinyl relative flex h-22 w-22 items-center justify-center rounded-full border border-white/15 shadow-[0_0_24px_rgba(0,0,0,0.8)]"
          >
            {/* Subtle vinyl sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/[0.06] to-transparent"
            />
            {/* Center Label */}
            <div className="flex h-8 w-8 flex-col items-center justify-center rounded-full border border-amber-200/40 bg-gradient-to-br from-sky-400 to-amber-300 text-[9px] font-black text-zinc-950 shadow">
              <span className="font-mono leading-none">
                {String(trackIndex + 1).padStart(2, '0')}
              </span>
            </div>
            {/* Spindle dot */}
            <span className="absolute h-1.5 w-1.5 rounded-full bg-zinc-950 ring-1 ring-white/50" />
          </div>

          {/* Tonearm Pivot (top-right corner) */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ rotate: isPlaying ? 21 : -5 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.01 }
                : { type: 'spring', bounce: 0.16, visualDuration: 0.4 }
            }
            style={{ transformOrigin: '80% 18%' }}
            className="pointer-events-none absolute -top-1 -right-1 h-20 w-10"
          >
            <svg viewBox="0 0 40 80" className="h-full w-full drop-shadow">
              <circle cx="31" cy="14" r="6" fill="#27272a" stroke="#71717a" strokeWidth="1.5" />
              <circle cx="31" cy="14" r="2.2" fill="#fbbf24" />
              <path
                d="M31 14 L26 48 L17 65"
                fill="none"
                stroke="#d4d4d8"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="11"
                y="62"
                width="8"
                height="11"
                rx="1.5"
                transform="rotate(24 15 67)"
                fill={isPlaying ? '#38bdf8' : '#71717a'}
              />
            </svg>
          </motion.div>
        </div>

        {/* Right OLED Screen: Title, Artist, EQ, Seek */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-mono text-[10px] tracking-wider text-sky-400 uppercase">
                CH {String(trackIndex + 1).padStart(2, '0')} /{' '}
                {String(AMBIENT_TRACKS.length).padStart(2, '0')} · {activeTrack.mood}
              </p>
              <h3 className="font-display mt-0.5 truncate text-xl font-extrabold text-white">
                {activeTrack.title}
              </h3>
              <p className="truncate text-xs text-zinc-400">{activeTrack.artist}</p>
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
                    isPlaying && !shouldReduceMotion
                      ? { scaleY: [0.28, height, 0.44, height * 0.85, 0.28] }
                      : { scaleY: 0.24 }
                  }
                  transition={
                    isPlaying && !shouldReduceMotion
                      ? {
                          duration: 0.85 + i * 0.11,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                      : { duration: 0.2 }
                  }
                  style={{ originY: 1 }}
                  className="h-5 w-1 rounded-full bg-gradient-to-t from-amber-300 to-sky-400"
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
              value={duration > 0 ? Math.min(currentTime, duration) : 0}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label="Seek track position"
              disabled={duration <= 0}
              className="h-1.5 w-full cursor-pointer accent-amber-300 disabled:cursor-default disabled:opacity-50"
            />
            <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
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
              onClick={() => {
                setCordStatus('idle');
                onSelectTrack(idx);
              }}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                isCurrent
                  ? 'border-amber-300/60 bg-amber-300/15 font-semibold text-amber-200'
                  : 'border-white/10 bg-black/40 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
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
            onClick={() => {
              setCordStatus('idle');
              onPrevTrack();
            }}
            aria-label="Previous song"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setCordStatus('idle');
              onTogglePlay();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-sky-400 px-4 py-2 text-xs font-bold text-zinc-950 transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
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
            onClick={() => {
              setCordStatus('idle');
              onNextTrack();
            }}
            aria-label="Next song"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-200 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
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
            onChange={(e) => onVolumeChange(Number(e.target.value))}
            aria-label="Music volume"
            className="h-1.5 w-20 accent-sky-400 cursor-pointer"
          />
        </label>
      </div>

      {/* Interactive Power / Audio Cord (Hover or Click to Pause / Resume) */}
      <div className="mt-4 border-t border-white/10 pt-3">
        <button
          type="button"
          data-testid="retro-cord"
          onMouseEnter={handleCordMouseEnter}
          onMouseLeave={handleCordMouseLeave}
          onClick={handleCordClick}
          aria-label={
            isPlaying
              ? 'Audio cord plugged in. Hover or click cord to pause music.'
              : 'Audio cord unplugged. Click cord to plug in and play music.'
          }
          className={`group flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
            isPlaying
              ? 'border-sky-400/25 bg-black/50 hover:border-amber-300/60 hover:bg-amber-300/10'
              : 'border-amber-300/35 bg-amber-300/[0.06] hover:border-sky-400/60 hover:bg-sky-400/10'
          }`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                isPlaying
                  ? 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300'
                  : 'border-amber-300/40 bg-amber-300/15 text-amber-200'
              }`}
            >
              {isPlaying ? <Plug className="h-3.5 w-3.5" /> : <Unplug className="h-3.5 w-3.5" />}
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold tracking-wider text-zinc-200 uppercase">
                AUX / PWR CORD
              </p>
              <p className="truncate text-[11px] text-zinc-400">{cordHint}</p>
            </div>
          </div>

          {/* Animated SVG Jack + Braided Cord */}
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
                stroke={isPlaying ? '#38bdf8' : '#fcd34d'}
                strokeWidth="1.5"
              />
              <circle cx="11" cy="16" r="3.5" fill={isPlaying ? '#34d399' : '#52525b'} />

              {/* Animated Plug + Curved Cord */}
              <motion.g
                initial={false}
                animate={{
                  x: isCordPulled ? 16 : 0,
                  y: isCordPulled ? 3 : 0,
                }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.01 }
                    : { type: 'spring', bounce: 0.25, visualDuration: 0.32 }
                }
              >
                {/* Plug Tip */}
                <rect x="16" y="13.5" width="9" height="5" rx="1" fill="#e4e4e7" />
                {/* Plug Barrel */}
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
                <line x1="30" y1="11.5" x2="30" y2="20.5" stroke="#fbbf24" strokeWidth="1.5" />
                {/* Braided Cable */}
                <path
                  d={
                    isCordPulled
                      ? 'M42 16 C 68 16, 84 26, 124 22'
                      : 'M42 16 C 72 16, 92 16, 124 16'
                  }
                  fill="none"
                  stroke={isPlaying ? '#38bdf8' : '#fbbf24'}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d={
                    isCordPulled
                      ? 'M42 16 C 68 16, 84 26, 124 22'
                      : 'M42 16 C 72 16, 92 16, 124 16'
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
