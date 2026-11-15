"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Terminal } from "lucide-react";
import { AI_CAPABILITIES_DATA } from "@/components/data/capabilities-ai";

const CAPABILITY_SERVICE_MAP: Record<string, string> = {
  "custom-llm": "ai-llm-engineering",
  "enterprise-rag": "rag-development",
  "agent-orchestration": "ai-agents",
  "cloud-infrastructure": "cloud-devops",
  "security-hardening": "cybersecurity",
  "system-architecture": "software-engineering",
  "spatial-3d": "3d-interactive",
};

export default function AICapabilitiesMatrix() {
  const [selectedId, setSelectedId] = useState<string>("custom-llm");

  const activeCapability =
    AI_CAPABILITIES_DATA.find((c) => c.id === selectedId) || AI_CAPABILITIES_DATA[0];

  const serviceSlug = CAPABILITY_SERVICE_MAP[activeCapability.id] || "ai-llm-engineering";

  return (
    <div className="w-full my-8">
      {/* Capability Selector — Ruled Grid with Monospace Indices */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border border-[var(--rule-subtle)] divide-x divide-y lg:divide-y-0 divide-[var(--rule-subtle)] mb-8 bg-[var(--bg-raised-1)]">
        {AI_CAPABILITIES_DATA.map((cap) => {
          const isSelected = cap.id === selectedId;
          return (
            <button
              key={cap.id}
              onClick={() => setSelectedId(cap.id)}
              className={`p-3.5 text-left font-mono transition-colors duration-150 relative cursor-pointer focus-visible:outline-none ${
                isSelected
                  ? "bg-[var(--bg-raised-2)] text-[var(--text-primary)]"
                  : "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-raised-2)]"
              }`}
            >
              <div className="flex items-center justify-between mb-2 text-[10px]">
                <span className={`font-bold transition-colors ${isSelected ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"}`}>
                  {cap.number}
                </span>
                {isSelected && <span className="w-1.5 h-1.5 bg-[var(--accent)]" />}
              </div>
              <div className="text-[11px] font-bold font-display uppercase tracking-tight line-clamp-2 leading-tight">
                {cap.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Capability Deep-Dive Dossier */}
      <div className="p-8 md:p-12 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] relative font-sans">
        {/* Corner Registration Marks */}
        <div className="registration-corner-tl" />
        <div className="registration-corner-tr" />
        <div className="registration-corner-bl" />
        <div className="registration-corner-br" />

        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-[var(--rule-subtle)] gap-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-secondary)] uppercase mb-2">
              <span className="text-[var(--accent)] font-bold">CAPABILITY // {activeCapability.number}</span>
              <span className="text-[var(--rule-strong)]">|</span>
              <span className="text-[var(--text-primary)] font-medium tabular-nums">
                {activeCapability.benchmark.label}: {activeCapability.benchmark.value}
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] mb-2">
              {activeCapability.title}
            </h3>
            <p className="font-mono text-xs sm:text-sm text-[var(--text-secondary)] italic">
              &ldquo;{activeCapability.tagline}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/services/${serviceSlug}`}
              className="px-5 py-3 border border-[var(--rule-subtle)] bg-[var(--bg-raised-2)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] font-mono text-xs uppercase tracking-wider font-semibold transition-all flex items-center gap-2 min-h-[44px]"
            >
              <span>SPECIFICATION</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-mono text-xs uppercase tracking-wider font-semibold transition-opacity duration-150 hover:opacity-90 flex items-center gap-2 min-h-[44px]"
            >
              <span>INQUIRE ON {activeCapability.number}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Architecture & Implementation Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
          {/* Left Column: Summary & Specifications */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-3">
                ENGINEERING SPECIFICATION
              </h4>
              <p className="text-sm sm:text-base text-[var(--text-primary)] leading-[1.55] max-w-[68ch]">
                {activeCapability.summary}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-3">
                SYSTEM ARCHITECTURE HIGHLIGHTS
              </h4>
              <div className="space-y-2.5">
                {activeCapability.architectureHighlights.map((highlight, hIdx) => (
                  <div key={hIdx} className="p-3 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] flex items-start gap-3">
                    <span className="font-mono text-xs text-[var(--accent)] mt-0.5">0{hIdx + 1}</span>
                    <span className="text-xs text-[var(--text-secondary)] leading-relaxed font-sans">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Outlined Mono Tags */}
            <div className="pt-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-secondary)] block mb-2">
                DEPLOYED RUNTIMES
              </span>
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {activeCapability.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 border border-[var(--rule-subtle)] text-[var(--text-primary)] text-xs rounded-[var(--primitive-radius-sm)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Code Panel (Graphite 2 Surface, Restrained Syntax Theme) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="bg-[var(--code-bg)] border border-[var(--code-border)] flex-1 flex flex-col font-mono text-xs">
              {/* Filename Bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--bg-raised-1)] border-b border-[var(--rule-subtle)] text-[10px] text-[var(--text-secondary)]">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span className="text-[var(--text-primary)] font-bold">SPECIFICATION_IMPLEMENTATION.PY</span>
                </div>
                <span>TYPE-CHECKED</span>
              </div>

              {/* Code Surface (Only Bone, Muted Bone, Signal) */}
              <pre className="p-4 text-[var(--code-text)] text-xs leading-[1.6] overflow-x-auto flex-1 font-mono selection:bg-[var(--accent)] selection:text-[var(--accent-contrast)]">
                <code>{activeCapability.codeSnippet}</code>
              </pre>

              <div className="px-4 py-2.5 border-t border-[var(--rule-subtle)] bg-[var(--bg-raised-1)] flex items-center justify-between text-[10px] text-[var(--text-secondary)]">
                <span>STATUS: VERIFIED</span>
                <span className="text-[var(--accent)] font-bold tabular-nums">
                  BENCHMARK: {activeCapability.benchmark.label} ({activeCapability.benchmark.value})
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
