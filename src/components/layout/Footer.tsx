"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { ArrowUpRight, ShieldCheck, Terminal, Cpu, Brain } from "lucide-react";
import { NAV_ITEMS } from "@/components/data/navigation";

export default function Footer() {
  const capabilities = [
    { name: "AI & LLM Engineering", href: "/services/ai-llm-engineering" },
    { name: "Enterprise RAG Systems", href: "/services/rag-development" },
    { name: "Autonomous Agent Swarms", href: "/services/ai-agents" },
    { name: "Cloud & GPU DevOps", href: "/services/cloud-devops" },
    { name: "Cybersecurity & Enclaves", href: "/services/cybersecurity" },
    { name: "High-Concurrency Software", href: "/services/software-engineering" },
    { name: "3D & Spatial Telemetry", href: "/services/3d-interactive" },
  ];

  const products = [
    { name: "CB Knowledge", href: "/products/cb-knowledge", status: "BETA" },
    { name: "CB Automate", href: "/products/cb-automate", status: "PROD" },
    { name: "CB ModelOps", href: "/products/cb-modelops", status: "ACTIVE" },
    { name: "CB Extract", href: "/products/cb-extract", status: "PROTOTYPE" },
  ];

  return (
    <footer className="w-full bg-[var(--bg-page)] border-t border-[var(--rule-strong)] relative z-20 font-sans">
      {/* Primary Ruled Footer Grid */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-[var(--rule-subtle)]">
          {/* Brand Column (Col 1-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Logo size="lg" className="mb-6" />
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-sm mb-6">
                Independent AI and technology engineering studio specializing in sovereign LLM
                infrastructure, deterministic RAG architectures, multi-agent swarms, and mission-critical software systems.
              </p>

              {/* Tagline */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] text-xs font-mono tracking-widest text-[var(--text-primary)] uppercase">
                <span className="w-1.5 h-1.5 bg-[var(--accent)]" />
                DESIGN. DEVELOP. SECURE. DEPLOY.
              </div>
            </div>

            {/* System Status Telemetry Line in Mono */}
            <div className="mt-8 pt-4 border-t border-[var(--rule-subtle)] flex items-center gap-3 font-mono text-[11px] text-[var(--text-secondary)] uppercase">
              <span className="w-1.5 h-1.5 bg-[var(--status-active)]" />
              <span>CLUSTER TELEMETRY // P95 &lt;140MS // ZERO REGRESSION // US-EAST</span>
            </div>
          </div>

          {/* Navigation Links (Col 6-7) */}
          <div className="lg:col-span-2 border-l border-[var(--rule-subtle)] pl-6 lg:pl-8">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
              NAVIGATION
            </h4>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 flex items-center gap-1.5 group min-h-[30px]"
                  >
                    <span className="text-[10px] font-mono text-[var(--accent)] opacity-70 group-hover:opacity-100">
                      {item.number}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-150 flex items-center gap-1.5 group min-h-[30px]"
                >
                  <span className="text-[10px] font-mono text-[var(--accent)]">06</span>
                  Contact Studio
                </Link>
              </li>
            </ul>
          </div>

          {/* AI Disciplines (Col 8-9) */}
          <div className="lg:col-span-2 border-l border-[var(--rule-subtle)] pl-6 lg:pl-8">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <Brain className="w-3.5 h-3.5 text-[var(--accent)]" />
              DISCIPLINES
            </h4>
            <ul className="space-y-2.5">
              {capabilities.map((cap) => (
                <li key={cap.name}>
                  <Link
                    href={cap.href}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 block min-h-[30px]"
                  >
                    {cap.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Proprietary Labs (Col 10-12) */}
          <div className="lg:col-span-3 border-l border-[var(--rule-subtle)] pl-6 lg:pl-8">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent)]" />
              PROPRIETARY LABS
            </h4>
            <ul className="space-y-2.5 mb-6">
              {products.map((prod) => (
                <li key={prod.name}>
                  <Link
                    href={prod.href}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 flex items-center justify-between group min-h-[30px]"
                  >
                    <span>{prod.name}</span>
                    <span className="font-mono text-[9px] px-1.5 py-0.5 border border-[var(--rule-subtle)] text-[var(--accent)] uppercase">
                      {prod.status}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Direct Connect */}
            <div className="p-3 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
              <span className="text-[10px] font-mono text-[var(--text-secondary)] uppercase block mb-1">
                ENGINEERING INQUIRIES
              </span>
              <a
                href="mailto:contact@cbstudio.engineering"
                className="text-xs font-mono text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors flex items-center gap-1 group font-medium"
              >
                contact@cbstudio.engineering
                <ArrowUpRight className="w-3 h-3 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Ruled Grid line */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-secondary)]">
          <div>
            &copy; 2026 CB STUDIO. ALL RIGHTS RESERVED. SOVEREIGN AI &amp; INFRASTRUCTURE.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-[var(--text-primary)] transition-colors">DETERMINISTIC EVALUATION</span>
            <span className="text-[var(--rule-strong)]">/</span>
            <span className="hover:text-[var(--text-primary)] transition-colors">AIR-GAPPED COMPLIANCE</span>
            <span className="text-[var(--rule-strong)]">/</span>
            <span className="text-[var(--accent)] hover:underline">
              ENCLAVE SECURED
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
