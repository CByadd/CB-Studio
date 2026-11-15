import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Terminal, Shield, Cpu, Layers, GitBranch, Target } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";

export const metadata: Metadata = {
  title: "About — CB STUDIO",
  description:
    "CB STUDIO is an independent, founder-led technology engineering studio focused on developing intelligent systems, advanced software, AI infrastructure, secure digital environments and immersive experiences.",
};

export default function AboutPage() {
  const milestones = [
    {
      year: "2023",
      title: "Founding & Studio Foundation",
      description:
        "CB STUDIO established as an independent technology engineering practice with an uncompromising commitment to engineering craft and direct founder-led client partnerships.",
    },
    {
      year: "2024",
      title: "R&D Labs & Distributed Systems",
      description:
        "Expanded research into autonomous AI orchestration (CB Automate) and bare-metal high-throughput telemetry pipelines. Delivered production infrastructures for enterprise fintech and industrial clients.",
    },
    {
      year: "2025",
      title: "Private AI & Kernel Security Practice",
      description:
        "Architected proprietary on-premise hybrid RAG pipelines (CB Knowledge) and launched specialized eBPF Linux security hardening protocols.",
    },
    {
      year: "2026",
      title: "International Engineering Delivery",
      description:
        "Engineering next-generation intelligent platforms, spatial WebGL twins, and zero-trust cloud architectures for global partners.",
    },
  ];

  const operatingPrinciples = [
    {
      icon: Terminal,
      title: "Founder-Led Engineering",
      description:
        "No account managers, no junior handoffs, no bureaucratic layers. You collaborate directly with senior architects and engineers who design and ship every line of production code.",
    },
    {
      icon: Shield,
      title: "Zero Compromise on Security",
      description:
        "Security is an invariant, not an afterthought. We enforce defense-in-depth from Linux kernel tuning and eBPF syscall monitors to token-level RBAC and tamper-proof audit trails.",
    },
    {
      icon: Cpu,
      title: "Deterministic Intelligence",
      description:
        "We harness large language models not as black boxes, but as components within strictly bounded, evaluated, and schema-constrained computational pipelines.",
    },
    {
      icon: Layers,
      title: "Engineering Permanence",
      description:
        "We build systems designed to operate quietly and reliably for years without accumulating technical debt or requiring constant maintenance band-aids.",
    },
  ];

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
      {/* Page Header */}
      <SectionHeader
        number="01"
        tag="ABOUT CB STUDIO"
        title="Engineering with conviction."
        highlight="Built on principles."
        description="We are an independent, founder-led technology engineering studio developing intelligent systems, advanced software, AI infrastructure, secure digital environments and immersive experiences."
        align="split"
      />

      {/* Narrative Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 my-16">
        <div className="lg:col-span-7 space-y-6">
          <GaussianReveal delay={0.1}>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
              Why CB STUDIO Exists
            </h3>
          </GaussianReveal>

          <GaussianReveal delay={0.15}>
            <p className="font-sans text-base text-[#F4F4F4] leading-relaxed">
              The modern technology landscape is cluttered with superficial agency wrappers,
              buzzword-heavy marketing, and fragile software architectures built to look good in pitch decks
              rather than survive real-world operational pressure.
            </p>
          </GaussianReveal>

          <GaussianReveal delay={0.2}>
            <p className="font-sans text-sm text-[#929292] leading-relaxed">
              CB STUDIO was established to offer an alternative: an engineering-first studio where deep
              technical rigor, mathematical precision, and uncompromising craftsmanship guide every
              architectural choice. We work at the intersection of intelligent cognitive systems, cloud
              infrastructure, low-level Linux security, and immersive spatial 3D interfaces.
            </p>
          </GaussianReveal>

          <GaussianReveal delay={0.25}>
            <p className="font-sans text-sm text-[#929292] leading-relaxed">
              We do not claim to be a 500-person agency with offices on every continent. We are a focused,
              highly specialized engineering unit. This deliberate structure allows us to maintain the
              highest standards of code quality, absolute confidentiality, and relentless technical velocity.
            </p>
          </GaussianReveal>
        </div>

        {/* Operating Architecture Card */}
        <div className="lg:col-span-5">
          <GaussianReveal delay={0.2}>
            <div className="p-8 bg-[#111111] border border-white/10 relative overflow-hidden font-mono">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6 text-xs">
                <span className="text-[#E53935] uppercase font-bold">STUDIO DOSSIER</span>
                <span className="text-[#929292]">EST. 2023</span>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-[#929292]">STRUCTURE</span>
                  <span className="text-white font-sans">Founder-Led Engineering Studio</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-[#929292]">CORE MOTTO</span>
                  <span className="text-[#E53935] font-sans">DESIGN. DEVELOP. SECURE. DEPLOY.</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-[#929292]">WORK DELIVERED</span>
                  <span className="text-white font-sans">Production Systems &amp; R&amp;D Labs</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/5">
                  <span className="text-[#929292]">PRIMARY FOCUS</span>
                  <span className="text-white font-sans">AI, Cloud, Security, 3D &amp; Software</span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-[#929292]">LOCATION AGNOSTIC</span>
                <span className="text-white font-mono">GLOBAL CLIENT DELIVERY</span>
              </div>
            </div>
          </GaussianReveal>
        </div>
      </div>

      {/* Operating Model Principles */}
      <div className="py-16 border-t border-white/10">
        <GaussianReveal delay={0.1}>
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E53935] block mb-2">
              OPERATING BLUEPRINT
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              How We Work With You
            </h3>
          </div>
        </GaussianReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {operatingPrinciples.map((item, idx) => {
            const Icon = item.icon;
            return (
              <GaussianReveal key={item.title} delay={0.08 * idx}>
                <div className="p-8 bg-[#111111] border border-white/10 h-full flex flex-col justify-between">
                  <div>
                    <Icon className="w-6 h-6 text-[#E53935] mb-6" />
                    <h4 className="font-display text-lg font-bold uppercase tracking-tight text-white mb-3">
                      {item.title}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-[#929292] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </GaussianReveal>
            );
          })}
        </div>
      </div>

      {/* Genuine Milestone Timeline */}
      <div className="py-16 border-t border-white/10">
        <GaussianReveal delay={0.1}>
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E53935] block mb-2">
              HISTORICAL TIMELINE
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              Milestones &amp; Evolution
            </h3>
          </div>
        </GaussianReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map((ms, idx) => (
            <GaussianReveal key={ms.year} delay={0.1 * idx}>
              <div className="p-8 bg-[#111111] border border-white/10 h-full flex flex-col justify-between relative">
                <div className="font-mono text-3xl font-extrabold text-[#E53935] mb-4">
                  {ms.year}
                </div>
                <h4 className="font-display text-base font-bold uppercase tracking-tight text-white mb-3">
                  {ms.title}
                </h4>
                <p className="font-sans text-xs text-[#929292] leading-relaxed">
                  {ms.description}
                </p>
                <div className="mt-6 pt-4 border-t border-white/5 font-mono text-[10px] text-[#929292] uppercase">
                  PHASE 0{idx + 1}
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 p-12 bg-[#111111] border border-white/10 text-center flex flex-col items-center">
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mb-4">
          Ready to engineer something remarkable?
        </h3>
        <p className="font-sans text-sm text-[#929292] max-w-lg mb-8">
          Reach out directly to start an architectural discussion regarding your next intelligence or
          infrastructure initiative.
        </p>
        <MagneticButton href="/contact" variant="primary" size="lg">
          START A CONVERSATION
        </MagneticButton>
      </div>
    </div>
  );
}
