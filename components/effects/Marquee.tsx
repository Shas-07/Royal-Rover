"use client";

interface MarqueeProps {
  items: string[];
  speed?: number;
}

export function Marquee({ items, speed = 30 }: MarqueeProps) {
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-surface/50 py-4">
      <div className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-deep-black to-transparent" />
      <div className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-deep-black to-transparent" />
      <div className="marquee-track gap-12" style={{ animationDuration: `${speed}s` }}>
        {doubled.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-12 text-sm font-medium tracking-widest text-white/30 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-royal-purple" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
