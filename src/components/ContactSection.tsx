import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, FileText, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <footer id="contact" className="relative mx-auto max-w-6xl px-4 pt-12 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="spatial-card relative overflow-hidden rounded-[2.5rem] px-6 py-14 text-center sm:px-12 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-400/20 blur-[100px]"
        />

        <p className="font-mono text-xs tracking-widest text-sky-400 uppercase">
          05 / Open for Internships
        </p>
        <h2 className="hero-gradient-text font-display mx-auto mt-3 max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">
          Ready to learn fast and contribute.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Looking for <span className="text-white">AI/ML</span> or{' '}
          <span className="text-white">Software Development</span> internship opportunities where I
          can solve real engineering problems, ship clean code, and grow with a strong team.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="glow-cta inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-amber-300 px-6 py-3 text-sm font-bold text-zinc-950 transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <Mail className="h-4 w-4" />
            <span>Email Me</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/10 px-5 py-3 text-sm font-semibold text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-sky-400/20 hover:text-white cursor-pointer"
          >
            <FileText className="h-4 w-4" />
            <span>View Resume</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Copy className="h-4 w-4 text-sky-400" />
            )}
            <span>{copied ? 'Copied!' : PROFILE.email}</span>
          </button>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5 border-t border-white/10 pt-8 text-xs text-zinc-400">
          <a
            href="https://github.com/Bharat270106"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/bharat-patel-9002aa31a/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href="https://leetcode.com/u/Bharat_02701/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            <Code2 className="h-4 w-4" />
            <span>LeetCode</span>
          </a>
        </div>
      </motion.div>

      <div className="mt-8 flex flex-col items-center justify-between gap-2 px-2 text-xs text-zinc-500 sm:flex-row">
        <p>© {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.university}</p>
        <p className="font-mono">Built with React, Tailwind &amp; Motion</p>
      </div>
    </footer>
  );
}
