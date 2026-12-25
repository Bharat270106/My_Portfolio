import { useEffect, useRef, useState } from 'react';
import { Check, Code2, Copy, FileText, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const MAGNET_PADDING = 150;
const MAGNET_STRENGTH = 3;

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const magnetRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0, active: false });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    function handleMouseMove(e: MouseEvent) {
      const el = magnetRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();

      const inBounds =
        e.clientX >= rect.left - MAGNET_PADDING &&
        e.clientX <= rect.right + MAGNET_PADDING &&
        e.clientY >= rect.top - MAGNET_PADDING &&
        e.clientY <= rect.bottom + MAGNET_PADDING;

      if (inBounds) {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        setOffset({
          x: (e.clientX - centerX) / MAGNET_STRENGTH,
          y: (e.clientY - centerY) / MAGNET_STRENGTH,
          active: true,
        });
      } else {
        setOffset((prev) => (prev.active ? { x: 0, y: 0, active: false } : prev));
      }
    }

    function handleMouseLeaveWindow() {
      setOffset((prev) => (prev.active ? { x: 0, y: 0, active: false } : prev));
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
    };
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <section
      id="top"
      className="relative flex h-screen min-h-[680px] w-full flex-col justify-between overflow-hidden bg-[#0C0C0C] px-5 pt-20 pb-8 sm:px-10 sm:pt-24 sm:pb-10"
    >
      {/* Massive Edge-to-Edge Headline (sits behind the z-10 hovering 3D character) */}
      <div className="relative flex w-full justify-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
          className="hero-gradient-text font-display text-center text-[13.5vw] leading-[0.86] font-black tracking-tight uppercase whitespace-nowrap select-none sm:text-[13vw] md:-mt-2"
        >
          HI, I&apos;M {PROFILE.firstName}
        </motion.h1>
      </div>

      {/* Floating Transparent 3D Character Cutout (Jack-3D magnetic hover behavior) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className="pointer-events-none absolute top-1/2 left-1/2 z-10 w-[270px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:w-[350px] sm:translate-y-0 md:w-[410px] lg:w-[460px]"
      >
        <div
          ref={magnetRef}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
            transition: offset.active
              ? 'transform 0.3s ease-out'
              : 'transform 0.6s ease-in-out',
            willChange: 'transform',
          }}
        >
          <img
            src="/avatar.png"
            alt="Bharat Patel 3D portrait"
            draggable={false}
            className="h-auto w-full select-none pointer-events-none"
          />
        </div>
      </motion.div>

      {/* Bottom HUD Row (z-20, matching Jack-3D bottom-left bio + bottom-right CTA) */}
      <div className="relative z-20 mt-auto flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="max-w-xs"
        >
          <p className="font-sans text-[11px] leading-relaxed font-medium tracking-wider text-zinc-300 uppercase sm:text-xs">
            6th Sem CSE student at Parul University · Problem solver · Learning AI/ML &amp;
            nanoGPT from first principles
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            <a
              href="https://github.com/Bharat270106"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/bharat-patel-9002aa31a/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://leetcode.com/u/Bharat_02701/"
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:border-amber-300/50 hover:text-amber-200"
            >
              <Code2 className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-wrap items-center gap-2.5 self-end"
        >
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/45 bg-black/65 px-4 py-2.5 text-xs font-semibold tracking-wider text-sky-300 uppercase backdrop-blur-md transition-colors hover:border-sky-400/75 hover:bg-black/80 hover:text-white cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-4 py-2.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition-colors hover:border-white/35 hover:text-white cursor-pointer"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-sky-400" />
            )}
            <span>{copied ? 'COPIED' : 'COPY EMAIL'}</span>
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="glow-cta inline-flex items-center gap-2 rounded-full border border-white/30 bg-gradient-to-r from-sky-500 via-indigo-500 to-amber-400 px-6 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition-transform hover:scale-[1.04] active:scale-[0.98]"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Contact Me</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
