"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ONBOARDING_STEPS, WALLETS, PARTICIPATION_STEPS } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function HowToStart() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Get Started"
          title="How to Start"
          subtitle="To begin your journey with Royal Rover you first need a Web3 Wallet to securely store digital assets and interact with blockchain-based applications."
        />

        <div className="mb-16 grid gap-4 md:grid-cols-4">
          {ONBOARDING_STEPS.map((step, i) => (
            <motion.button
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setActiveStep(i)}
              className={`bento-card rounded-2xl p-5 text-left transition-all ${activeStep === i ? "neon-border purple-glow" : ""}`}
            >
              <span className="text-xs font-bold text-royal-gold">STEP {step.step}</span>
              <h3 className="mt-2 font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-xs text-white/50">{step.description}</p>
            </motion.button>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-royal-gold">
            Supported Web3 Wallets
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {WALLETS.map((wallet, i) => (
              <motion.div
                key={wallet.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="flex flex-col items-center gap-3"
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-royal-gold/30 text-lg font-bold text-white"
                  style={{ backgroundColor: `${wallet.color}20` }}
                >
                  {wallet.name[0]}
                </div>
                <span className="rounded-full bg-royal-purple/20 px-4 py-1 text-xs font-medium text-white">
                  {wallet.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-center text-xl font-bold text-white">How to Participate</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {PARTICIPATION_STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bento-card rounded-2xl p-6"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-royal-purple to-neon-violet text-sm font-bold text-white">
                  {i + 1}
                </div>
                <h4 className="font-semibold text-royal-gold">{step.title}</h4>
                <p className="mt-2 text-sm text-white/60">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
