"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Network, FileCode, Wallet, Blocks, Lock } from "lucide-react";
import { DEFI_CONCEPTS } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";

const icons = { Network, FileCode, Wallet, Blocks, Lock };

export function WhatIsDeFi() {
  const [active, setActive] = useState(0);

  return (
    <section id="defi-academy" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="04"
          label="DeFi Academy"
          title="What is DeFi"
          subtitle="Blockchain-based financial ecosystem without traditional intermediaries."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-2">
            {DEFI_CONCEPTS.map((concept, i) => {
              const Icon = icons[concept.icon as keyof typeof icons] || Network;
              const isActive = active === i;
              return (
                <motion.button
                  key={concept.title}
                  data-cursor
                  onClick={() => setActive(i)}
                  className={`bento-card flex items-center gap-4 p-4 text-left transition-all ${isActive ? "border-royal-purple/40 purple-glow" : ""}`}
                  whileHover={{ x: 4 }}
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${isActive ? "bg-royal-purple text-white" : "bg-white/5 text-royal-purple"}`}>
                    <Icon size={18} />
                  </div>
                  <span className={`font-display text-sm font-semibold ${isActive ? "text-royal-gold" : "text-white/60"}`}>
                    {concept.title}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="bento-card relative min-h-[280px] overflow-hidden p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="font-display text-2xl font-bold text-white">{DEFI_CONCEPTS[active].title}</h3>
                <p className="mt-4 text-base leading-relaxed text-white/50">{DEFI_CONCEPTS[active].description}</p>
              </motion.div>
            </AnimatePresence>
            <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-royal-purple/10 blur-3xl" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 bento-card p-6 text-center"
        >
          <p className="font-display text-lg text-white/70">
            DeFi puts <span className="gradient-text">power back into the hands of the people</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
