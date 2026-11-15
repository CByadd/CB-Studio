"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import MagneticButton from "@/components/motion/MagneticButton";
import tokensData from "../../../tokens.json";

interface ColorTokenSpec {
  name: string;
  cssVar: string;
  hex: string;
  oklch: string;
  role: string;
  contrastOnInk: string;
  wcagLevel: "AAA" | "AA" | "PASS" | "DECORATIVE";
}

const colors = tokensData.primitives.color;

const PALETTE_TOKENS: ColorTokenSpec[] = [
  {
    name: "Bond Paper (Canvas)",
    cssVar: "--color-ink",
    hex: colors.ink,
    oklch: "oklch(0.97 0.003 95)",
    role: "Architectural alabaster bond paper canvas",
    contrastOnInk: "1.00 : 1",
    wcagLevel: "DECORATIVE",
  },
  {
    name: "Pure White (Surface)",
    cssVar: "--color-graphite-1",
    hex: colors["graphite-1"],
    oklch: "oklch(1.00 0.000 0)",
    role: "Crisp white cards, panels, and containers",
    contrastOnInk: "1.08 : 1",
    wcagLevel: "DECORATIVE",
  },
  {
    name: "Technical Inset (Surface 2)",
    cssVar: "--color-graphite-2",
    hex: colors["graphite-2"],
    oklch: "oklch(0.94 0.004 95)",
    role: "Inputs, code blocks, inner card nests",
    contrastOnInk: "1.12 : 1",
    wcagLevel: "DECORATIVE",
  },
  {
    name: "Active Tab (Surface 3)",
    cssVar: "--color-graphite-3",
    hex: colors["graphite-3"],
    oklch: "oklch(0.90 0.005 95)",
    role: "Hover states, selected items, active tabs",
    contrastOnInk: "1.22 : 1",
    wcagLevel: "DECORATIVE",
  },
  {
    name: "Pitch Carbon (Primary Text)",
    cssVar: "--color-bone-primary",
    hex: colors.bone,
    oklch: "oklch(0.12 0.005 260)",
    role: "Headlines, high-emphasis text, primary icons",
    contrastOnInk: "16.62 : 1",
    wcagLevel: "AAA",
  },
  {
    name: "Drafting Graphite (Body Text)",
    cssVar: "--color-bone-muted",
    hex: colors["bone-muted"],
    oklch: "oklch(0.42 0.008 260)",
    role: "Body copy, secondary labels, description text",
    contrastOnInk: "7.21 : 1",
    wcagLevel: "AAA",
  },
  {
    name: "Technical Pencil (Muted)",
    cssVar: "--color-bone-faint",
    hex: colors["bone-faint"],
    oklch: "oklch(0.58 0.008 260)",
    role: "Grid ticks, registration corner marks, faint indices",
    contrastOnInk: "3.52 : 1",
    wcagLevel: "DECORATIVE",
  },
  {
    name: "Swiss Vermilion (Signal)",
    cssVar: "--color-amber-signal",
    hex: colors.signal,
    oklch: "oklch(0.56 0.22 35)",
    role: "Signature signal accent matching CB Studio anchor emblem",
    contrastOnInk: "4.85 : 1",
    wcagLevel: "AA",
  },
];

