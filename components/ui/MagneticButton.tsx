"use client";

import { ReactNode, useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "gold" | "ghost";
  onClick?: () => void;
  href?: string;
}

export function MagneticButton({ children, className, variant = "primary", href }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const variants = {
    primary: "bg-royal-purple text-white hover:shadow-[0_0_40px_rgba(110,0,255,0.4)]",
    gold: "bg-gradient-to-r from-[#FFD700] via-[#FFC200] to-[#FFD700] bg-[length:200%] text-deep-black hover:shadow-[0_0_40px_rgba(255,215,0,0.35)] animate-[shimmer-text_3s_linear_infinite]",
    ghost: "border border-white/15 bg-white/[0.03] text-white hover:border-royal-purple/50 hover:bg-royal-purple/10",
  };

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: (e.clientX - rect.left - rect.width / 2) * 0.25,
      y: (e.clientY - rect.top - rect.height / 2) * 0.25,
    });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      data-cursor
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className={cn(
        "font-display relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-shadow duration-300",
        variants[variant],
        className
      )}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === "primary" && (
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-neon-violet/0 via-neon-violet/30 to-neon-violet/0"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        />
      )}
    </motion.a>
  );
}
