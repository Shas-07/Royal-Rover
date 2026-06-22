"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Gift, Cog, Users, TrendingUp, Crown, Layers } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";

gsap.registerPlugin(ScrollTrigger);

const workingChannels = [
  { icon: Users, label: "Direct Referral" },
  { icon: TrendingUp, label: "Rank Upgrade" },
  { icon: Crown, label: "Royalty Income" },
  { icon: Layers, label: "Level Income" },
];

export function Distribution() {
  const flowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".flow-node", {
        scrollTrigger: { trigger: flowRef.current, start: "top 75%" },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: "power2.out",
      });
      gsap.from(".flow-line", {
        scrollTrigger: { trigger: flowRef.current, start: "top 75%" },
        scaleY: 0,
        transformOrigin: "top",
        stagger: 0.1,
        duration: 0.5,
        delay: 0.3,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Economics"
          title="42 USDT Distribution"
          subtitle="1st Rank join at 42 USDT yields 84 USDT (2x) over 540 days. Funds are split 50/50 between Working and Bonus plans."
        />

        <div ref={flowRef} className="relative">
          <div className="flow-node mx-auto mb-8 flex max-w-xs flex-col items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-royal-purple to-neon-violet text-xl font-bold text-white purple-glow">
              42
            </div>
            <p className="mt-2 text-sm font-semibold text-royal-gold">USDT Total Investment</p>
          </div>

          <div className="flow-line mx-auto mb-8 h-8 w-0.5 bg-gradient-to-b from-royal-purple to-royal-gold" />

          <div className="flow-node mx-auto mb-8 rounded-full bg-royal-purple/30 px-6 py-2 text-sm font-bold text-white">
            50 / 50 SPLIT
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flow-node bento-card rounded-2xl border border-orange-500/20 p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/20">
                  <Gift className="text-orange-400" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-orange-400">BONUS</h3>
                  <p className="text-xs text-white/50">Non-Working / Passive</p>
                </div>
              </div>
              <p className="text-sm text-white/70">
                21 USDT allocated to daily returns released over <span className="text-royal-gold">540 days</span>.
              </p>
              <div className="mt-4 rounded-xl bg-orange-500/10 p-4">
                <p className="text-lg font-bold text-orange-400">0.1555 USDT/day</p>
                <p className="text-xs text-white/50">Rank 1 • Total return 84 USDT (2x)</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flow-node bento-card rounded-2xl border border-royal-purple/30 p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-royal-purple/20">
                  <Cog className="text-royal-purple" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-royal-purple">WORKING</h3>
                  <p className="text-xs text-white/50">Growth-Based Active Plan</p>
                </div>
              </div>
              <p className="mb-4 text-sm text-white/70">
                21 USDT fuels the growth and rewards within the ecosystem.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {workingChannels.map((ch) => (
                  <div key={ch.label} className="flex items-center gap-2 rounded-lg bg-white/5 p-3">
                    <ch.icon size={16} className="text-neon-violet" />
                    <span className="text-xs text-white/70">{ch.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 text-center text-sm text-white/50"
          >
            50% reserved for stable Bonus payouts • 50% fuels growth and rewards • 2% of upgrades go to RRT Token Liquidity Pool
          </motion.p>
        </div>
      </div>
    </section>
  );
}
