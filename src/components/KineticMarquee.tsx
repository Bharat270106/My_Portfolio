import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../data/portfolioData';

function MarqueeTrack({
  items,
  direction,
  accent,
}: {
  items: string[];
  direction: 'left' | 'right';
  accent: 'light' | 'muted';
}) {
  const repeated = [...items, ...items];
  const animationClass =
    direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right';

  return (
    <div className="marquee-wrapper flex overflow-hidden py-2 select-none">
      <div className={`flex shrink-0 items-center gap-6 ${animationClass}`}>
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-6">
            <span
              className={`font-display text-2xl font-extrabold tracking-tight uppercase whitespace-nowrap sm:text-4xl ${
                accent === 'light'
                  ? 'text-white/85'
                  : 'text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.28)]'
              }`}
            >
              {label}
            </span>
            <span className="h-2 w-2 rounded-full bg-sky-400/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function KineticMarquee() {
  return (
    <section
      aria-label="Core focus areas"
      className="relative border-y border-white/10 bg-white/[0.015] py-6"
    >
      <MarqueeTrack items={MARQUEE_ROW_ONE} direction="left" accent="light" />
      <MarqueeTrack items={MARQUEE_ROW_TWO} direction="right" accent="muted" />
    </section>
  );
}
