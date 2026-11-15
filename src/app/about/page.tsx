import type { Metadata } from "next";
import { Terminal, Shield, Layers, Brain } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";

export const metadata: Metadata = {
  title: "About CB STUDIO — Founder-Led AI Engineering Practice",
  description:
    "CB STUDIO is an independent, founder-led AI and technology engineering studio focused on developing intelligent systems, private LLM infrastructure, sovereign RAG architectures, and secure digital environments.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About CB STUDIO — Founder-Led AI Engineering Practice",
    description:
      "CB STUDIO is an independent, founder-led AI and technology engineering studio focused on developing intelligent systems, private LLM infrastructure, sovereign RAG architectures, and secure digital environments.",
    url: "https://cb-studio-one.vercel.app/about",
    siteName: "CB STUDIO",
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://cb-studio-one.vercel.app/about#webpage",
      url: "https://cb-studio-one.vercel.app/about",
      name: "About CB STUDIO — Founder-Led AI Engineering Practice",
      isPartOf: {
        "@id": "https://cb-studio-one.vercel.app/#website",
      },
      about: {
        "@id": "https://cb-studio-one.vercel.app/#organization",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://cb-studio-one.vercel.app/about#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://cb-studio-one.vercel.app",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: "https://cb-studio-one.vercel.app/about",
        },
      ],
    },
  ],
};

