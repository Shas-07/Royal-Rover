"use client";

import { motion } from "framer-motion";
import { Target, Mountain, Box, Shield, Network, Users, Rocket } from "lucide-react";
import { ABOUT } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";

const iconMap = { Box, Shield, Network, Users, Rocket };

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="01"
          label="About"
          title="Royal Rover Ecosystem"
          subtitle="Secure, transparent, and scalable digital financial solutions powered by smart contracts."
        />

        <div className="grid gap-4 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bento-card lg:col-span-7 p-8"
          >
            <p className="text-lg leading-relaxed text-white/60">{ABOUT.intro[0]}</p>
            <p className="mt-4 text-sm leading-relaxed text-white/40">{ABOUT.intro[1]}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-royal-purple/30 bg-royal-purple/10 px-4 py-1.5 text-xs text-neon-violet">
                {ABOUT.blockchain}
              </span>
              <span className="rounded-full border border-royal-gold/30 bg-royal-gold/10 px-4 py-1.5 text-xs text-royal-gold">
                {ABOUT.transaction}
              </span>
            </div>
          </motion.div>

          <div className="grid gap-4 lg:col-span-5">
            <TiltCard className="p-6">
              <Target className="mb-3 text-royal-gold" size={22} />
              <h3 className="font-display text-lg font-bold text-white">Vision</h3>
              <p className="mt-2 text-sm text-white/50">{ABOUT.vision}</p>
            </TiltCard>
            <TiltCard className="p-6">
              <Mountain className="mb-3 text-royal-purple" size={22} />
              <h3 className="font-display text-lg font-bold text-white">Mission</h3>
              <p className="mt-2 text-sm text-white/50">{ABOUT.mission}</p>
            </TiltCard>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ABOUT.values.map((value, i) => {
            const Icon = iconMap[value.icon as keyof typeof iconMap] || Box;
            return (
              <TiltCard key={value.title} className="p-5" intensity={8}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-royal-purple/40 to-transparent">
                    <Icon className="text-royal-gold" size={20} />
                  </div>
                  <h4 className="font-display text-sm font-bold text-white">{value.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-white/40">{value.description}</p>
                </motion.div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
