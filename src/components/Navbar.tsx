import { Disc3, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Labs', href: '#labs' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ isMusicPlaying, onToggleMusic, onOpenResume }: NavbarProps) {
  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#0C0C0C]/75 backdrop-blur-md"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-10"
      >
        <a
          href="#top"
          className="font-display text-sm font-bold tracking-widest text-white uppercase transition-opacity hover:opacity-80"
        >
          Bharat<span className="text-sky-400">.</span>
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-[0.14em] text-zinc-300 uppercase transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-sky-300 uppercase transition-colors hover:border-sky-400/60 hover:bg-sky-400/20 hover:text-white cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? 'Pause focus music' : 'Play focus music'}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium tracking-wider uppercase transition-colors cursor-pointer ${
              isMusicPlaying
                ? 'border-sky-400/50 bg-sky-400/15 text-sky-300'
                : 'border-white/15 bg-white/5 text-zinc-300 hover:border-white/30 hover:text-white'
            }`}
          >
            <Disc3 className={`h-3.5 w-3.5 ${isMusicPlaying ? 'animate-spin' : ''}`} />
            <span>{isMusicPlaying ? 'Vibing' : 'Music'}</span>
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
