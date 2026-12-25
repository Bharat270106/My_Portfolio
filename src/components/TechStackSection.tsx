import { motion } from 'motion/react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolioData';

const ACCENT_STYLES: Record<SkillGroup['accent'], { badge: string; dot: string }> = {
  sky: {
    badge: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
    dot: 'bg-sky-400',
  },
  amber: {
    badge: 'border-amber-300/25 bg-amber-300/10 text-amber-200',
    dot: 'bg-amber-300',
  },
  indigo: {
    badge: 'border-indigo-400/25 bg-indigo-400/10 text-indigo-300',
    dot: 'bg-indigo-400',
  },
  emerald: {
    badge: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
    dot: 'bg-emerald-400',
  },
};

export function TechStackSection() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20">
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-widest text-sky-400 uppercase">
            02 / Technical Toolkit
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            AI/ML meets Software Engineering.
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-400">
          Curated around what matters most for AI/ML and software engineering: strong Python &amp;
          PyTorch foundations paired with clean CS fundamentals.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((group, idx) => {
          const styles = ACCENT_STYLES[group.accent];
          return (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="spatial-card rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center gap-2.5">
                <span className={`h-2.5 w-2.5 rounded-full ${styles.dot}`} />
                <h3 className="font-display text-xl font-bold text-white">{group.title}</h3>
              </div>
              <p className="mt-1.5 text-xs text-zinc-400">{group.subtitle}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full border px-3 py-1.5 font-mono text-xs font-medium ${styles.badge}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
