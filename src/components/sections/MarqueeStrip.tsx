import { ArrowUpRight } from 'lucide-react';

interface MarqueeStripProps {
  items: string[];
}

export function MarqueeStrip({ items }: MarqueeStripProps) {
  const row = [...items, ...items];
  return (
    <div
      className="relative overflow-hidden border-y border-white/[0.06] bg-ink-850 py-5"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max items-center">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center font-display text-sm font-semibold uppercase tracking-[0.3em] text-white/35"
          >
            <span className="px-8">{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}
