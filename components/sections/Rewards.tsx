"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  RANKS,
  DIRECT_REFERRAL_INCOME,
  LEVEL_INCOME,
  ROYALTY_POOL,
  ROYALTY_QUALIFICATIONS,
} from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Rewards() {
  const [activeRank, setActiveRank] = useState(0);
  const [activeTab, setActiveTab] = useState<"bonus" | "referral" | "level" | "royalty">("bonus");
  const rank = RANKS[activeRank];

  const tabs = [
    { id: "bonus" as const, label: "Rank Bonus" },
    { id: "referral" as const, label: "Direct Referral" },
    { id: "level" as const, label: "Level Income" },
    { id: "royalty" as const, label: "Royalty Pool" },
  ];

  return (
    <section id="rewards" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="08"
          label="Rewards"
          title="Reward Dashboard"
          subtitle="Interactive rank progression with live data from the Royal Rover ecosystem."
        />

        <div className="bento-card mb-8 p-8">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-xs tracking-widest text-white/35 uppercase">Current Selection</p>
              <p className="font-display text-4xl font-extrabold text-royal-gold">Rank {rank.rank}</p>
            </div>
            <p className="font-display text-2xl font-bold text-white">{rank.amount} <span className="text-sm text-white/40">USDT</span></p>
          </div>

          <input
            type="range"
            min={0}
            max={11}
            value={activeRank}
            onChange={(e) => setActiveRank(Number(e.target.value))}
            data-cursor
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-royal-purple"
          />
          <div className="mt-2 flex justify-between text-[10px] tracking-wider text-white/30 uppercase">
            <span>Rank 1</span>
            <span>Rank 12</span>
          </div>
        </div>

        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Daily Bonus", value: `${rank.daily}`, unit: "USDT" },
            { label: "Total Return", value: rank.total.toLocaleString(), unit: "USDT" },
            { label: "Monthly", value: `${rank.monthly}`, unit: "USDT" },
            { label: "Multiplier", value: "2x", unit: "540 days" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              layout
              className="bento-card p-5"
              whileHover={{ y: -4 }}
            >
              <p className="text-[10px] tracking-widest text-white/35 uppercase">{stat.label}</p>
              <motion.p
                key={stat.value}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display mt-1 text-2xl font-extrabold text-white"
              >
                {stat.value}
              </motion.p>
              <p className="text-xs text-royal-gold/70">{stat.unit}</p>
            </motion.div>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              data-cursor
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-5 py-2 font-display text-xs font-semibold tracking-wide transition-all ${
                activeTab === tab.id
                  ? "bg-royal-purple text-white shadow-[0_0_30px_rgba(110,0,255,0.3)]"
                  : "bg-white/[0.04] text-white/45 hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bento-card overflow-hidden">
          {activeTab === "bonus" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06] bg-royal-purple/10">
                    <th className="p-4 text-left font-display text-xs tracking-wider text-royal-gold uppercase">Rank</th>
                    <th className="p-4 text-left text-white/50">Upgrade</th>
                    <th className="p-4 text-left text-white/50">Daily</th>
                    <th className="p-4 text-left text-white/50">Total</th>
                    <th className="p-4 text-left text-white/50">Monthly</th>
                  </tr>
                </thead>
                <tbody>
                  {RANKS.map((r) => (
                    <tr
                      key={r.rank}
                      onClick={() => setActiveRank(r.rank - 1)}
                      className={`cursor-pointer border-b border-white/[0.03] transition-colors hover:bg-royal-purple/10 ${activeRank === r.rank - 1 ? "bg-royal-purple/15" : ""}`}
                    >
                      <td className="p-4 font-display font-bold text-royal-purple">#{r.rank}</td>
                      <td className="p-4 text-white/60">{r.amount}</td>
                      <td className="p-4 text-white/60">{r.daily}</td>
                      <td className="p-4 text-royal-gold">{r.total.toLocaleString()}</td>
                      <td className="p-4 text-white/60">{r.monthly}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "referral" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06] bg-royal-purple/10">
                    <th className="p-4 text-left font-display text-xs text-royal-gold uppercase">Rank</th>
                    <th className="p-4 text-left text-white/50">Upgrade</th>
                    <th className="p-4 text-left text-white/50">Sponsor Income (100d)</th>
                  </tr>
                </thead>
                <tbody>
                  {DIRECT_REFERRAL_INCOME.map((r) => (
                    <tr key={r.rank} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                      <td className="p-4 font-display font-bold text-royal-purple">#{r.rank}</td>
                      <td className="p-4 text-white/60">{r.upgrade} USDT</td>
                      <td className="p-4 text-royal-gold">{r.income} USDT</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "level" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/[0.06] bg-royal-purple/10">
                    <th className="p-4 text-left font-display text-xs text-royal-gold uppercase">Rank</th>
                    <th className="p-4 text-left text-white/50">Amount</th>
                    <th className="p-4 text-left text-white/50">Distributed</th>
                    <th className="p-4 text-left text-white/50">Per Level</th>
                  </tr>
                </thead>
                <tbody>
                  {LEVEL_INCOME.map((r) => (
                    <tr key={r.rank} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                      <td className="p-4 font-display font-bold text-royal-purple">#{r.rank}</td>
                      <td className="p-4 text-white/60">{r.amount}</td>
                      <td className="p-4 text-white/60">{r.distributed}</td>
                      <td className="p-4"><span className="rounded-full bg-royal-purple/25 px-3 py-1 text-royal-gold">{r.perLevel}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "royalty" && (
            <div className="p-6">
              <p className="mb-6 text-sm text-white/45">8% of every upgrade flows to the Royalty Pool.</p>
              <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                {ROYALTY_POOL.map((r) => (
                  <motion.div key={r.rank} whileHover={{ scale: 1.05 }} className="bento-card p-4 text-center">
                    <p className="text-[10px] text-white/35">R{r.rank}</p>
                    <p className="font-display text-2xl font-extrabold text-royal-gold">{r.allocation}%</p>
                  </motion.div>
                ))}
              </div>
              <div className="space-y-2">
                {ROYALTY_QUALIFICATIONS.map((q) => (
                  <div key={q.rank} className="flex flex-col gap-1 rounded-xl bg-white/[0.03] p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="font-display font-bold text-royal-purple">Rank {q.rank}</span>
                      <p className="text-xs text-white/40">{q.condition}</p>
                    </div>
                    <span className="text-sm text-royal-gold">{q.benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
