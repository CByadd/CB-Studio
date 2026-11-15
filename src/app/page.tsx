import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDown,
  Shield,
  Layers,
  CheckCircle,
  Cpu,
  Cloud,
  Terminal,
} from "lucide-react";
import HeroNeuralWrapper from "@/components/motion/HeroNeuralWrapper";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import SectionHeader from "@/components/ui/SectionHeader";
import AICapabilitiesMatrix from "@/components/ui/AICapabilitiesMatrix";
import AIArchitectureVisualizer from "@/components/ui/AIArchitectureVisualizer";
import { PRODUCTS } from "@/components/data/products";
import { PROJECTS } from "@/components/data/projects";

export const metadata: Metadata = {
  title: "CB STUDIO — Advanced AI & LLM Engineering Studio",
  description:
    "We engineer private LLM infrastructure, deterministic RAG architectures, autonomous multi-agent swarms, and sovereign AI systems for enterprises building mission-critical technology.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CB STUDIO — Advanced AI & LLM Engineering Studio",
    description:
      "We engineer private LLM infrastructure, deterministic RAG architectures, autonomous multi-agent swarms, and sovereign AI systems for enterprises building mission-critical technology.",
    url: "https://cb-studio-one.vercel.app",
    siteName: "CB STUDIO",
    images: [
      {
        url: "/images/cb-studio-logo.png",
        width: 1024,
        height: 233,
        alt: "CB STUDIO",
      },
    ],
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://cb-studio-one.vercel.app/#webpage",
  url: "https://cb-studio-one.vercel.app",
  name: "CB STUDIO — Advanced AI & LLM Engineering Studio",
  description:
    "We engineer private LLM infrastructure, deterministic RAG architectures, autonomous multi-agent swarms, and sovereign AI systems for enterprises building mission-critical technology.",
  isPartOf: {
    "@id": "https://cb-studio-one.vercel.app/#website",
  },
  about: {
    "@id": "https://cb-studio-one.vercel.app/#organization",
  },
};

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div className="w-full flex flex-col relative overflow-hidden bg-[var(--bg-page)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      {/* ==================================================== */}
      {/* 00. HERO EXPERIENCE: THE NEXT INTELLIGENCE           */}
      {/* ==================================================== */}
      <section className="relative min-h-[90vh] flex flex-col justify-between pt-24 sm:pt-28 pb-10 px-6 md:px-12 max-w-[1440px] mx-auto w-full">
        {/* Subtle atmospheric ambient glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[var(--accent-tint)] rounded-full blur-[140px] pointer-events-none opacity-40" />

        {/* Hero Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center flex-1">
          {/* Left Column: Expressive AI Engineering Typography */}
          <div className="lg:col-span-6 flex flex-col justify-center z-10">
            {/* Eyebrow */}
            <GaussianReveal delay={0.05} yOffset={10}>
              <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] font-mono text-[11px] uppercase tracking-widest text-[var(--text-secondary)] mb-6 self-start">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                <span>AI &amp; LLM ENGINEERING STUDIO // PRIVATE INFRASTRUCTURE</span>
              </div>
            </GaussianReveal>

            {/* Oversized Main Heading (Layered Tones: No Blinding Glare) */}
            <GaussianReveal delay={0.12} yOffset={16}>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.6rem] font-bold uppercase tracking-tight leading-[0.94] mb-8">
                <span className="text-[var(--text-primary)] block">ENGINEERING</span>
                <span className="text-[var(--text-secondary)] block">THE NEXT</span>
                <span className="text-[var(--accent)] relative inline-block">
                  INTELLIGENCE.
                  <span className="absolute -bottom-2 left-0 w-24 h-[2px] bg-[var(--accent)] opacity-60" />
                </span>
              </h1>
            </GaussianReveal>

            {/* Supporting Copy */}
            <GaussianReveal delay={0.18} yOffset={16}>
              <p className="font-sans text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed mb-10">
                We engineer private LLM infrastructure, deterministic RAG architectures,
                autonomous multi-agent swarms, and sovereign AI systems for enterprises
                building mission-critical technology.
              </p>
            </GaussianReveal>

            {/* Action Buttons */}
            <GaussianReveal delay={0.24} yOffset={16}>
              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton href="/capabilities" variant="primary" size="lg">
                  EXPLORE CAPABILITIES
                </MagneticButton>
                <MagneticButton href="/contact" variant="secondary" size="lg" showArrow={false}>
                  START A PROJECT
                </MagneticButton>
              </div>
            </GaussianReveal>
          </div>

          {/* Right Column: Seamless 3D WebGL Neural Network (16:9 Balanced Tensor Mesh) */}
          <div className="lg:col-span-6 h-[420px] sm:h-[460px] lg:h-[500px] relative z-10 flex items-center justify-center">
            <GaussianReveal delay={0.2} blurFrom={16} yOffset={12} className="w-full h-full">
              <HeroNeuralWrapper />
            </GaussianReveal>
          </div>
        </div>

        {/* Hero Bottom Telemetry & Metrics Ticker */}
        <GaussianReveal delay={0.3} yOffset={12}>
          <div className="pt-10 mt-8 border-t border-[var(--rule-subtle)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 z-10 font-mono text-xs text-[var(--text-secondary)]">
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              <div className="flex items-center gap-2">
                <span className="text-[var(--accent)] font-semibold">P95 LATENCY</span>
                <span className="text-[var(--text-primary)] font-mono tabular-nums">&lt;140MS</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--accent)] font-semibold">STATE RECOVERY</span>
                <span className="text-[var(--text-primary)] font-mono tabular-nums">100% ZERO-LOSS</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--accent)] font-semibold">GPU EFFICIENCY</span>
                <span className="text-[var(--text-primary)] font-mono tabular-nums">4.2X THROUGHPUT</span>
              </div>
              <div className="hidden lg:flex items-center gap-2">
                <span className="text-[var(--status-active)] font-semibold">DATA BOUNDARY</span>
                <span className="text-[var(--text-primary)] font-mono">AIR-GAPPED</span>
              </div>
            </div>

            <a
              href="#ai-capabilities"
              className="group flex items-center gap-2 uppercase tracking-widest text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span>EXPLORE AI DISCIPLINES</span>
              <ArrowDown className="w-3.5 h-3.5 text-[var(--accent)] transition-transform duration-200 group-hover:translate-y-1" />
            </a>
          </div>
        </GaussianReveal>
      </section>

      {/* ==================================================== */}
      {/* 01. CORE CAPABILITIES: AI & LLM ENGINEERING          */}
      {/* ==================================================== */}
      <section id="ai-capabilities" className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-[var(--rule-subtle)]">
        <SectionHeader
          number="01"
          tag="PRIMARY DISCIPLINE"
          title="AI &amp; LLM Engineering."
          highlight="Deterministic intelligence."
          description="We do not build thin API wrappers or fragile toy prototypes. We architect, deploy, and maintain mission-critical LLM systems, private inference clusters, and multi-agent coordination frameworks."
          align="split"
        />

        {/* 8-Pillar Interactive Capabilities Matrix */}
        <GaussianReveal delay={0.15}>
          <AICapabilitiesMatrix />
        </GaussianReveal>
      </section>

      {/* ==================================================== */}
      {/* 02. INTERACTIVE ARCHITECTURE VISUALIZATION           */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-[var(--rule-subtle)]">
        <SectionHeader
          number="02"
          tag="SYSTEM BLUEPRINT"
          title="Production AI architecture."
          highlight="Visualized &amp; verified."
          description="Trace an enterprise query from multimodal document ingestion through dual-pipeline vector indexing, cross-encoder reranking, private GPU cluster inference, and cryptographic citation hashing."
          align="split"
        />

        {/* Live Interactive Architecture Visualizer */}
        <GaussianReveal delay={0.15}>
          <AIArchitectureVisualizer />
        </GaussianReveal>
      </section>

      {/* ==================================================== */}
      {/* 03. SUPPORTING ENGINEERING DISCIPLINES               */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-[var(--rule-subtle)]">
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
                <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] h-full flex flex-col justify-between hover:border-[var(--rule-strong)] transition-all duration-200">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <ItemIcon className="w-5 h-5 text-[var(--accent)]" />
                      <span className="font-mono text-xs text-[var(--text-muted)] font-semibold">
                        SUPPORTING // {item.num}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold uppercase tracking-tight text-[var(--text-primary)] mb-2">
                      {item.title}
                    </h3>
                    <div className="font-mono text-xs text-[var(--accent)] mb-4">
                      {item.role}
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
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
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-[var(--rule-subtle)]">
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
              <div className="p-8 bg-[var(--bg-page)] border border-[var(--rule-subtle)] relative overflow-hidden flex flex-col justify-between h-full group hover:border-[var(--rule-strong)] transition-all duration-200">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[var(--rule-subtle)] mb-6">
                    <span className="font-mono text-xs font-bold text-[var(--text-primary)] uppercase">
                      {product.name}
                    </span>
                    <span
                      className="font-mono text-[9px] px-2 py-0.5 border uppercase font-medium"
                      style={{
                        borderColor: product.statusColor,
                        color: product.statusColor,
                      }}
                    >
                      {product.status.replace("_", " ")}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-[var(--text-primary)] mb-2">
                    {product.subtitle}
                  </h3>

                  <p className="font-sans text-xs text-[var(--accent)] font-mono mb-4">
                    {product.tagline}
                  </p>

                  <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                    {product.overview}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-2 mb-8">
                    {product.features.slice(0, 2).map((feat) => (
                      <div key={feat.title} className="flex items-start gap-2 text-xs font-sans">
                        <CheckCircle className="w-3.5 h-3.5 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-[var(--text-primary)]">{feat.title}: </span>
                          <span className="text-[var(--text-secondary)]">{feat.description}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer specs & CTA */}
                <div className="pt-6 border-t border-[var(--rule-subtle)] flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {product.availability}
                  </span>

                  <Link
                    href={`/products#${product.id}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors"
                  >
                    <span>SYSTEM DOSSIER</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-[var(--rule-subtle)]">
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
              <div className="group h-full bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] hover:border-[var(--rule-strong)] transition-all duration-200 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-6 border-b border-[var(--rule-subtle)] mb-6 font-mono text-xs">
                    <span className="text-[var(--accent)] uppercase tracking-wider font-semibold">
                      {project.discipline}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {project.category} // {project.year}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                    {project.subtitle}
                  </p>

                  <div className="space-y-4 mb-8 text-xs font-sans">
                    <div className="p-4 bg-[var(--bg-raised-2)] border-l-2 border-[var(--rule-strong)]">
                      <span className="font-mono text-[10px] uppercase text-[var(--text-muted)] block mb-1">
                        THE CHALLENGE
                      </span>
                      <p className="text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-4 bg-[var(--bg-raised-2)] border-l-2 border-[var(--accent)]">
                      <span className="font-mono text-[10px] uppercase text-[var(--accent)] block mb-1">
                        ENGINEERING SOLUTION
                      </span>
                      <p className="text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                        {project.engineeringSolution}
                      </p>
                    </div>
                  </div>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-3 mb-8 pt-4 border-t border-[var(--rule-subtle)] font-mono">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="p-3 bg-[var(--bg-page)] border border-[var(--rule-subtle)]">
                        <div className="text-[10px] text-[var(--text-muted)] uppercase">{m.label}</div>
                        <div className="text-sm font-bold text-[var(--text-primary)] mt-1 tabular-nums">{m.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-[var(--rule-subtle)] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] font-mono text-[10px] text-[var(--text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects#${project.id}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors"
                  >
                    <span>CASE STUDY</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-[var(--rule-subtle)]">
        <GaussianReveal delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-3">
              THE CB STUDIO ETHOS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
              BUILT WITH INTENT. <br />
              <span className="text-[var(--text-secondary)]">ENGINEERED TO LAST.</span>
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
              <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] h-full flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xl font-bold text-[var(--accent)] block mb-6">
                    {principle.num}
                  </span>
                  <h3 className="font-display text-lg font-bold uppercase tracking-tight text-[var(--text-primary)] mb-4">
                    {principle.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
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
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-[var(--rule-subtle)] relative overflow-hidden bg-[var(--bg-raised-1)]">
        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <GaussianReveal delay={0.1}>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-4">
              COLLABORATION &amp; INQUIRIES
            </span>
          </GaussianReveal>

          <GaussianReveal delay={0.2}>
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tight text-[var(--text-primary)] leading-tight mb-6">
              HAVE SOMETHING <br />
              <span className="text-[var(--accent)]">WORTH ENGINEERING?</span>
            </h2>
          </GaussianReveal>

          <GaussianReveal delay={0.3}>
            <p className="font-sans text-base sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto mb-10 leading-relaxed">
              Let&apos;s turn complex ideas into reliable technology. Direct founder-led engineering
              partnerships covering private LLM deployments, RAG systems, and AI infrastructure.
            </p>
          </GaussianReveal>

          <GaussianReveal delay={0.4}>
            <MagneticButton href="/contact" variant="primary" size="lg">
              START A CONVERSATION
            </MagneticButton>
          </GaussianReveal>
        </div>
      </section>
    </div>
  );
}