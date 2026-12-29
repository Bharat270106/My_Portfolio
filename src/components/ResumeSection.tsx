import { Download, ExternalLink, Eye, FileText, GraduationCap, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { RESUME_DATA } from '../data/resumeData';

interface ResumeSectionProps {
  onOpenResume: () => void;
}

export function ResumeSection({ onOpenResume }: ResumeSectionProps) {
  return (
    <section id="resume" className="mx-auto max-w-6xl px-4 py-20">
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-sky-400 uppercase">
            04 / Resume &amp; Credentials
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Recruiter-ready at a glance.
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-400">
          Single-page, ATS-parseable PDF summarizing my transformer internals work, software
          engineering stack, and CS fundamentals.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45 }}
        className="spatial-card relative overflow-hidden rounded-[2rem] border-sky-400/20 p-6 sm:p-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-sky-400/15 blur-[90px]"
        />

        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Snapshot Card */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 font-mono text-xs text-sky-300">
              <FileText className="h-3.5 w-3.5" />
              <span>{RESUME_DATA.pdfFileName} · 1-Page A4</span>
            </div>

            <h3 className="font-display mt-5 text-2xl font-extrabold text-white sm:text-3xl">
              {PROFILE.fullName} — {PROFILE.targetRole}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300">{RESUME_DATA.summary}</p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-sky-300">
                  <GraduationCap className="h-3.5 w-3.5" />
                  <span>Education</span>
                </div>
                <p className="font-display mt-1.5 text-sm font-bold text-white">
                  {RESUME_DATA.education.university}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  B.Tech CSE · CGPA {RESUME_DATA.education.cgpa}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-amber-300">Class of 2028</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-amber-300">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Location</span>
                </div>
                <p className="font-display mt-1.5 text-sm font-bold text-white">
                  {RESUME_DATA.location}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">Open to remote &amp; on-site</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                  <Phone className="h-3.5 w-3.5" />
                  <span>Direct Contact</span>
                </div>
                <a
                  href={RESUME_DATA.phoneHref}
                  className="font-display mt-1.5 block text-sm font-bold text-white transition-colors hover:text-sky-300"
                >
                  {RESUME_DATA.phoneDisplay}
                </a>
                <p className="mt-0.5 truncate text-xs text-zinc-400">{PROFILE.email}</p>
              </div>
            </div>
          </div>

          {/* Right: Actions + Core Highlights */}
          <div className="flex flex-col justify-between gap-5 rounded-3xl border border-white/10 bg-[#08080A] p-6 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                Included Sections
              </p>
              <ul className="mt-3 space-y-2 text-xs text-zinc-300">
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span>Hybrid RAG Codebase &amp; Docs Assistant</span>
                  <span className="font-mono text-emerald-300">Live · pgvector</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span>nanoGPT Lab &amp; Attention Inspector</span>
                  <span className="font-mono text-emerald-300">Live · PyTorch</span>
                </li>
                <li className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span>Spatial UI Portfolio &amp; Web Audio Synth</span>
                  <span className="font-mono text-indigo-300">React 19</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>DSA &amp; Complexity Workflow</span>
                  <span className="font-mono text-amber-300">LeetCode</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={RESUME_DATA.pdfPath}
                download={RESUME_DATA.pdfFileName}
                className="glow-cta inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-amber-300 px-5 py-3 text-xs font-bold tracking-wider text-zinc-950 uppercase transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF Resume</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-sky-400/50 hover:text-white cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 text-sky-400" />
                  <span>Preview</span>
                </button>

                <a
                  href={RESUME_DATA.pdfPath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
                >
                  <span>Open PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
