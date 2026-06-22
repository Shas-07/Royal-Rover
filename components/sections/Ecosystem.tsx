"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ECOSYSTEM_NODES } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Ecosystem() {
  const [active, setActive] = useState<string | null>(null);

  const positions = [
    { x: 50, y: 15 },
    { x: 20, y: 45 },
    { x: 80, y: 45 },
    { x: 35, y: 75 },
    { x: 65, y: 75 },
    { x: 50, y: 50 },
  ];

  return (
    <section id="ecosystem" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Ecosystem"
          title="Royal Rover Ecosystem"
          subtitle="An interconnected network of users, wallets, blockchain, community, rewards, and governance."
        />

        <div className="relative mx-auto aspect-[16/10] max-w-4xl">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
            {ECOSYSTEM_NODES.map((node, i) =>
              ECOSYSTEM_NODES.slice(i + 1).map((n2, j) => (
                <motion.line
                  key={`${node.id}-${n2.id}`}
                  x1={positions[i].x}
                  y1={positions[i].y}
                  x2={positions[positions.length - 1 - j > i ? positions.length - 1 - j : i + 1]?.x ?? positions[j + 1]?.x ?? 50}
                  y2={positions[i].y}
                  stroke="url(#lineGrad)"
                  strokeWidth="0.2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 0.4 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                />
              ))
            )}
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6E00FF" />
                <stop offset="100%" stopColor="#FFD700" />
              </linearGradient>
            </defs>
          </svg>

          {ECOSYSTEM_NODES.map((node, i) => (
            <motion.button
              key={node.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${positions[i]?.x ?? 50}%`, top: `${positions[i]?.y ?? 50}%` }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setActive(node.id)}
              onMouseLeave={() => setActive(null)}
            >
              <div className={`bento-card rounded-2xl px-4 py-3 text-center transition-all ${active === node.id ? "purple-glow scale-110" : ""}`}>
                <div className="mx-auto mb-1 h-3 w-3 rounded-full bg-royal-purple" />
                <p className="text-xs font-semibold text-white">{node.label}</p>
                {active === node.id && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 max-w-[120px] text-[10px] text-white/50">
                    {node.description}
                  </motion.p>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
