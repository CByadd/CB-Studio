"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, Shield, Cpu, Cloud, Terminal, Sparkles, Layers, CheckCircle, Database } from "lucide-react";
import HeroNeuralField from "@/components/motion/HeroNeuralField";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import SectionHeader from "@/components/ui/SectionHeader";
import AICapabilitiesMatrix from "@/components/ui/AICapabilitiesMatrix";
import AIArchitectureVisualizer from "@/components/ui/AIArchitectureVisualizer";
import { CAPABILITIES } from "@/components/data/capabilities";
import { PRODUCTS } from "@/components/data/products";
import { PROJECTS } from "@/components/data/projects";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div className="w-full flex flex-col relative overflow-hidden bg-[#050508]">
      {/* ==================================================== */}
      {/* 00. HERO EXPERIENCE: THE NEXT INTELLIGENCE           */}
      {/* ==================================================== */}
      <section className="relative min-h-[94vh] flex flex-col justify-between pt-28 md:pt-36 pb-12 px-6 md:px-12 max-w-[1440px] mx-auto w-full">
        {/* Background ambient electric glow */}
        <div className="absolute top-1/4 left-1/4 w-[540px] h-[540px] bg-[#8B5CF6]/[0.05] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[460px] h-[460px] bg-[#06B6D4]/[0.04] rounded-full blur-[140px] pointer-events-none" />

        {/* Hero Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center flex-1">
          {/* Left Column: Expressive AI Engineering Typography */}
          <div className="lg:col-span-6 flex flex-col justify-center z-10">
            {/* Eyebrow */}
            <GaussianReveal delay={0.1}>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-[#0e0e18] border border-white/10 font-mono text-[11px] uppercase tracking-widest text-[#9494A8] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
                <span>AI &amp; LLM ENGINEERING STUDIO // PRIVATE INFRASTRUCTURE</span>
              </div>
            </GaussianReveal>

            {/* Oversized Main Heading */}
            <GaussianReveal delay={0.2} blurFrom={32} yOffset={20}>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem] font-extrabold uppercase tracking-tight text-white leading-[0.94] mb-8">
                ENGINEERING <br />
                THE NEXT <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#06B6D4] to-white relative">
                  INTELLIGENCE.
                  <span className="absolute -bottom-2 left-0 w-28 h-1 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]" />
                </span>
              </h1>
            </GaussianReveal>

            {/* Supporting Copy */}
            <GaussianReveal delay={0.3}>
              <p className="font-sans text-base sm:text-lg md:text-xl text-[#9494A8] max-w-xl leading-relaxed mb-10">
                We engineer private LLM infrastructure, deterministic RAG architectures,
                autonomous multi-agent swarms, and sovereign AI systems for enterprises
                building mission-critical technology.
              </p>
            </GaussianReveal>

            {/* Action Buttons */}
            <GaussianReveal delay={0.4}>
              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton href="/capabilities" variant="primary" size="lg" className="bg-[#8B5CF6] hover:bg-[#7C3AED] border-[#8B5CF6] shadow-[0_0_24px_rgba(139,92,246,0.35)]">
                  EXPLORE CAPABILITIES
                </MagneticButton>
                <MagneticButton href="/contact" variant="secondary" size="lg" showArrow={false}>
                  START A PROJECT
                </MagneticButton>
              </div>
            </GaussianReveal>
          </div>

          {/* Right Column: 3D WebGL Neural Network Centerpiece */}
          <div className="lg:col-span-6 h-[440px] sm:h-[520px] lg:h-[620px] relative z-10 flex items-center justify-center">
            <GaussianReveal delay={0.25} blurFrom={28} className="w-full h-full">
              <HeroNeuralField />
            </GaussianReveal>
          </div>
        </div>

        {/* Hero Bottom Telemetry & Metrics Ticker */}
        <div className="pt-10 mt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 z-10 font-mono text-xs text-[#9494A8]">
          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            <div className="flex items-center gap-2">
              <span className="text-[#8B5CF6] font-bold">P95 LATENCY</span>
              <span className="text-white">&lt;140MS</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#06B6D4] font-bold">STATE RECOVERY</span>
              <span className="text-white">100% ZERO-LOSS</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#8B5CF6] font-bold">GPU EFFICIENCY</span>
              <span className="text-white">4.2X THROUGHPUT</span>
            </div>
            <div className="hidden lg:flex items-center gap-2">
              <span className="text-[#10B981] font-bold">DATA BOUNDARY</span>
              <span className="text-white">AIR-GAPPED COMPLIANCE</span>
            </div>
          </div>

          <a
            href="#ai-capabilities"
            className="group flex items-center gap-2 uppercase tracking-widest text-[#9494A8] hover:text-white transition-colors"
          >
            <span>EXPLORE AI DISCIPLINES</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#06B6D4] transition-transform duration-200 group-hover:translate-y-1" />
          </a>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 01. CORE CAPABILITIES: AI & LLM ENGINEERING          */}
      {/* ==================================================== */}
      <section id="ai-capabilities" className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10">
        <SectionHeader
          number="01"
          tag="PRIMARY DISCIPLINE"
          title="AI &amp; LLM Engineering."
          highlight="Deterministic intelligence."
          description="We do not build thin API wrappers or fragile toy prototypes. We architect, deploy, and maintain mission-critical LLM systems, private inference clusters, and multi-agent coordination frameworks."
          align="split"
        />

        {/* 8-Pillar Interactive Capabilities Matrix */}
        <AICapabilitiesMatrix />
      </section>

      {/* ==================================================== */}
      {/* 02. INTERACTIVE ARCHITECTURE VISUALIZATION           */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10">
        <SectionHeader
          number="02"
          tag="SYSTEM BLUEPRINT"
          title="Production AI architecture."
          highlight="Visualized &amp; verified."
          description="Trace an enterprise query from multimodal document ingestion through dual-pipeline vector indexing, cross-encoder reranking, private GPU cluster inference, and cryptographic citation hashing."
          align="split"
        />

        {/* Live Interactive Architecture Visualizer */}
        <AIArchitectureVisualizer />
      </section>

      {/* ==================================================== */}
      {/* 03. SUPPORTING ENGINEERING DISCIPLINES               */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10">
        <SectionHeader
          number="03"
          tag="SUPPORTING INFRASTRUCTURE"
          title="The foundational engineering"
          highlight="that powers AI scale."
          description="Enterprise AI is only as reliable as the underlying compute, security perimeter, and streaming software. We integrate cloud, cybersecurity, software, and spatial interfaces into a unified stack."
          align="split"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            {
              icon: Cloud,
              num: "01",
              title: "Cloud & DevOps Infrastructure",
              role: "GPU Cluster Orchestration",
              desc: "Bare-metal Kubernetes, automated GitOps pipelines, fractional GPU pooling, and distributed telemetry matrices for continuous model serving.",
            },
            {
              icon: Shield,
              num: "02",
              title: "Cybersecurity & Kernel Hardening",
              role: "Zero-Trust Model Enclaves",
              desc: "Linux kernel sysctl tuning, eBPF continuous runtime attack interception, and encrypted model weight protection in air-gapped enclaves.",
            },
            {
              icon: Terminal,
              num: "03",
              title: "High-Concurrency Software",
              role: "Distributed Agent Event Fabric",
              desc: "High-throughput Go, Rust, and Python backends paired with Kafka and Redis for zero-loss agent state transitions and sub-50ms ingestion.",
            },
            {
              icon: Layers,
              num: "04",
              title: "Interactive & 3D Spatial Interfaces",
              role: "Real-Time Spatial Telemetry",
              desc: "WebGL and WebGPU simulations rendering thousands of real-time AI agents, data topologies, and IoT telemetry streams at solid 60 FPS.",
            },
          ].map((item, idx) => {
            const ItemIcon = item.icon;
            return (
              <GaussianReveal key={item.num} delay={0.08 * idx}>
                <div className="p-8 bg-[#0d0d16] border border-white/10 h-full flex flex-col justify-between hover:border-[#8B5CF6]/50 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <ItemIcon className="w-6 h-6 text-[#06B6D4]" />
                      <span className="font-mono text-xs text-[#8B5CF6] font-bold">
                        SUPPORTING // {item.num}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold uppercase tracking-tight text-white mb-2">
                      {item.title}
                    </h3>
                    <div className="font-mono text-xs text-[#06B6D4] mb-4">
                      {item.role}
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-[#9494A8] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </GaussianReveal>
            );
          })}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 04. PROPRIETARY AI LABS & SYSTEMS                    */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10 bg-[#07070d]">
        <SectionHeader
          number="04"
          tag="PROPRIETARY SYSTEMS"
          title="In-house intelligence platforms."
          highlight="Engineered by CB STUDIO."
          description="Independent technology products developed by CB STUDIO. We transparently identify active production platforms, partner beta deployments, and experimental research prototypes."
          align="split"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {PRODUCTS.map((product, idx) => (
            <GaussianReveal key={product.id} delay={0.1 * idx}>
              <div className="p-8 bg-[#0e0e18] border border-white/10 relative overflow-hidden flex flex-col justify-between h-full group hover:border-[#8B5CF6]/50 transition-all duration-300">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                    <span className="font-mono text-xs font-bold text-white uppercase">
                      {product.name}
                    </span>
                    <span
                      className="font-mono text-[9px] px-2 py-0.5 border uppercase font-medium"
                      style={{
                        borderColor: product.status === "AVAILABLE" ? "#10B981" : "#8B5CF6",
                        color: product.status === "AVAILABLE" ? "#10B981" : "#8B5CF6",
                      }}
                    >
                      {product.status.replace("_", " ")}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white mb-2">
                    {product.subtitle}
                  </h3>

                  <p className="font-sans text-xs text-[#06B6D4] font-mono mb-4">
                    {product.tagline}
                  </p>

                  <p className="font-sans text-sm text-[#9494A8] leading-relaxed mb-6">
                    {product.overview}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-2 mb-8">
                    {product.features.slice(0, 2).map((feat) => (
                      <div key={feat.title} className="flex items-start gap-2 text-xs font-sans">
                        <CheckCircle className="w-3.5 h-3.5 text-[#8B5CF6] flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-white">{feat.title}: </span>
                          <span className="text-[#9494A8]">{feat.description}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer specs & CTA */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#9494A8]">
                    {product.availability}
                  </span>

                  <Link
                    href={`/products#${product.id}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-white group-hover:text-[#8B5CF6] transition-colors"
                  >
                    <span>SYSTEM DOSSIER</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#06B6D4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 05. SELECTED ENGINEERING CASE STUDIES                */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10">
        <SectionHeader
          number="05"
          tag="SELECTED CASE STUDIES"
          title="Verified engineering delivery."
          highlight="Tested in production."
          description="Authentic technical case studies and architectural retrospectives. Clearly delineated between client engineering, proprietary products, and experimental research."
          align="split"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {featuredProjects.map((project, idx) => (
            <GaussianReveal key={project.id} delay={0.1 * idx}>
              <div className="group h-full bg-[#0d0d16] border border-white/10 hover:border-white/25 transition-all duration-300 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6 font-mono text-xs">
                    <span className="text-[#8B5CF6] uppercase tracking-wider font-semibold">
                      {project.discipline}
                    </span>
                    <span className="text-[#9494A8]">
                      {project.category} // {project.year}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#06B6D4] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="font-sans text-sm text-[#9494A8] leading-relaxed mb-6">
                    {project.subtitle}
                  </p>

                  <div className="space-y-4 mb-8 text-xs font-sans">
                    <div className="p-4 bg-[#12121e] border-l-2 border-[#8B5CF6]">
                      <span className="font-mono text-[10px] uppercase text-[#8B5CF6] block mb-1">
                        THE CHALLENGE
                      </span>
                      <p className="text-[#9494A8] leading-relaxed line-clamp-2">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-4 bg-[#12121e] border-l-2 border-[#06B6D4]">
                      <span className="font-mono text-[10px] uppercase text-[#06B6D4] block mb-1">
                        ENGINEERING SOLUTION
                      </span>
                      <p className="text-[#9494A8] leading-relaxed line-clamp-2">
                        {project.engineeringSolution}
                      </p>
                    </div>
                  </div>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-3 mb-8 pt-4 border-t border-white/5 font-mono">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="p-3 bg-[#08080e] border border-white/5">
                        <div className="text-[10px] text-[#9494A8] uppercase">{m.label}</div>
                        <div className="text-sm font-bold text-white mt-1">{m.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 bg-[#141424] font-mono text-[10px] text-[#9494A8]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects#${project.id}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-white group-hover:text-[#8B5CF6] transition-colors"
                  >
                    <span>CASE STUDY</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#06B6D4] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <MagneticButton href="/projects" variant="outline" size="md">
            VIEW ALL TECHNICAL CASE STUDIES
          </MagneticButton>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 06. ENGINEERING PHILOSOPHY                           */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10">
        <GaussianReveal delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-[#8B5CF6] block mb-3">
              THE CB STUDIO ETHOS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white">
              BUILT WITH INTENT. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]">
                ENGINEERED TO LAST.
              </span>
            </h2>
          </div>
        </GaussianReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              num: "01",
              title: "Engineering before aesthetics.",
              desc: "Form follows functional integrity. We never mask brittle architectural decisions behind glossy animations or ephemeral marketing claims.",
            },
            {
              num: "02",
              title: "Security by design.",
              desc: "Defense-in-depth from kernel parameters and eBPF syscall monitors to token-level RBAC and tamper-proof cryptographic audit ledgers.",
            },
            {
              num: "03",
              title: "Deterministic intelligence.",
              desc: "We harness foundation models not as mysterious black boxes, but as bounded computational units with strict schema and citation validation.",
            },
            {
              num: "04",
              title: "Systems built for permanence.",
              desc: "We engineer software to survive unexpected traffic surges, network partitions, and organizational scale without compounding tech debt.",
            },
          ].map((principle, idx) => (
            <GaussianReveal key={principle.num} delay={0.1 * idx}>
              <div className="p-8 bg-[#0d0d16] border border-white/10 h-full flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xl font-bold text-[#8B5CF6] block mb-6">
                    {principle.num}
                  </span>
                  <h3 className="font-display text-lg font-bold uppercase tracking-tight text-white mb-4">
                    {principle.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#9494A8] leading-relaxed">
                    {principle.desc}
                  </p>
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 07. CLOSING CONTACT CTA                              */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(139,92,246,0.12)_0,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <GaussianReveal delay={0.1}>
            <span className="font-mono text-xs uppercase tracking-widest text-[#06B6D4] block mb-4">
              COLLABORATION &amp; INQUIRIES
            </span>
          </GaussianReveal>

          <GaussianReveal delay={0.2}>
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-extrabold uppercase tracking-tight text-white leading-tight mb-6">
              HAVE SOMETHING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]">
                WORTH ENGINEERING?
              </span>
            </h2>
          </GaussianReveal>

          <GaussianReveal delay={0.3}>
            <p className="font-sans text-base sm:text-lg text-[#9494A8] max-w-xl mx-auto mb-10 leading-relaxed">
              Let&apos;s turn complex ideas into reliable technology. Direct founder-led engineering
              partnerships covering private LLM deployments, RAG systems, and AI infrastructure.
            </p>
          </GaussianReveal>

          <GaussianReveal delay={0.4}>
            <MagneticButton href="/contact" variant="primary" size="lg" className="bg-[#8B5CF6] hover:bg-[#7C3AED] border-[#8B5CF6] shadow-[0_0_28px_rgba(139,92,246,0.4)]">
              START A CONVERSATION
            </MagneticButton>
          </GaussianReveal>
        </div>
      </section>
    </div>
  );
}