export default function AboutPage() {
  const milestones = [
    {
      year: "2023",
      title: "Studio Inception & Core Vision",
      description:
        "CB STUDIO established as an independent technology engineering practice with an uncompromising commitment to engineering craft and direct founder-led technical partnerships.",
    },
    {
      year: "2024",
      title: "R&D Labs & Multi-Agent Swarms",
      description:
        "Expanded research into autonomous AI agent orchestration (CB Automate) and high-throughput vector pipelines. Delivered production infrastructures for fintech and industrial clients.",
    },
    {
      year: "2025",
      title: "Private AI & Sovereign Inference Practice",
      description:
        "Architected proprietary on-premise hybrid RAG pipelines (CB Knowledge) and launched specialized eBPF Linux security hardening protocols for model weight protection.",
    },
    {
      year: "2026",
      title: "International AI Delivery",
      description:
        "Engineering next-generation intelligent platforms, spatial WebGL twins, and zero-trust cloud architectures for global enterprise partners.",
    },
  ];

  const operatingPrinciples = [
    {
      icon: Terminal,
      title: "Founder-Led Architecture",
      description:
        "No account managers, sales intermediaries, or junior handoffs. You collaborate directly with principal architects and senior engineers who design, implement, and maintain every production system.",
    },
    {
      icon: Shield,
      title: "Zero Compromise on Security",
      description:
        "Security is an invariant, not an afterthought. We enforce defense-in-depth from Linux kernel tuning and eBPF syscall monitors to token-level RBAC and air-gapped model enclaves.",
    },
    {
      icon: Brain,
      title: "Deterministic Intelligence",
      description:
        "We harness large language models not as mysterious black boxes, but as computational units within strictly bounded, statistically evaluated, and schema-constrained pipelines.",
    },
    {
      icon: Layers,
      title: "Engineering Permanence",
      description:
        "We construct software and infrastructure to survive real-world operational pressure, burst traffic, and long-term organizational scale without compounding tech debt.",
    },
  ];

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[var(--bg-page)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {/* Page Header */}
      <SectionHeader
        number="01"
        tag="ABOUT CB STUDIO"
        title="Engineering with conviction."
        highlight="Rooted in first principles."
        description="We are an independent, founder-led AI and technology engineering studio developing intelligent systems, private LLM infrastructure, secure digital environments and immersive experiences."
        align="split"
      />

      {/* Narrative Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 my-16">
        <div className="lg:col-span-7 space-y-6">
          <GaussianReveal delay={0.1}>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
              Why CB STUDIO Exists
            </h3>
          </GaussianReveal>

          <GaussianReveal delay={0.15}>
            <p className="font-sans text-base text-[var(--text-primary)] leading-relaxed">
              The modern AI landscape is saturated with superficial API wrappers, hype-driven marketing,
              and fragile demonstrations built to look impressive in slides rather than endure production
              traffic and mission-critical enterprise workloads.
            </p>
          </GaussianReveal>

          <GaussianReveal delay={0.2}>
            <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
              CB STUDIO was founded to provide an engineering-first alternative: a specialized studio
              where deep technical rigor, mathematical precision, and uncompromising craftsmanship guide
              every architectural decision. We operate at the intersection of intelligent cognitive systems,
              cloud infrastructure, low-level Linux security, and immersive spatial 3D interfaces.
            </p>
          </GaussianReveal>

          <GaussianReveal delay={0.25}>
            <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
              We do not claim to be a 500-person agency with offices on every continent. We are a focused,
              elite engineering team. This intentional structure allows us to maintain the highest code
              integrity, absolute confidentiality, and relentless technical velocity for every client engagement.
            </p>
          </GaussianReveal>
        </div>

        {/* Operating Architecture Card */}
        <div className="lg:col-span-5">
          <GaussianReveal delay={0.2}>
            <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] relative overflow-hidden font-mono">
              <div className="flex items-center justify-between pb-4 border-b border-[var(--rule-subtle)] mb-6 text-xs">
                <span className="text-[var(--accent)] uppercase font-semibold">STUDIO DOSSIER</span>
                <span className="text-[var(--text-muted)]">EST. 2023</span>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex justify-between py-2 border-b border-[var(--rule-subtle)]">
                  <span className="text-[var(--text-secondary)]">STRUCTURE</span>
                  <span className="text-[var(--text-primary)] font-sans">Founder-Led AI &amp; Tech Studio</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[var(--rule-subtle)]">
                  <span className="text-[var(--text-secondary)]">CORE MOTTO</span>
                  <span className="text-[var(--accent)] font-sans">DESIGN. DEVELOP. SECURE. DEPLOY.</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[var(--rule-subtle)]">
                  <span className="text-[var(--text-secondary)]">WORK DELIVERED</span>
                  <span className="text-[var(--text-primary)] font-sans">Production Systems &amp; R&amp;D Labs</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[var(--rule-subtle)]">
                  <span className="text-[var(--text-secondary)]">PRIMARY SPECIALTY</span>
                  <span className="text-[var(--text-primary)] font-sans">LLMs, Private AI, Cloud &amp; Security</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[var(--rule-subtle)] flex items-center justify-between text-xs">
                <span className="text-[var(--text-secondary)]">DATA JURISDICTION</span>
                <span className="text-[var(--text-primary)] font-mono">SOVEREIGN &amp; AIR-GAPPED</span>
              </div>
            </div>
          </GaussianReveal>
        </div>
      </div>

      {/* Operating Model Principles */}
      <div className="py-16 border-t border-[var(--rule-subtle)]">
        <GaussianReveal delay={0.1}>
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-2">
              OPERATING BLUEPRINT
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
              How We Work With You
            </h3>
          </div>
        </GaussianReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {operatingPrinciples.map((item, idx) => {
            const Icon = item.icon;
            return (
              <GaussianReveal key={item.title} delay={0.08 * idx}>
                <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] h-full flex flex-col justify-between hover:border-[var(--rule-strong)] transition-all duration-200">
                  <div>
                    <Icon className="w-5 h-5 text-[var(--accent)] mb-6" />
                    <h4 className="font-display text-lg font-bold uppercase tracking-tight text-[var(--text-primary)] mb-3">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </GaussianReveal>
            );
          })}
        </div>
      </div>

      {/* Milestone Timeline */}
      <div className="py-16 border-t border-[var(--rule-subtle)]">
        <GaussianReveal delay={0.1}>
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-2">
              HISTORICAL TIMELINE
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
              Milestones &amp; Evolution
            </h3>
          </div>
        </GaussianReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((ms, idx) => (
            <GaussianReveal key={ms.year} delay={0.1 * idx}>
              <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] h-full flex flex-col justify-between relative">
                <div className="font-mono text-3xl font-bold text-[var(--accent)] mb-4 tabular-nums">
                  {ms.year}
                </div>
                <h4 className="font-display text-base font-bold uppercase tracking-tight text-[var(--text-primary)] mb-3">
                  {ms.title}
                </h4>
                <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
                  {ms.description}
                </p>
                <div className="mt-6 pt-4 border-t border-[var(--rule-subtle)] font-mono text-[10px] text-[var(--text-muted)] uppercase">
                  PHASE 0{idx + 1}
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 p-12 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] text-center flex flex-col items-center">
        <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] mb-4">
          Ready to engineer sovereign intelligence?
        </h3>
        <p className="font-sans text-sm text-[var(--text-secondary)] max-w-lg mb-8 leading-relaxed">
          Reach out directly to start an architectural discussion regarding your next private AI infrastructure
          or LLM system initiative.
        </p>
        <MagneticButton href="/contact" variant="primary" size="lg">
          START AN ARCHITECTURAL DISCUSSION
        </MagneticButton>
      </div>
    </div>
  );
}