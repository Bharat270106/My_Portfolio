import { useEffect, useRef } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { RESUME_DATA } from '../data/resumeData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) {
        dialog.showModal();
      }
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
    } else if (shouldReduceMotion && dialog.open) {
      dialog.close();
      document.documentElement.style.overflow = '';
      previousFocusRef.current?.focus?.();
    }

    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [isOpen, shouldReduceMotion]);

  function handleExitComplete() {
    const dialog = dialogRef.current;
    if (!isOpen && dialog?.open) {
      dialog.close();
      document.documentElement.style.overflow = '';
      previousFocusRef.current?.focus?.();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 m-auto max-h-[92vh] w-[min(94vw,920px)] overflow-hidden rounded-3xl border border-white/15 bg-[#0E1015]/95 p-0 text-slate-900 shadow-[0_30px_100px_rgba(0,0,0,0.85)] backdrop:bg-black/75 backdrop:backdrop-blur-md open:flex open:flex-col"
    >
      <AnimatePresence onExitComplete={handleExitComplete}>
        {isOpen && (
          <motion.div
            key="resume-sheet-container"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[92vh] flex-col overflow-hidden"
          >
            {/* Top Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0C0C0C]/90 px-4 py-3 text-white sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h2 id="resume-modal-title" className="font-display text-sm font-bold tracking-wide">
                    {PROFILE.fullName} — Resume
                  </h2>
                  <p className="font-mono text-[11px] text-zinc-400">
                    ATS-Ready 1-Page A4 PDF · {PROFILE.targetRole}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_DATA.pdfPath}
                  download={RESUME_DATA.pdfFileName}
                  className="glow-cta inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-400 to-amber-300 px-3.5 py-1.5 text-xs font-bold text-zinc-950 transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={RESUME_DATA.pdfPath}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white sm:inline-flex"
                >
                  <span>Open Raw PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-zinc-300 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Paper Resume Sheet */}
            <div className="overflow-y-auto bg-zinc-900/70 p-3 sm:p-6">
              <article className="mx-auto max-w-[790px] rounded-lg bg-white p-6 text-slate-900 shadow-xl sm:p-10">
                <header className="border-b-2 border-slate-900 pb-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                      {PROFILE.fullName.toUpperCase()}
                    </h3>
                    <span className="rounded border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-800">
                      {PROFILE.targetRole}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-700">
                    <span>
                      <strong className="text-slate-900">Location:</strong> {RESUME_DATA.location}
                    </span>
                    <span>
                      <strong className="text-slate-900">Phone:</strong>{' '}
                      <a href={RESUME_DATA.phoneHref} className="text-sky-700 hover:underline">
                        {RESUME_DATA.phoneDisplay}
                      </a>
                    </span>
                    <span>
                      <strong className="text-slate-900">Email:</strong>{' '}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sky-700 hover:underline"
                      >
                        {PROFILE.email}
                      </a>
                    </span>
                    <span>
                      <strong className="text-slate-900">Portfolio:</strong>{' '}
                      <a
                        href={RESUME_DATA.portfolioUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sky-700 hover:underline"
                      >
                        {RESUME_DATA.portfolioDisplay}
                      </a>
                    </span>
                    {PROFILE.links
                      .filter((link) => link.kind !== 'email')
                      .map((link) => (
                        <span key={link.label}>
                          <strong className="text-slate-900">{link.label}:</strong>{' '}
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sky-700 hover:underline"
                          >
                            {link.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                          </a>
                        </span>
                      ))}
                  </div>
                </header>

                <section className="mt-4">
                  <h4 className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest text-sky-800 uppercase">
                    <span>Engineering Profile</span>
                    <span className="h-px flex-1 bg-slate-300" />
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                    {RESUME_DATA.summary}
                  </p>
                </section>

                <section className="mt-4">
                  <h4 className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest text-sky-800 uppercase">
                    <span>Technical Skills</span>
                    <span className="h-px flex-1 bg-slate-300" />
                  </h4>
                  <div className="mt-1.5 space-y-1">
                    {RESUME_DATA.skills.map((row) => (
                      <div
                        key={row.category}
                        className="grid grid-cols-1 gap-0.5 text-xs sm:grid-cols-[170px_1fr] sm:gap-3"
                      >
                        <span className="font-bold text-slate-900">{row.category}</span>
                        <span className="text-slate-700">{row.items}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-4">
                  <h4 className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest text-sky-800 uppercase">
                    <span>Featured Projects &amp; Deep Dives</span>
                    <span className="h-px flex-1 bg-slate-300" />
                  </h4>
                  <div className="mt-2 space-y-3.5">
                    {RESUME_DATA.projects.map((project) => (
                      <div key={project.title}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h5 className="text-sm font-bold text-slate-950">{project.title}</h5>
                          <span className="font-mono text-[11px] font-medium text-sky-700">
                            {project.links.map((link, idx) => (
                              <span key={link.label}>
                                {idx > 0 ? ' · ' : ''}
                                <a
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="hover:underline"
                                >
                                  {link.label}
                                </a>
                              </span>
                            ))}
                          </span>
                        </div>
                        <p className="font-mono text-[11px] text-slate-500">{project.stack}</p>
                        <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                          {project.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="mt-4">
                  <h4 className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest text-sky-800 uppercase">
                    <span>Active Build Roadmap</span>
                    <span className="h-px flex-1 bg-slate-300" />
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                    {RESUME_DATA.roadmap.map((item) => (
                      <li key={item.title}>
                        <strong className="text-slate-900">{item.title}:</strong> {item.detail}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mt-4">
                  <h4 className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest text-sky-800 uppercase">
                    <span>Education</span>
                    <span className="h-px flex-1 bg-slate-300" />
                  </h4>
                  <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-slate-950">
                      {RESUME_DATA.education.university}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {RESUME_DATA.education.status}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-800">
                    {RESUME_DATA.education.degree} ·{' '}
                    <strong className="text-slate-950">CGPA: {RESUME_DATA.education.cgpa}</strong>
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    <strong className="text-slate-900">Relevant Coursework:</strong>{' '}
                    {RESUME_DATA.education.coursework}
                  </p>
                </section>
              </article>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
