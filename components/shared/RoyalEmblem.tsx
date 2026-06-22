"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface RoyalEmblemProps {
  size?: "sm" | "md" | "lg" | "hero";
  className?: string;
  interactive?: boolean;
  showFrame?: boolean;
  showAura?: boolean;
}

const config = {
  sm: { w: 36, h: 44, frame: false },
  md: { w: 72, h: 88, frame: true },
  lg: { w: 140, h: 170, frame: true },
  hero: { w: 220, h: 270, frame: true },
};

export function RoyalEmblem({
  size = "md",
  className,
  interactive = true,
  showFrame = true,
  showAura = true,
}: RoyalEmblemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const c = config[size];
  const [hovering, setHovering] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-10, 10]);

  const onMove = (e: React.MouseEvent) => {
    if (!interactive || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const frame = showFrame && c.frame;

  return (
    <motion.div
      ref={ref}
      className={cn("relative select-none", className)}
      style={interactive ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
      onMouseMove={onMove}
      onMouseLeave={() => { mx.set(0); my.set(0); setHovering(false); }}
      onMouseEnter={() => setHovering(true)}
      whileHover={interactive ? { scale: 1.03 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      {showAura && size !== "sm" && (
        <>
          <div
            className="emblem-aura emblem-aura-purple pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: c.w * 1.8, height: c.h * 1.4 }}
          />
          <div
            className="emblem-aura emblem-aura-gold pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: c.w * 1.4, height: c.h * 1.1 }}
          />
        </>
      )}

      {frame && (
        <div className="emblem-frame pointer-events-none absolute inset-0" style={{ margin: -(size === "hero" ? 20 : 12) }}>
          <svg viewBox="0 0 100 120" className="h-full w-full" fill="none">
            <path
              d="M50 2 L92 22 L92 78 L50 118 L8 78 L8 22 Z"
              stroke="url(#emblemStroke)"
              strokeWidth="0.6"
              className="emblem-frame-path"
            />
            <path d="M50 8 L84 24 L84 72 L50 108 L16 72 L16 24 Z" stroke="rgba(255,215,0,0.12)" strokeWidth="0.3" />
            <circle cx="50" cy="2" r="1.5" fill="#FFD700" className="emblem-node" />
            <circle cx="92" cy="22" r="1" fill="#B026FF" className="emblem-node" style={{ animationDelay: "0.5s" }} />
            <circle cx="8" cy="22" r="1" fill="#B026FF" className="emblem-node" style={{ animationDelay: "1s" }} />
            <defs>
              <linearGradient id="emblemStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6E00FF" />
                <stop offset="50%" stopColor="#FFD700" />
                <stop offset="100%" stopColor="#B026FF" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}

      <div
        className="relative mx-auto"
        style={{ width: c.w, height: c.h, perspective: 800 }}
      >
        {/* Gold glow layer — blurred duplicate */}
        <div className="emblem-glow-layer emblem-glow-gold pointer-events-none absolute inset-0">
          <Image
            src="/logo.png"
            alt=""
            width={c.w}
            height={c.h}
            aria-hidden
            className="h-full w-full object-contain object-center"
            priority={size === "hero" || size === "lg"}
          />
        </div>

        {/* Purple glow layer */}
        <div className="emblem-glow-layer emblem-glow-purple pointer-events-none absolute inset-0">
          <Image
            src="/logo.png"
            alt=""
            width={c.w}
            height={c.h}
            aria-hidden
            className="h-full w-full object-contain object-center"
            priority={size === "hero" || size === "lg"}
          />
        </div>

        {/* Main logo — blend removes flat PNG black box */}
        <motion.div
          className="emblem-core relative z-10"
          animate={{ y: hovering ? -4 : [0, -5, 0] }}
          transition={hovering ? { duration: 0.2 } : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src="/logo.png"
            alt="Royal Rover"
            width={c.w}
            height={c.h}
            className="emblem-image h-full w-full object-contain object-center"
            priority={size === "hero" || size === "lg"}
          />
          <div className="emblem-shimmer pointer-events-none absolute inset-0" />
          <div className="emblem-vignette pointer-events-none absolute inset-0" />
        </motion.div>

        {frame && (
          <motion.div
            className="pointer-events-none absolute -bottom-1 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-royal-gold/60 to-transparent"
            animate={{ opacity: [0.3, 0.8, 0.3], scaleX: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        )}
      </div>
    </motion.div>
  );
}

/** Compact navbar / footer wordmark */
export function BrandLockup({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <RoyalEmblem size="sm" interactive={false} showFrame={false} showAura={false} />
      <div className="hidden leading-none sm:block">
        <span className="font-display block text-[11px] font-extrabold tracking-[0.35em] text-white">ROYAL</span>
        <span className="font-display block text-[11px] font-extrabold tracking-[0.35em] text-royal-purple">ROVER</span>
      </div>
    </div>
  );
}
