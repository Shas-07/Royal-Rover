"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe, GitBranch, UserPlus, ShieldCheck, Users } from "lucide-react";
import { CHALLENGES, SOLUTION } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const solutionIcons = { Globe, GitBranch, UserPlus, ShieldCheck, Users };

export function GlobalChallenges() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".challenge-item", {
        scrollTrigger: { trigger: timelineRef.current, start: "top 80%" },
        x: -30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
      });
      gsap.from(".solution-item", {
        scrollTrigger: { trigger: ".solution-section", start: "top 80%" },
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="The Challenge"
          title="Global Challenges of the Modern World"
          subtitle="The world today is facing unprecedented economic and social challenges."
        />

        <div ref={timelineRef} className="relative mb-20">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-royal-purple via-neon-violet to-transparent md:left-1/2" />
          <div className="space-y-6">
            {CHALLENGES.map((challenge, i) => (
              <motion.div
                key={i}
                className={`challenge-item flex items-start gap-4 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-royal-purple text-xs font-bold text-white md:absolute md:left-1/2 md:-translate-x-1/2">
                  {i + 1}
                </div>
                <div className={`bento-card ml-12 rounded-2xl p-5 md:ml-0 md:w-[45%] ${i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                  <p className="text-sm text-white/70">{challenge}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="solution-section">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-royal-gold">The Solution</span>
            <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">{SOLUTION.title}</h3>
            <p className="mt-2 text-white/60">{SOLUTION.intro}</p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SOLUTION.points.map((point, i) => {
              const Icon = solutionIcons[point.icon as keyof typeof solutionIcons] || Globe;
              return (
                <div key={point.title} className="solution-item bento-card rounded-2xl p-5 text-center">
                  <Icon className="mx-auto mb-3 text-royal-purple" size={28} />
                  <h4 className="text-sm font-semibold text-white">{point.title}</h4>
                  <p className="mt-1 text-xs text-white/50">{point.description}</p>
                </div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="neon-border mt-10 bento-card rounded-2xl p-6 text-center"
          >
            <p className="text-sm text-white/80 md:text-base">
              <span className="font-semibold text-royal-gold">Royal Rover</span> is designed to empower individuals to participate in the digital economy and build prosperity together.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