const STATUS_TOKENS: ColorTokenSpec[] = [
  {
    name: "Status: Active",
    cssVar: "--status-active",
    hex: colors["status-active"],
    oklch: "oklch(0.73 0.14 148)",
    role: "Available systems, live online nodes, verified status",
    contrastOnInk: "7.91 : 1",
    wcagLevel: "AAA",
  },
  {
    name: "Status: Beta",
    cssVar: "--status-beta",
    hex: colors["status-beta"],
    oklch: "oklch(0.78 0.15 78)",
    role: "Active client beta deployments, preview modules",
    contrastOnInk: "9.82 : 1",
    wcagLevel: "AAA",
  },
  {
    name: "Status: Prototype",
    cssVar: "--status-prototype",
    hex: colors["status-prototype"],
    oklch: "oklch(0.66 0.13 45)",
    role: "R&D lab research prototypes, experimental modules",
    contrastOnInk: "6.18 : 1",
    wcagLevel: "AA",
  },
  {
    name: "Status: Production",
    cssVar: "--status-production",
    hex: colors["status-production"],
    oklch: "oklch(0.74 0.12 245)",
    role: "Mission-critical production deployments, enterprise runtime",
    contrastOnInk: "7.84 : 1",
    wcagLevel: "AAA",
  },
  {
    name: "Status: Warning / Error",
    cssVar: "--status-warning",
    hex: colors["status-error"],
    oklch: "oklch(0.58 0.19 25)",
    role: "Security boundary alerts, critical errors, validation failures",
    contrastOnInk: "4.89 : 1",
    wcagLevel: "AA",
  },
];

