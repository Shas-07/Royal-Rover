"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function MouseGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 50, damping: 20 });
  const springY = useSpring(y, { stiffness: 50, damping: 20 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      className="pointer-events-none fixed inset-0 z-0"
      style={{ x: springX, y: springY }}
    >
      <div className="absolute -left-48 -top-48 h-96 w-96 rounded-full bg-royal-purple/10 blur-[100px]" />
      <div className="absolute -left-24 -top-24 h-48 w-48 rounded-full bg-neon-violet/10 blur-[60px]" />
    </motion.div>
  );
}
