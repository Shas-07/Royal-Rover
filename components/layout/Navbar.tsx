"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { BrandLockup } from "@/components/shared/RoyalEmblem";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-700",
        scrolled
          ? "border-b border-white/[0.06] bg-deep-black/80 py-3 backdrop-blur-2xl"
          : "bg-transparent py-6"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8">
        <Link href="#home" className="group" data-cursor>
          <BrandLockup />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-surface/60 px-2 py-1 backdrop-blur-xl lg:flex">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace("#", "");
            const active = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                data-cursor
                className={cn(
                  "nav-pill relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-300",
                  active ? "text-royal-gold" : "text-white/50 hover:text-white"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-royal-purple/15"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <MagneticButton variant="ghost" href="#">Connect</MagneticButton>
          <MagneticButton variant="gold" href="#community">Join</MagneticButton>
        </div>

        <button className="text-white lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} data-cursor>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-4 mt-3 overflow-hidden rounded-2xl border border-white/[0.06] bg-surface/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col p-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 font-display text-sm text-white/70 hover:bg-white/5 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex gap-2 border-t border-white/5 pt-3">
                <MagneticButton variant="ghost" href="#" className="flex-1 !px-4 !py-2 text-xs">Connect</MagneticButton>
                <MagneticButton variant="gold" href="#community" className="flex-1 !px-4 !py-2 text-xs">Join</MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
