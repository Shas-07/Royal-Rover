"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn, ZoomOut, Users, GitBranch, Shield } from "lucide-react";
import { WORKING_FLOW } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";

function BinaryTree({ levels, scale }: { levels: number; scale: number }) {
  const nodes: { x: number; y: number; label: string }[] = [];
  let id = 1;
  for (let l = 0; l < levels; l++) {
    const count = Math.pow(2, l);
    for (let n = 0; n < count; n++) {
      const x = ((n + 0.5) / count) * 100;
      const y = l * 25 + 5;
      nodes.push({ x, y, label: l === 0 ? "YOU" : String(id++) });
    }
  }

  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" style={{ transform: `scale(${scale})` }}>
      {nodes.map((node, i) => {
        if (i === 0) return null;
        const parentIdx = Math.floor((i - 1) / 2);
        const parent = nodes[parentIdx];
        if (!parent) return null;
        return (
          <line key={`line-${i}`} x1={parent.x} y1={parent.y + 3} x2={node.x} y2={node.y - 3} stroke="rgba(110,0,255,0.4)" strokeWidth="0.3" />
        );
      })}
      {nodes.map((node, i) => (
        <g key={`node-${i}`}>
          <circle cx={node.x} cy={node.y} r="3" fill={i === 0 ? "#FFD700" : "#6E00FF"} />
          <text x={node.x} y={node.y + 7} textAnchor="middle" fill="white" fontSize="3" fontWeight="bold">
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function WorkingFlow() {
  const [scale, setScale] = useState(1);
  const [levels, setLevels] = useState(4);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Working Flow"
          title="2-Matrix Binary Structure"
          subtitle="A balanced, fair system ensuring continuous growth for the entire ecosystem."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {[
              { icon: GitBranch, title: "Matrix Structure", text: WORKING_FLOW.matrix },
              { icon: Users, title: "Team Format", text: WORKING_FLOW.teamFormat },
              { icon: Shield, title: "Mandatory Requirement", text: WORKING_FLOW.requirement },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bento-card flex gap-4 rounded-2xl p-5"
              >
                <item.icon className="shrink-0 text-royal-purple" size={24} />
                <div>
                  <h4 className="font-semibold text-royal-gold">{item.title}</h4>
                  <p className="mt-1 text-sm text-white/60">{item.text}</p>
                </div>
              </motion.div>
            ))}

            <div className="bento-card rounded-2xl p-5">
              <h4 className="font-semibold text-royal-gold">Direct Income & Placement</h4>
              <p className="mt-2 text-sm text-white/60">{WORKING_FLOW.directIncome}</p>
              <p className="mt-2 text-sm text-white/60">{WORKING_FLOW.spillover}</p>
              <p className="mt-2 text-sm font-medium text-neon-violet">{WORKING_FLOW.placement}</p>
            </div>
          </div>

          <div className="bento-card relative rounded-2xl p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-white/60">Refer 2 → Grow to ∞</span>
              <div className="flex gap-2">
                <button onClick={() => setScale((s) => Math.min(s + 0.2, 2))} className="rounded-lg bg-white/5 p-2 hover:bg-white/10">
                  <ZoomIn size={16} />
                </button>
                <button onClick={() => setScale((s) => Math.max(s - 0.2, 0.6))} className="rounded-lg bg-white/5 p-2 hover:bg-white/10">
                  <ZoomOut size={16} />
                </button>
                <button onClick={() => setLevels((l) => Math.min(l + 1, 5))} className="rounded-lg bg-royal-purple/20 px-3 py-1 text-xs text-white">
                  + Level
                </button>
              </div>
            </div>
            <div className="h-80 overflow-hidden rounded-xl bg-deep-black/50">
              <BinaryTree levels={levels} scale={scale} />
            </div>
            <p className="mt-3 text-center text-xs text-white/40">1 → 2 → 4 → 8 → ∞</p>
          </div>
        </div>
      </div>
    </section>
  );
}
