"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { RoyalEmblem } from "@/components/shared/RoyalEmblem";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Marquee } from "@/components/effects/Marquee";

const TICKER = [
  "BSC Network",
  "USDT BEP20",
  "12 Ranks",
  "2-Matrix Plan",
  "Smart Contracts",
  "Royalty Pool",
  "Community Driven",
  "540 Day Returns",
];

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const emblemY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-word", {
        y: 80,
        opacity: 0,
        rotateX: -40,
        stagger: 0.08,
        duration: 1,
        delay: 3.6,
        ease: "power4.out",
      });
      gsap.from(".hero-stat", {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        delay: 4.2,
        ease: "power3.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const headline = ["BUILDING", "THE", "FUTURE", "OF", "DEFI"];

  return (
    <section id="home" ref={containerRef} className="relative min-h-screen overflow-hidden pt-28">
      <motion.div style={{ y, opacity }} className="section-padding relative z-10 mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 3.5, duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 border border-royal-purple/25 bg-royal-purple/[0.07] px-4 py-1.5"
              style={{ clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}
            >
              <Sparkles size={14} className="text-royal-gold" />
              <span className="text-xs font-medium tracking-widest text-white/70 uppercase">
                Live on Binance Smart Chain
              </span>
              <span className="relative ml-1 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping bg-green-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 bg-green-500" />
              </span>
            </motion.div>

            <h1 className="perspective-[1000px] font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-tight">
              {headline.map((word) => (
                <span key={word} className="hero-word mr-[0.2em] inline-block">
                  {word === "DEFI" ? (
                    <span className="gradient-text">{word}</span>
                  ) : (
                    <span className="text-white">{word}</span>
                  )}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 4 }}
              className="mt-8 max-w-md text-lg leading-relaxed text-white/45"
            >
              A next-generation blockchain ecosystem built for transparency, community participation, and long-term digital innovation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 4.1 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton variant="gold" href="#ecosystem">
                Explore Ecosystem <ArrowUpRight size={18} />
              </MagneticButton>
              <MagneticButton variant="ghost" href="#defi-academy">
                Learn DeFi
              </MagneticButton>
            </motion.div>

            <div className="mt-14 flex gap-10 border-t border-white/[0.06] pt-8">
              {[
                { val: "12", label: "Ranks" },
                { val: "2x", label: "Returns" },
                { val: "8%", label: "Royalty Pool" },
              ].map((s) => (
                <div key={s.label} className="hero-stat">
                  <p className="font-display text-3xl font-extrabold text-royal-gold">{s.val}</p>
                  <p className="text-xs tracking-wider text-white/35 uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            ref={emblemRef}
            style={{ y: emblemY }}
            className="relative order-1 flex items-center justify-center lg:order-2"
          >
            {/* Angular light rays — not circular */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {[ -30, 0, 30 ].map((deg) => (
                <motion.div
                  key={deg}
                  className="absolute h-[120%] w-px origin-center bg-gradient-to-b from-transparent via-royal-purple/20 to-transparent"
                  style={{ rotate: `${deg}deg` }}
                  animate={{ opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 4, repeat: Infinity, delay: Math.abs(deg) * 0.02 }}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ delay: 3.3, duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <RoyalEmblem size="hero" />
            </motion.div>

            {/* Floating rank chips */}
            {[
              { label: "Rank 12", pos: "top-4 -right-2 lg:right-0" },
              { label: "BSC", pos: "bottom-8 -left-2 lg:left-0" },
              { label: "2x ROI", pos: "bottom-4 right-4" },
            ].map((chip, i) => (
              <motion.div
                key={chip.label}
                className={`absolute ${chip.pos} border border-white/10 bg-deep-black/80 px-3 py-1.5 backdrop-blur-md`}
                style={{ clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))" }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 4 + i * 0.15 }}
              >
                <span className="font-display text-[10px] font-bold tracking-wider text-royal-gold uppercase">
                  {chip.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.5 }} className="relative z-10 mt-4">
        <Marquee items={TICKER} />
      </motion.div>
    </section>
  );
}
