"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { ArrowUpRight, ShieldCheck, Terminal, Cpu, Brain } from "lucide-react";
import { NAV_ITEMS } from "@/components/data/navigation";

export default function Footer() {
  const capabilities = [
    { name: "AI & LLM Engineering", href: "/capabilities#ai-llm" },
    { name: "Private AI Infrastructure", href: "/capabilities#ai-llm" },
    { name: "Enterprise RAG Systems", href: "/capabilities#ai-llm" },
    { name: "Cloud & GPU DevOps", href: "/capabilities#cloud-devops" },
    { name: "Cybersecurity & Enclaves", href: "/capabilities#cybersecurity" },
    { name: "High-Concurrency Software", href: "/capabilities#software" },
  ];

  const products = [
    { name: "CB Knowledge", href: "/products#cb-knowledge", status: "BETA" },
    { name: "CB Automate", href: "/products#cb-automate", status: "PROD" },
    { name: "CB ModelOps", href: "/products#cb-modelops", status: "ACTIVE" },
    { name: "CB Extract", href: "/products#cb-extract", status: "PROTOTYPE" },
  ];

  return (
    <footer className="w-full bg-[#050508] border-t border-white/10 relative z-20 overflow-hidden font-sans">
      {/* Background technical grid accent */}
      <div className="absolute inset-0 bg-grid-dense opacity-20 pointer-events-none" />

      {/* Primary Footer Content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand Column (Col 1-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Logo size="lg" className="mb-6" />
              <p className="text-[#9494A8] text-sm leading-relaxed max-w-sm mb-6">
                Independent AI and technology engineering studio specializing in LLM development,
                private AI infrastructure, RAG systems, AI agents, model deployment, and high-performance
                software systems.
              </p>

              {/* Tagline */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0e0e18] border border-white/10 text-xs font-mono tracking-widest text-[#F1F1F5] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] animate-pulse" />
                DESIGN. DEVELOP. SECURE. DEPLOY.
              </div>
            </div>

            {/* System Status telemetry badge */}
            <div className="mt-8 pt-6 border-t border-white/5 flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]"></span>
              </span>
              <span className="font-mono text-[11px] text-[#9494A8] uppercase tracking-wider">
                GPU CLUSTERS OPERATIONAL // INFERENCE P95 &lt;140MS // US-EAST
              </span>
            </div>
          </div>

          {/* Navigation Links (Col 6-7) */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-white mb-6 flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-[#8B5CF6]" />
              NAVIGATION
            </h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#9494A8] hover:text-white transition-colors duration-200 flex items-center gap-1.5 group min-h-[32px]"
                  >
                    <span className="text-[10px] font-mono text-[#8B5CF6] opacity-60 group-hover:opacity-100">
                      {item.number}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-[#9494A8] hover:text-[#06B6D4] transition-colors duration-200 flex items-center gap-1.5 group font-medium min-h-[32px]"
                >
                  <span className="text-[10px] font-mono text-[#06B6D4]">06</span>
                  Contact Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* Capabilities (Col 8-9) */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-white mb-6 flex items-center gap-2">
              <Brain className="w-3.5 h-3.5 text-[#06B6D4]" />
              AI DISCIPLINES
            </h4>
            <ul className="space-y-3">
              {capabilities.map((cap) => (
                <li key={cap.name}>
                  <Link
                    href={cap.href}
                    className="text-sm text-[#9494A8] hover:text-white transition-colors duration-200 block min-h-[30px]"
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
              <ShieldCheck className="w-3.5 h-3.5 text-[#8B5CF6]" />
              PROPRIETARY LABS
            </h4>
            <ul className="space-y-3 mb-6">
              {products.map((prod) => (
                <li key={prod.name}>
                  <Link
                    href={prod.href}
                    className="text-sm text-[#9494A8] hover:text-white transition-colors duration-200 flex items-center justify-between group min-h-[32px]"
                  >
                    <span>{prod.name}</span>
                    <span className="font-mono text-[9px] px-1.5 py-0.5 bg-[#0e0e18] border border-white/10 text-[#06B6D4] uppercase">
                      {prod.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Direct Connect */}
            <div className="p-4 bg-[#0a0a12] border border-white/10">
              <span className="text-[10px] font-mono text-[#9494A8] uppercase block mb-1">
                ENGINEERING INQUIRIES
              </span>
              <a
                href="mailto:contact@cbstudio.engineering"
                className="text-xs font-mono text-white hover:text-[#8B5CF6] transition-colors flex items-center gap-1 group font-medium"
              >
                contact@cbstudio.engineering
                <ArrowUpRight className="w-3 h-3 text-[#9494A8] group-hover:text-[#8B5CF6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Standards */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-[#9494A8]">
          <div>
            &copy; 2026 CB STUDIO. ALL RIGHTS RESERVED. INDEPENDENT AI &amp; TECHNOLOGY STUDIO.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-white transition-colors">SOVEREIGN AI INFRASTRUCTURE</span>
            <span className="text-white/20">/</span>
            <span className="hover:text-white transition-colors">DETERMINISTIC EVALUATION</span>
            <span className="text-white/20">/</span>
            <span className="text-[#06B6D4] hover:text-white transition-colors">
              CONFIDENTIAL R&amp;D
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
