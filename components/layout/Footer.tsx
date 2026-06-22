"use client";

import Link from "next/link";
import { Twitter, Send, MessageCircle, Mail, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { RoyalEmblem } from "@/components/shared/RoyalEmblem";
import { MagneticButton } from "@/components/ui/MagneticButton";

const FOOTER_LINKS = NAV_LINKS.filter((l) => ["About", "Ecosystem", "Community", "FAQ"].includes(l.label));

export function Footer() {
  return (
    <footer id="contact" className="relative border-t border-white/[0.06]">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/[0.06] bg-surface/50 p-8 md:flex-row md:items-center md:p-12">
          <div className="flex items-center gap-6">
            <RoyalEmblem size="md" interactive={false} />
            <div>
              <h3 className="font-display text-xl font-extrabold tracking-wider text-white">ROYAL ROVER</h3>
              <p className="text-sm text-white/40">www.royalrover.io</p>
            </div>
          </div>
          <MagneticButton variant="gold" href="#ecosystem">
            Enter Ecosystem <ArrowUpRight size={16} />
          </MagneticButton>
        </div>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm leading-relaxed text-white/45">
              Building the future of decentralized finance. Together we grow. Together we prosper.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Send, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  data-cursor
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] text-white/40 transition-all hover:border-royal-purple hover:text-royal-gold hover:shadow-[0_0_20px_rgba(110,0,255,0.2)]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display mb-4 text-xs font-bold tracking-[0.2em] text-royal-gold uppercase">Links</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} data-cursor className="group flex items-center gap-1 text-sm text-white/45 transition-colors hover:text-white">
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display mb-4 text-xs font-bold tracking-[0.2em] text-royal-gold uppercase">Network</h4>
            <ul className="space-y-2 text-sm text-white/45">
              <li>Binance Smart Chain</li>
              <li>USDT BEP20</li>
              <li>Smart Contracts</li>
              <li>RRT Token</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display mb-4 text-xs font-bold tracking-[0.2em] text-royal-gold uppercase">Newsletter</h4>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-white/25 focus:border-royal-purple focus:outline-none"
              />
              <button data-cursor type="submit" className="flex h-10 w-10 items-center justify-center rounded-full bg-royal-purple text-white transition-transform hover:scale-110">
                <Mail size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 md:flex-row">
          <p className="text-xs text-white/30">© {new Date().getFullYear()} Royal Rover</p>
          <p className="font-display text-xs tracking-widest text-white/25 uppercase">
            Decentralised • Secure • Transparent • Community Driven
          </p>
        </div>
      </div>
    </footer>
  );
}
