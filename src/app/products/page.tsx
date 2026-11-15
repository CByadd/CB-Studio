"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, AlertCircle, Terminal, Layers, Cpu, Database, Activity, Play } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TechDiagram from "@/components/ui/TechDiagram";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import { PRODUCTS, ProductSystem } from "@/components/data/products";

export default function ProductsPage() {
  const [activeProduct, setActiveProduct] = useState<string>("cb-knowledge");
  const [interactiveOutput, setInteractiveOutput] = useState<string>("");
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const selectedProduct = PRODUCTS.find((p) => p.id === activeProduct) || PRODUCTS[0];

  const handleSimulate = (productId: string) => {
    setIsSimulating(true);
    setInteractiveOutput("Connecting to localized NVIDIA H100 GPU cluster...\nInitializing quantized vector embeddings...");

    setTimeout(() => {
      if (productId === "cb-knowledge") {
        setInteractiveOutput(
          `[QUERY]: "What are the kernel sysctl isolation flags for bare-metal multi-tenancy?"\n` +
          `[STAGE 1]: Dense vector search retrieved 12 candidate chunks (bge-large-en).\n` +
          `[STAGE 2]: BM25 lexical query boost applied for exact token "sysctl".\n` +
          `[STAGE 3]: Cross-encoder re-ranking scored top 3 chunks (Confidence: 0.984).\n` +
          `[RESPONSE]: "Enforce 'kernel.unprivileged_userns_clone = 0' and 'net.ipv4.conf.all.rp_filter = 1' to mitigate unprivileged namespace container escapes."\n` +
          `[VERIFIED CITATION]: /docs/security/kernel-baseline.md#L42-L68 [SHA256: 7f8a3c...e901]`
        );
      } else if (productId === "cb-automate") {
        setInteractiveOutput(
          `[TRIGGER]: Webhook event received -> 'build-pipeline-failure'\n` +
          `[STATE]: Created durable workflow state machine ID: #wf-84920\n` +
          `[AGENT 1]: Triaging stack trace in isolated micro-sandbox (Docker PID: 4092)\n` +
          `[AGENT 2]: Lint & AST analysis suggests missing environment variable 'DATABASE_URL'\n` +
          `[CONSENSUS]: Automated repair pull request generated with unit test verification.\n` +
          `[STATUS]: Awaiting human sign-off before production merge. [ZERO STATE LOSS]`
        );
      } else if (productId === "cb-modelops") {
        setInteractiveOutput(
          `[TELEMETRY]: GPU Cluster Pool A (4x NVIDIA H100 SXM5 80GB)\n` +
          `[METRICS]: VRAM Utilization: 68.4% | KV-Cache PagedAttention: 84.1%\n` +
          `[THROUGHPUT]: Continuous batching delivering 1,420 tokens/sec across 48 concurrent streams\n` +
          `[EVALUATION]: Real-time hallucination scoring: 0.002 (Within target < 0.01)\n` +
          `[SCALING]: Idle GPU instances scaled to zero. Current hourly savings: $14.20/hr`
        );
      } else {
        setInteractiveOutput(
          `[INGEST]: Complex multi-page scanned PDF (Engineering Schematic & Bill of Materials)\n` +
          `[VISION]: Neural deskewing and adaptive contrast normalization applied (42ms)\n` +
          `[TABLE EXTRACTION]: Detected 4-tier nested engineering table with 48 electrical components\n` +
          `[VALIDATION]: Mathematical verification passed (Column sum = $184,920.00 == Total)\n` +
          `[OUTPUT]: Strict validated Pydantic JSON schema generated with 100% field compliance.`
        );
      }
      setIsSimulating(false);
    }, 600);
  };

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[#050508]">
      {/* Header */}
      <SectionHeader
        number="04"
        tag="PROPRIETARY AI SYSTEMS"
        title="In-house intelligence platforms."
        highlight="Designed for sovereignty."
        description="A portfolio of proprietary technology products, workflow engines, and infrastructure platforms engineered by CB STUDIO. We transparently identify live products, active betas, and research lab prototypes."
        align="split"
      />

      {/* Product Selection Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-12">
        {PRODUCTS.map((prod) => {
          const isSelected = prod.id === activeProduct;
          return (
            <button
              key={prod.id}
              onClick={() => {
                setActiveProduct(prod.id);
                setInteractiveOutput("");
              }}
              className={`p-6 text-left border transition-all duration-200 font-mono cursor-pointer ${
                isSelected
                  ? "bg-[#141424] border-[#8B5CF6] shadow-[0_0_24px_rgba(139,92,246,0.25)]"
                  : "bg-[#0b0b12] border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-white uppercase">{prod.name}</span>
                <span
                  className="text-[9px] px-1.5 py-0.5 border"
                  style={{
                    borderColor: prod.status === "AVAILABLE" ? "#10B981" : "#8B5CF6",
                    color: prod.status === "AVAILABLE" ? "#10B981" : "#8B5CF6",
                  }}
                >
                  {prod.status.replace("_", " ")}
                </span>
              </div>
              <div className="text-xs text-[#9494A8] font-sans truncate">{prod.subtitle}</div>
            </button>
          );
        })}
      </div>

      {/* Selected Product In-Depth Architectural Dossier */}
      <div className="bg-[#0e0e18] border border-white/10 p-8 md:p-12 my-8 font-sans">
        {/* Top Product Meta */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-[#9494A8] mb-2">
              <span className="text-[#8B5CF6] font-bold">{selectedProduct.category}</span>
              <span>/</span>
              <span>AVAILABILITY: {selectedProduct.availability}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-white mb-2">
              {selectedProduct.name}
            </h2>
            <p className="font-mono text-xs sm:text-sm text-[#06B6D4]">
              {selectedProduct.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <MagneticButton
              onClick={() => handleSimulate(selectedProduct.id)}
              variant="secondary"
              size="md"
              showArrow={false}
              className="flex items-center gap-2 border-white/20"
            >
              <Play className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>RUN LIVE SIMULATOR</span>
            </MagneticButton>

            <MagneticButton
              href="/contact"
              variant="primary"
              size="md"
              className="bg-[#8B5CF6] hover:bg-[#7C3AED] border-[#8B5CF6] shadow-[0_0_20px_rgba(139,92,246,0.3)]"
            >
              REQUEST ACCESS / INQUIRE
            </MagneticButton>
          </div>
        </div>

        {/* Live Simulator Console Output */}
        {interactiveOutput && (
          <div className="my-8 p-6 bg-[#06060a] border border-[#8B5CF6]/50 font-mono text-xs text-[#F1F1F5] relative">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[10px] text-[#9494A8]">
              <span className="text-[#06B6D4] font-bold">
                SIMULATION OUTPUT // {selectedProduct.name.toUpperCase()}
              </span>
              <span className="text-[#10B981]">TELEMETRY: VERIFIED 200 OK</span>
            </div>
            <pre className="whitespace-pre-wrap leading-relaxed text-[#06B6D4]">
              {interactiveOutput}
            </pre>
          </div>
        )}

        {/* Overview & Problem Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-10">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#9494A8]">
              SYSTEM OVERVIEW
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#F1F1F5] leading-relaxed">
              {selectedProduct.overview}
            </p>

            <div className="p-4 bg-[#141422] border-l-2 border-[#8B5CF6] mt-6">
              <span className="font-mono text-xs text-[#8B5CF6] uppercase font-bold block mb-1">
                PROBLEM IT SOLVES
              </span>
              <p className="font-sans text-xs sm:text-sm text-[#9494A8] leading-relaxed">
                {selectedProduct.problemStatement}
              </p>
            </div>
          </div>

          {/* Benchmark Metrics */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#9494A8]">
              BENCHMARK METRICS
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {selectedProduct.metrics.map((m) => (
                <div key={m.label} className="p-4 bg-[#08080e] border border-white/10 text-center font-mono">
                  <div className="text-[10px] text-[#9494A8] uppercase">{m.label}</div>
                  <div className="text-base sm:text-lg font-bold text-white mt-1">{m.value}</div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-[#141422] border border-white/10 font-mono text-xs">
              <span className="text-[#9494A8] uppercase text-[10px] block mb-2">DEPLOYMENT TARGETS</span>
              <div className="text-white space-y-1 text-xs">
                <div>&bull; Bare-Metal Linux GPU Clusters (NVIDIA H100 / L40S)</div>
                <div>&bull; Sovereign Private AWS VPC / Google Cloud Dedicated</div>
                <div>&bull; Air-Gapped High-Security Enterprise Enclaves</div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature List */}
        <div className="my-10 pt-10 border-t border-white/10">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#9494A8] mb-6">
            CORE ARCHITECTURAL FEATURES
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selectedProduct.features.map((feat) => (
              <div key={feat.title} className="p-6 bg-[#090910] border border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8B5CF6]" />
                  <h4 className="font-mono text-sm font-bold text-white">{feat.title}</h4>
                </div>
                <p className="font-sans text-xs text-[#9494A8] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Tier Architecture Specification */}
        <div className="my-10 pt-10 border-t border-white/10">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[#9494A8] mb-6">
            4-TIER PIPELINE SPECIFICATION
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 bg-[#141422] border border-white/10">
              <span className="text-[10px] text-[#8B5CF6] uppercase block mb-1">01 // INGESTION</span>
              <p className="text-[#F1F1F5] font-sans text-xs">{selectedProduct.architecture.ingestion}</p>
            </div>
            <div className="p-4 bg-[#141422] border border-white/10">
              <span className="text-[10px] text-[#8B5CF6] uppercase block mb-1">02 // PROCESSING</span>
              <p className="text-[#F1F1F5] font-sans text-xs">{selectedProduct.architecture.processing}</p>
            </div>
            <div className="p-4 bg-[#141422] border border-white/10">
              <span className="text-[10px] text-[#06B6D4] uppercase block mb-1">03 // MODEL LAYER</span>
              <p className="text-[#F1F1F5] font-sans text-xs">{selectedProduct.architecture.modelLayer}</p>
            </div>
            <div className="p-4 bg-[#141422] border border-white/10">
              <span className="text-[10px] text-[#06B6D4] uppercase block mb-1">04 // SERVING</span>
              <p className="text-[#F1F1F5] font-sans text-xs">{selectedProduct.architecture.serving}</p>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[#9494A8]">RUNTIMES:</span>
            <div className="flex flex-wrap gap-1.5">
              {selectedProduct.techStack.map((t) => (
                <span key={t} className="px-2.5 py-1 bg-[#141422] border border-white/10 text-white">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="text-[#9494A8] text-[11px]">
            STATUS: <span className="text-white font-bold">{selectedProduct.status}</span>
          </div>
        </div>
      </div>

      {/* Interactive Schematic Diagram */}
      <div className="my-16">
        <TechDiagram
          type={activeProduct === "cb-automate" ? "stream" : "rag"}
          title={`${selectedProduct.name.toUpperCase()} — DEPLOYMENT TOPOLOGY`}
        />
      </div>

      {/* Bottom CTA */}
      <div className="p-12 bg-[#0d0d16] border border-white/10 text-center flex flex-col items-center">
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mb-4">
          Interested in deploying a sovereign instance?
        </h3>
        <p className="font-sans text-sm text-[#9494A8] max-w-lg mb-8 leading-relaxed">
          We license and deploy custom configurations of our proprietary platforms directly into your
          organization&apos;s isolated infrastructure.
        </p>
        <MagneticButton href="/contact" variant="primary" size="lg" className="bg-[#8B5CF6] hover:bg-[#7C3AED] border-[#8B5CF6] shadow-[0_0_24px_rgba(139,92,246,0.35)]">
          DISCUSS ENTERPRISE DEPLOYMENT
        </MagneticButton>
      </div>
    </div>
  );
}
