"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  number?: string;
}

export function SectionHeader({ label, title, subtitle, align = "center", number }: SectionHeaderProps) {
  const words = title.split(" ");

  return (
    <div className={`relative mb-16 ${align === "center" ? "text-center" : "text-left"}`}>
      {number && (
        <span className={`section-number absolute -top-8 opacity-40 ${align === "center" ? "left-1/2 -translate-x-1/2" : "-left-2"}`}>
          {number}
        </span>
      )}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {label && (
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-royal-gold"
          >
            <span className="h-px w-8 bg-gradient-to-r from-royal-purple to-royal-gold" />
            {label}
            <span className="h-px w-8 bg-gradient-to-l from-royal-purple to-royal-gold" />
          </motion.span>
        )}

        <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="mr-[0.25em] inline-block last:mr-0"
            >
              {i === words.length - 1 ? <span className="gradient-text">{word}</span> : word}
            </motion.span>
          ))}
        </h2>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className={`mt-5 max-w-2xl text-base leading-relaxed text-white/50 md:text-lg ${align === "center" ? "mx-auto" : ""}`}
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
}