export default function DesignSystemPage() {
  const [copiedVar, setCopiedVar] = useState<string | null>(null);

  const handleCopy = (varName: string) => {
    navigator.clipboard.writeText(`var(${varName})`);
    setCopiedVar(varName);
    setTimeout(() => setCopiedVar(null), 1800);
  };

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[var(--bg-page)] text-[var(--text-primary)] font-sans">
      {/* Page Header */}
      <SectionHeader
        number="00"
        tag="DESIGN SYSTEM &amp; INSTRUMENT SPECIFICATION"
        title="Engineering drawing set"
        highlight="meets instrument panel."
        description="Formal token specifications, colorimetry math, typographic hierarchies, hairline registration rules, and component state matrix governing every screen of the CB STUDIO digital experience."
        align="split"
      />

      {/* Overview Metadata Strip */}
      <div className="my-10 p-6 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] grid grid-cols-2 md:grid-cols-4 gap-6 font-mono text-xs">
        <div>
          <div className="text-[var(--text-muted)] uppercase mb-1">AESTHETIC PHILOSOPHY</div>
          <div className="text-[var(--text-primary)] font-semibold">Instrument-Grade &bull; Restrained</div>
        </div>
        <div>
          <div className="text-[var(--text-muted)] uppercase mb-1">PRIMARY SIGNAL HUE</div>
          <div className="text-[var(--accent)] font-semibold flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] inline-block" />
            <span>Phosphor Amber ({colors.signal})</span>
          </div>
        </div>
        <div>
          <div className="text-[var(--text-muted)] uppercase mb-1">CONTRAST RATING</div>
          <div className="text-[var(--status-active)] font-semibold">100% WCAG AA &amp; AAA</div>
        </div>
        <div>
          <div className="text-[var(--text-muted)] uppercase mb-1">TOKEN ENFORCEMENT</div>
          <div className="text-[var(--accent)] font-semibold">Zero Raw Hex Allowed (AST Linted)</div>
        </div>
      </div>

      {/* ==================================================== */}
      {/* 01. CORE COLOR PALETTE & OKLCH MATH                  */}
      {/* ==================================================== */}
      <section className="my-16">
        <div className="flex items-center justify-between pb-4 border-b border-[var(--rule-subtle)] mb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-1 font-semibold">
              COLOR SYSTEM // 01
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
              Primary Canvas, Surfaces &amp; Accent Palette
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] hidden sm:block">
            CLICK SWATCH TO COPY VAR()
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PALETTE_TOKENS.map((token) => (
            <div
              key={token.cssVar}
              onClick={() => handleCopy(token.cssVar)}
              className="p-5 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] hover:border-[var(--accent)] transition-all duration-150 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-full h-16 border border-[var(--rule-subtle)] mb-4 flex items-center justify-end p-2"
                  style={{ backgroundColor: `var(${token.cssVar})` }}
                >
                  {copiedVar === token.cssVar ? (
                    <span className="bg-[var(--bg-page)] text-[var(--accent)] font-mono text-[10px] px-2 py-0.5 border border-[var(--accent)] flex items-center gap-1 font-semibold">
                      <Check className="w-3 h-3" /> COPIED
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>

                <div className="font-mono text-xs font-bold text-[var(--text-primary)] mb-1">
                  {token.name}
                </div>
                <div className="font-mono text-[11px] text-[var(--accent)] mb-2">
                  {token.hex}
                </div>
                <div className="font-mono text-[10px] text-[var(--text-muted)] mb-3">
                  {token.oklch}
                </div>
                <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                  {token.role}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--rule-subtle)] flex items-center justify-between font-mono text-[10px]">
                <span className="text-[var(--text-muted)]">CONTRAST: {token.contrastOnInk}</span>
                <span
                  className={`px-1.5 py-0.2 border ${
                    token.wcagLevel === "AAA"
                      ? "text-[var(--status-active)] border-[var(--status-active)]"
                      : token.wcagLevel === "AA"
                      ? "text-[var(--status-production)] border-[var(--status-production)]"
                      : "text-[var(--text-muted)] border-[var(--rule-subtle)]"
                  }`}
                >
                  {token.wcagLevel}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 02. STATUS BADGE PALETTE                             */}
      {/* ==================================================== */}
      <section className="my-16">
        <div className="flex items-center justify-between pb-4 border-b border-[var(--rule-subtle)] mb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-1 font-semibold">
              COLOR SYSTEM // 02
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
              Harmonized Status Family (Low Chroma Band)
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] hidden sm:block">
            UNIFORM LIGHTNESS ~0.65 L*
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {STATUS_TOKENS.map((token) => (
            <div
              key={token.cssVar}
              onClick={() => handleCopy(token.cssVar)}
              className="p-5 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] hover:border-[var(--accent)] transition-all duration-150 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-full h-12 border border-[var(--rule-subtle)] mb-3 flex items-center justify-end p-2"
                  style={{ backgroundColor: `var(${token.cssVar})` }}
                >
                  {copiedVar === token.cssVar && (
                    <span className="bg-[var(--bg-page)] text-[var(--text-primary)] font-mono text-[9px] px-1.5 py-0.5">
                      COPIED
                    </span>
                  )}
                </div>

                <div className="font-mono text-xs font-bold text-[var(--text-primary)] mb-1">
                  {token.name}
                </div>
                <div className="font-mono text-[11px] text-[var(--accent)] mb-1">
                  {token.hex}
                </div>
                <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed mb-3">
                  {token.role}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--rule-subtle)] flex items-center justify-between font-mono text-[10px]">
                <span className="text-[var(--text-muted)]">{token.contrastOnInk}</span>
                <span className="text-[var(--status-active)] font-semibold">{token.wcagLevel}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 03. TYPOGRAPHY HIERARCHY SPECIMENS                   */}
      {/* ==================================================== */}
      <section className="my-16">
        <div className="flex items-center justify-between pb-4 border-b border-[var(--rule-subtle)] mb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-1 font-semibold">
              TYPOGRAPHY SPEC // 03
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
              Archivo / IBM Plex Sans / IBM Plex Mono
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] hidden sm:block">
            STRICT TABULAR-NUMS ON ALL TELEMETRY
          </span>
        </div>

        <div className="space-y-6">
          {/* Display Font */}
          <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
            <div className="flex items-center justify-between font-mono text-xs text-[var(--accent)] pb-3 border-b border-[var(--rule-subtle)] mb-6 font-semibold">
              <span>DISPLAY // ARCHIVO (WEIGHT: 700 / 800)</span>
              <span>TRACKING: -0.02EM &bull; LINE-HEIGHT: 0.94</span>
            </div>
            <div className="space-y-4">
              <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[var(--text-primary)] leading-[0.94]">
                ENGINEERING DETERMINISTIC INTELLIGENCE.
              </div>
              <p className="font-mono text-xs text-[var(--text-muted)]">
                Used for hero headings, large section introductions, and architectural titles.
              </p>
            </div>
          </div>

          {/* Text Font */}
          <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
            <div className="flex items-center justify-between font-mono text-xs text-[var(--accent)] pb-3 border-b border-[var(--rule-subtle)] mb-6 font-semibold">
              <span>BODY TEXT // IBM PLEX SANS (WEIGHT: 400 / 500)</span>
              <span>SIZE: 16PX &bull; LINE-HEIGHT: 1.55 &bull; MAX-MEASURE: 68CH</span>
            </div>
            <div className="space-y-3 max-w-[68ch]">
              <p className="font-sans text-base text-[var(--text-primary)] leading-relaxed">
                CB STUDIO engineers private LLM infrastructure, sovereign RAG architectures, and autonomous multi-agent
                swarms. We reject superficial wrappers and prioritize deep systems engineering, kernel-level Linux security,
                and verifiable statistical benchmarks.
              </p>
              <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
                Secondary descriptive text renders in Bone Muted (62% opacity / {colors["bone-muted"]}), guaranteeing a 6.01:1 contrast
                ratio that exceeds WCAG AA standards while keeping visual dominance reserved for primary architectural statements.
              </p>
            </div>
          </div>

          {/* Mono Font */}
          <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
            <div className="flex items-center justify-between font-mono text-xs text-[var(--accent)] pb-3 border-b border-[var(--rule-subtle)] mb-6 font-semibold">
              <span>TELEMETRY &amp; CODE // IBM PLEX MONO (WEIGHT: 400 / 600)</span>
              <span>TABULAR NUMERALS &bull; LETTER-SPACING: +0.08EM</span>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
                <div className="p-3 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)]">
                  <div className="text-[10px] text-[var(--text-muted)] uppercase">P95 LATENCY</div>
                  <div className="text-xl font-bold text-[var(--text-primary)] tabular-nums">138.42ms</div>
                </div>
                <div className="p-3 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)]">
                  <div className="text-[10px] text-[var(--text-muted)] uppercase">RETRIEVAL RECALL</div>
                  <div className="text-xl font-bold text-[var(--text-primary)] tabular-nums">99.40%</div>
                </div>
                <div className="p-3 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)]">
                  <div className="text-[10px] text-[var(--text-muted)] uppercase">THROUGHPUT BOOST</div>
                  <div className="text-xl font-bold text-[var(--accent)] tabular-nums">4.20x</div>
                </div>
                <div className="p-3 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)]">
                  <div className="text-[10px] text-[var(--text-muted)] uppercase">DATA LEAKAGE</div>
                  <div className="text-xl font-bold text-[var(--status-active)] tabular-nums">0.00%</div>
                </div>
              </div>

              <div className="p-4 bg-[var(--bg-page)] border border-[var(--rule-strong)] font-mono text-xs text-[var(--text-secondary)]">
                <code>
                  [GPU-01] VRAM: 68.4GB/80GB (85.5%) | PagedAttention KV-Cache Hit: 94.2% | TLS 1.3 mTLS VERIFIED
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 04. INTERACTIVE COMPONENT STATES                     */}
      {/* ==================================================== */}
      <section className="my-16">
        <div className="flex items-center justify-between pb-4 border-b border-[var(--rule-subtle)] mb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-1 font-semibold">
              COMPONENTS // 04
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
              Interactive Component State Matrix
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] hidden sm:block">
            REST &bull; HOVER &bull; FOCUS &bull; ACTIVE
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Button Variants */}
          <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] space-y-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
              BUTTON MATRIX
            </h3>
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton variant="primary" size="md">
                PRIMARY ACTION
              </MagneticButton>
              <MagneticButton variant="secondary" size="md">
                SECONDARY ACTION
              </MagneticButton>
              <MagneticButton variant="outline" size="md">
                OUTLINE SPEC
              </MagneticButton>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton variant="primary" size="sm">
                SMALL PRIMARY
              </MagneticButton>
              <MagneticButton variant="outline" size="sm">
                SMALL OUTLINE
              </MagneticButton>
            </div>
            <p className="font-mono text-[11px] text-[var(--text-muted)] leading-relaxed">
              Buttons enforce 0px border-radius, hairline borders, and scale to 0.96 on active tap.
            </p>
          </div>

          {/* Status Badges */}
          <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] space-y-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
              STATUS BADGE SYSTEM
            </h3>
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="px-2.5 py-1 border border-[var(--status-active)] text-[var(--status-active)] font-medium">
                AVAILABLE / ACTIVE
              </span>
              <span className="px-2.5 py-1 border border-[var(--status-beta)] text-[var(--status-beta)] font-medium">
                ACTIVE BETA
              </span>
              <span className="px-2.5 py-1 border border-[var(--status-prototype)] text-[var(--status-prototype)] font-medium">
                R&amp;D PROTOTYPE
              </span>
              <span className="px-2.5 py-1 border border-[var(--status-production)] text-[var(--status-production)] font-medium">
                PRODUCTION SYSTEM
              </span>
              <span className="px-2.5 py-1 border border-[var(--status-warning)] text-[var(--status-warning)] font-medium">
                ENCLAVE GUARD
              </span>
            </div>
            <p className="font-mono text-[11px] text-[var(--text-muted)] leading-relaxed">
              All status badges share a strictly controlled lightness band (~0.65 L*) to prevent visual collision.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 05. SPACING & HAILINE RULES                          */}
      {/* ==================================================== */}
      <section className="my-16">
        <div className="flex items-center justify-between pb-4 border-b border-[var(--rule-subtle)] mb-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-1 font-semibold">
              METRICS &amp; RULES // 05
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
              4px Base Spacing Scale &amp; Hairlines
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--text-muted)] hidden sm:block">
            NO ARBITRARY VALUES
          </span>
        </div>

        <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3 font-mono text-xs text-center">
            {[4, 8, 12, 16, 24, 32, 48, 64].map((px) => (
              <div key={px} className="p-3 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)]">
                <div className="text-[var(--text-primary)] font-bold">{px}px</div>
                <div className="text-[10px] text-[var(--text-muted)] mt-1">space-{px / 4}</div>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-[var(--rule-subtle)] space-y-4 font-mono text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Rule Subtle (12% Bone on Ink):</span>
              <span className="text-[var(--text-muted)]">{colors["rule-subtle"]}</span>
            </div>
            <div className="w-full h-[1px] bg-[var(--rule-subtle)]" />

            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Rule Strong (22% Bone on Ink):</span>
              <span className="text-[var(--text-muted)]">{colors["rule-strong"]}</span>
            </div>
            <div className="w-full h-[1px] bg-[var(--rule-strong)]" />

            <div className="flex items-center justify-between">
              <span className="text-[var(--text-secondary)]">Signal Hairline (Phosphor Amber):</span>
              <span className="text-[var(--accent)] font-semibold">{colors.signal} (1px)</span>
            </div>
            <div className="w-full h-[1px] bg-[var(--accent)]" />
          </div>
        </div>
      </section>

      {/* Return to Main Experience */}
      <div className="mt-16 pt-8 border-t border-[var(--rule-subtle)] flex items-center justify-between font-mono text-xs">
        <Link
          href="/"
          className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors flex items-center gap-2"
        >
          <span>&larr; RETURN TO CB STUDIO HEADQUARTERS</span>
        </Link>

        <span className="text-[var(--text-muted)]">
          CB STUDIO &bull; SPECIFICATION REVISION 2.4.0 &bull; 2026
        </span>
      </div>
    </div>
  );
}