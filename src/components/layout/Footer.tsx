"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { ArrowUpRight, ShieldCheck, Terminal, Cpu } from "lucide-react";
import { NAV_ITEMS } from "@/components/data/navigation";

export default function Footer() {
  const capabilities = [
    { name: "AI & LLM Engineering", href: "/capabilities#ai-llm" },
    { name: "Cloud & DevOps", href: "/capabilities#cloud-devops" },
    { name: "Cybersecurity Hardening", href: "/capabilities#cybersecurity" },
    { name: "Software Architecture", href: "/capabilities#software" },
    { name: "Interactive & 3D Web", href: "/capabilities#interactive-3d" },
  ];

  const products = [
    { name: "CB Knowledge", href: "/products#cb-knowledge", status: "BETA" },
    { name: "CB Automate", href: "/products#cb-automate", status: "PROD" },
    { name: "CB ModelOps", href: "/products#cb-modelops", status: "ACTIVE" },
    { name: "CB Extract", href: "/products#cb-extract", status: "PROTOTYPE" },
  ];

  return (
    <footer className="w-full bg-[#090909] border-t border-white/10 relative z-20 overflow-hidden">
      {/* Background technical grid accent */}
      <div className="absolute inset-0 bg-grid-tech opacity-40 pointer-events-none" />

      {/* Primary Footer Content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand Column (Col 1-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Logo size="lg" className="mb-6" />
              <p className="text-[#929292] text-sm leading-relaxed max-w-sm font-sans mb-6">
                Independent, founder-led technology engineering studio focused on developing
                intelligent systems, advanced software, AI infrastructure, secure digital
                environments and immersive experiences.
              </p>

              {/* Tagline */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#171717] border border-white/10 text-xs font-mono tracking-widest text-white uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
                DESIGN. DEVELOP. SECURE. DEPLOY.
              </div>
            </div>

            {/* System Status telemetry badge */}
            <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-[11px] text-[#929292] uppercase tracking-wider">
                SYSTEMS OPERATIONAL // PING 12MS // US-EAST
              </span>
            </div>
          </div>

          {/* Navigation Links (Col 6-7) */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-white mb-6 flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-[#E53935]" />
              NAVIGATION
            </h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-sans text-[#929292] hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="text-[10px] font-mono text-[#E53935] opacity-50 group-hover:opacity-100">
                      {item.number}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-sm font-sans text-[#929292] hover:text-[#E53935] transition-colors duration-200 flex items-center gap-1.5 group font-medium"
                >
                  <span className="text-[10px] font-mono text-[#E53935]">06</span>
                  Contact Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Capabilities (Col 8-9) */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-white mb-6 flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-[#E53935]" />
              CAPABILITIES
            </h4>
            <ul className="space-y-3">
              {capabilities.map((cap) => (
                <li key={cap.name}>
                  <Link
                    href={cap.href}
                    className="text-sm font-sans text-[#929292] hover:text-white transition-colors duration-200 block"
                  >
                    {cap.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Proprietary Labs & Channels (Col 10-12) */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-white mb-6 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E53935]" />
              LABS & CHANNELS
            </h4>
            <ul className="space-y-3 mb-6">
              {products.map((prod) => (
                <li key={prod.name}>
                  <Link
                    href={prod.href}
                    className="text-sm font-sans text-[#929292] hover:text-white transition-colors duration-200 flex items-center justify-between group"
                  >
                    <span>{prod.name}</span>
                    <span className="font-mono text-[9px] px-1.5 py-0.5 bg-[#171717] border border-white/10 text-[#E53935] uppercase">
                      {prod.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Direct Connect */}
            <div className="p-4 bg-[#111111] border border-white/10">
              <span className="text-[10px] font-mono text-[#929292] uppercase block mb-1">
                ENGINEERING INQUIRIES
              </span>
              <a
                href="mailto:contact@cbstudio.engineering"
                className="text-xs font-mono text-white hover:text-[#E53935] transition-colors flex items-center gap-1 group font-medium"
              >
                contact@cbstudio.engineering
                <ArrowUpRight className="w-3 h-3 text-[#929292] group-hover:text-[#E53935] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Standards */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-[#929292]">
          <div>
            &copy; 2026 CB STUDIO. ALL RIGHTS RESERVED. FOUNDER-LED TECHNOLOGY STUDIO.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors">EST. ENGINEERING STANDARDS</span>
            <span className="text-white/20">/</span>
            <span className="hover:text-white transition-colors">SECURITY HARDENED</span>
            <span className="text-white/20">/</span>
            <span className="text-[#E53935] hover:text-white transition-colors">
              CONFIDENTIAL R&D
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
