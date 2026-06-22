"use client";

import { motion } from "framer-motion";
import { ArrowDownCircle, Users, Globe, Code } from "lucide-react";
import { BSC_ADVANTAGES } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";

const icons = { ArrowDownCircle, Users, Globe, Code };

export function WhyBSC() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-royal-purple/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeader
          label="Infrastructure"
          title="Why Binance Smart Chain?"
          subtitle="Royal Rover is built on Binance Smart Chain (BSC) to leverage a blockchain infrastructure that offers efficiency, accessibility, and scalability for global users."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {BSC_ADVANTAGES.map((adv, i) => {
            const Icon = icons[adv.icon as keyof typeof icons] || Globe;
            return (
              <motion.div
                key={adv.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bento-card group flex gap-5 rounded-2xl p-6 transition-all hover:purple-glow"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-royal-purple/20 transition-colors group-hover:bg-royal-purple/30">
                  <Icon className="text-royal-gold" size={28} />
                </div>
                <div>
                  <h3 className="mb-2 font-semibold text-white">{adv.title}</h3>
                  <p className="text-sm text-white/60">{adv.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
