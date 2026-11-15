import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, AlertTriangle, Shield, Cpu, Cloud, Terminal, Sparkles } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TechDiagram from "@/components/ui/TechDiagram";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import { CAPABILITIES } from "@/components/data/capabilities";

export const metadata: Metadata = {
  title: "Capabilities — CB STUDIO",
  description:
    "Explore CB STUDIO's five core engineering disciplines: AI & LLM Engineering, Cloud & DevOps, Cybersecurity Hardening, Software Architecture, and Interactive 3D.",
};

export default function CapabilitiesPage() {
  const getDiagramType = (id: string): "rag" | "security" | "stream" | "spatial" => {
    switch (id) {
      case "ai-llm":
        return "rag";
      case "cybersecurity":
        return "security";
      case "software":
        return "stream";
      case "interactive-3d":
        return "spatial";
      default:
        return "security";
    }
  };

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
      {/* Header */}
      <SectionHeader
        number="02"
        tag="WHAT WE ENGINEER"
        title="Five distinct disciplines."
        highlight="One engineering standard."
        description="Comprehensive technical capabilities designed to solve complex business problems, mitigate systemic infrastructure risks, and unlock operational leverage."
        align="split"
      />

      {/* Navigation Quick Jump Tabs */}
      <div className="flex flex-wrap gap-2 py-6 my-8 border-y border-white/10 font-mono text-xs">
        {CAPABILITIES.map((cap) => (
          <a
            key={cap.id}
            href={`#${cap.id}`}
            className="px-4 py-2 bg-[#111111] hover:bg-[#1a1a1a] border border-white/10 hover:border-[#E53935] text-[#929292] hover:text-white transition-all uppercase tracking-wider"
          >
            <span className="text-[#E53935] mr-1.5">{cap.number}</span>
            {cap.title}
          </a>
        ))}
      </div>

      {/* Dedicated Capability Sections */}
      <div className="space-y-32 my-16">
        {CAPABILITIES.map((cap, idx) => {
          const diagramType = getDiagramType(cap.id);
          return (
            <section
              key={cap.id}
              id={cap.id}
              className="scroll-mt-28 border-t border-white/10 pt-16"
            >
              {/* Capability Header */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
                <div className="lg:col-span-8">
                  <div className="font-mono text-xs text-[#E53935] font-bold uppercase tracking-widest mb-3">
                    DISCIPLINE // {cap.number}
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white mb-4">
                    {cap.title}
                  </h2>
                  <p className="font-sans text-base sm:text-lg text-[#F4F4F4] leading-relaxed max-w-2xl">
                    {cap.summary}
                  </p>
                  <p className="font-mono text-xs text-[#E53935] italic mt-3">
                    &ldquo;{cap.tagline}&rdquo;
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
                  <MagneticButton
                    href="/contact"
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    CONSULT ON {cap.number}
                  </MagneticButton>
                  <span className="font-mono text-[10px] text-[#929292] mt-2">
                    DIRECT ARCHITECTURAL CONSULTATION
                  </span>
                </div>
              </div>

              {/* Business Problems vs Engineering Solutions Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                {/* Problems Addressed */}
                <div className="p-8 bg-[#111111] border border-white/10 relative">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#E53935] font-bold uppercase tracking-wider mb-6 pb-4 border-b border-white/10">
                    <AlertTriangle className="w-4 h-4" />
                    BUSINESS &amp; ARCHITECTURAL BOTTLENECKS
                  </div>
                  <ul className="space-y-4 font-sans text-sm text-[#929292]">
                    {cap.businessProblems.map((prob) => (
                      <li key={prob} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E53935] mt-2 flex-shrink-0" />
                        <span>{prob}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solutions Engineered */}
                <div className="p-8 bg-[#111111] border border-white/10 relative">
                  <div className="flex items-center gap-2 font-mono text-xs text-white font-bold uppercase tracking-wider mb-6 pb-4 border-b border-white/10">
                    <CheckCircle2 className="w-4 h-4 text-[#E53935]" />
                    OUR ENGINEERING SOLUTIONS
                  </div>
                  <ul className="space-y-4 font-sans text-sm text-[#F4F4F4]">
                    {cap.engineeringSolutions.map((sol) => (
                      <li key={sol} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#E53935] mt-0.5 flex-shrink-0" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technical Schematic / Interactive Architecture */}
              <div className="my-10">
                <TechDiagram
                  type={diagramType}
                  title={`${cap.title.toUpperCase()} — ARCHITECTURAL REFERENCE MODEL`}
                />
              </div>

              {/* Tech Stack & Example Applications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-[#0d0d0d] border border-white/10">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#929292] mb-4">
                    TECHNOLOGY STACK &amp; RUNTIMES
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cap.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-[#171717] border border-white/10 font-mono text-xs text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[#929292] mb-4">
                    PROVEN APPLICATION ARCHETYPES
                  </h4>
                  <ul className="space-y-2 text-xs font-sans text-[#929292]">
                    {cap.exampleApplications.map((app) => (
                      <li key={app} className="flex items-center gap-2">
                        <span className="text-[#E53935] font-mono">&gt;</span>
                        <span className="text-[#F4F4F4]">{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Footer Callout */}
      <div className="mt-24 p-12 bg-[#111111] border border-white/10 text-center flex flex-col items-center">
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mb-4">
          Need a multi-disciplinary technical team?
        </h3>
        <p className="font-sans text-sm text-[#929292] max-w-lg mb-8">
          We frequently combine AI engineering with cloud hardening and custom full-stack software to
          deliver turnkey proprietary platforms.
        </p>
        <MagneticButton href="/contact" variant="primary" size="lg">
          SCHEDULE AN ARCHITECTURAL REVIEW
        </MagneticButton>
      </div>
    </div>
  );
}
