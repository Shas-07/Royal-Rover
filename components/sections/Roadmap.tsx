"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ROADMAP } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

export function Roadmap() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lineRef.current) return;
    gsap.from(lineRef.current, {
      scrollTrigger: { trigger: lineRef.current, start: "top 80%" },
      scaleX: 0,
      transformOrigin: "left",
      duration: 1.5,
      ease: "power2.out",
    });
  }, []);

  return (
    <section id="roadmap" className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Roadmap"
          title="Project Roadmap"
          subtitle="Innovate. Connect. Earn. Lead. Together we build the future."
        />

        <div className="relative">
          <div ref={lineRef} className="absolute left-0 top-8 hidden h-0.5 w-full bg-gradient-to-r from-royal-purple via-royal-gold to-neon-violet lg:block" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ROADMAP.map((phase, i) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bento-card group relative rounded-2xl p-6 transition-all hover:purple-glow"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-royal-gold bg-royal-purple/20 text-sm font-bold text-royal-gold">
                    {phase.phase}
                  </div>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-neon-violet">{phase.period}</span>
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{phase.title}</h3>
                <p className="text-sm text-white/60">{phase.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
