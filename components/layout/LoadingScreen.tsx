"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RoyalEmblem } from "@/components/shared/RoyalEmblem";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2000);

    const interval = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 12 + 4, 100));
    }, 100);

    const done = setTimeout(() => {
      setProgress(100);
      setPhase(4);
      setTimeout(() => setLoading(false), 700);
    }, 3400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(done);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="intro-screen fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-deep-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Energy lines converging */}
          <div className="intro-lines pointer-events-none absolute inset-0">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="intro-line absolute left-1/2 top-1/2 h-px origin-left bg-gradient-to-r from-royal-purple/80 via-neon-violet/40 to-transparent"
                style={{
                  width: "50vw",
                  rotate: `${i * 45}deg`,
                }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={phase >= 1 ? { scaleX: 1, opacity: [0, 0.6, 0.2] } : {}}
                transition={{ duration: 1.2, delay: i * 0.05, ease: "easeOut" }}
              />
            ))}
          </div>

          {/* Central vertical beam */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-royal-purple/50 to-transparent"
            initial={{ height: 0 }}
            animate={phase >= 1 ? { height: "100%" } : {}}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="relative z-10 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 1.4, filter: "blur(20px)" }}
              animate={
                phase >= 1
                  ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                  : { opacity: 0, scale: 1.4, filter: "blur(20px)" }
              }
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <RoyalEmblem size="lg" interactive={false} />
            </motion.div>

            <div className="mt-12 flex overflow-hidden">
              {"ROYAL".split("").map((char, i) => (
                <motion.span
                  key={`r-${i}`}
                  className="font-display text-2xl font-extrabold tracking-[0.35em] text-white md:text-3xl"
                  initial={{ y: 40, opacity: 0 }}
                  animate={phase >= 2 ? { y: 0, opacity: 1 } : {}}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {char}
                </motion.span>
              ))}
              <motion.span
                className="font-display text-2xl font-extrabold md:text-3xl"
                initial={{ opacity: 0 }}
                animate={phase >= 2 ? { opacity: 1 } : {}}
                transition={{ delay: 0.35 }}
              >
                &nbsp;
              </motion.span>
              {"ROVER".split("").map((char, i) => (
                <motion.span
                  key={`v-${i}`}
                  className="font-display gradient-text text-2xl font-extrabold tracking-[0.35em] md:text-3xl"
                  initial={{ y: 40, opacity: 0 }}
                  animate={phase >= 2 ? { y: 0, opacity: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {char}
                </motion.span>
              ))}
            </div>

            <motion.p
              className="mt-4 text-[10px] tracking-[0.45em] text-royal-gold/60 uppercase"
              initial={{ opacity: 0, letterSpacing: "0.8em" }}
              animate={phase >= 2 ? { opacity: 1, letterSpacing: "0.45em" } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Decentralized Finance Ecosystem
            </motion.p>

            <motion.div
              className="mt-12 w-64"
              initial={{ opacity: 0 }}
              animate={phase >= 3 ? { opacity: 1 } : {}}
            >
              <div className="flex items-center justify-between text-[10px] tracking-widest text-white/25 uppercase">
                <span>Syncing</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="mt-2 h-[2px] overflow-hidden bg-white/[0.06]">
                <motion.div
                  className="intro-progress h-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </motion.div>
          </div>

          {/* Corner accents */}
          <motion.div
            className="pointer-events-none absolute left-8 top-8 h-16 w-16 border-l border-t border-royal-purple/30"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={phase >= 1 ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
          />
          <motion.div
            className="pointer-events-none absolute right-8 bottom-8 h-16 w-16 border-r border-b border-royal-gold/30"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={phase >= 1 ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
