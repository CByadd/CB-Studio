import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, AlertTriangle, Shield, Cpu, Cloud, Terminal, Sparkles, Database, Brain } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TechDiagram from "@/components/ui/TechDiagram";
import AICapabilitiesMatrix from "@/components/ui/AICapabilitiesMatrix";
import AIArchitectureVisualizer from "@/components/ui/AIArchitectureVisualizer";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import { CAPABILITIES } from "@/components/data/capabilities";

export const metadata: Metadata = {
  title: "AI Capabilities & Architecture — CB STUDIO",
  description:
    "Explore CB STUDIO's primary AI & LLM engineering capabilities: Custom LLM systems, private RAG pipelines, autonomous multi-agent orchestration, fine-tuning, and sovereign GPU infrastructure.",
};

export default function CapabilitiesPage() {
  const supportingDisciplines = CAPABILITIES.filter((c) => c.id !== "ai-llm");

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[#050508]">
      {/* Header */}
      <SectionHeader
        number="02"
        tag="PRIMARY AI CAPABILITIES"
        title="Engineering intelligent systems."
        highlight="Deterministic execution."
        description="CB STUDIO specializes in private LLM infrastructure, enterprise RAG architectures, autonomous agent swarms, and high-performance model serving for organizations requiring absolute data sovereignty and mathematical reliability."
        align="split"
      />

      {/* ==================================================== */}
      {/* 01. PRIMARY AI & LLM CAPABILITIES MATRIX             */}
      {/* ==================================================== */}
      <div className="my-12">
        <AICapabilitiesMatrix />
      </div>

      {/* ==================================================== */}
      {/* 02. INTERACTIVE AI ARCHITECTURE PIPELINE             */}
      {/* ==================================================== */}
      <div className="my-20">
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[#06B6D4] block mb-2">
            REFERENCE PIPELINE ARCHITECTURE
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
            How We Architect Enterprise RAG &amp; Inference
          </h3>
        </div>

        <AIArchitectureVisualizer />
      </div>

      {/* ==================================================== */}
      {/* 03. INTERCONNECTED SUPPORTING DISCIPLINES            */}
      {/* ==================================================== */}
      <div className="my-24 pt-16 border-t border-white/10">
        <SectionHeader
          number="03"
          tag="SUPPORTING DISCIPLINES"
          title="The infrastructure foundation"
          highlight="that powers AI deployments."
          description="True AI capability requires deep systems engineering. We connect cloud containerization, kernel-level cybersecurity, high-throughput software, and spatial 3D visualization into a unified delivery model."
          align="split"
        />

        <div className="space-y-24 mt-12">
          {supportingDisciplines.map((cap) => {
            const diagramType =
              cap.id === "cybersecurity"
                ? "security"
                : cap.id === "software"
                ? "stream"
                : cap.id === "interactive-3d"
                ? "spatial"
                : "security";

            return (
              <section
                key={cap.id}
                id={cap.id}
                className="scroll-mt-28 p-8 md:p-12 bg-[#0c0c14] border border-white/10 font-sans"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-white/10 gap-4 mb-8">
                  <div>
                    <div className="font-mono text-xs text-[#06B6D4] uppercase font-bold tracking-widest mb-1">
                      SUPPORTING DISCIPLINE // {cap.number}
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                      {cap.title}
                    </h2>
                    <p className="font-mono text-xs text-[#8B5CF6] italic mt-1">
                      &ldquo;{cap.tagline}&rdquo;
                    </p>
                  </div>

                  <MagneticButton
                    href="/contact"
                    variant="outline"
                    size="sm"
                    className="border-white/20 hover:border-[#8B5CF6]"
                  >
                    CONSULT ON {cap.title.toUpperCase()}
                  </MagneticButton>
                </div>

                <p className="text-sm sm:text-base text-[#F1F1F5] leading-relaxed mb-8 max-w-3xl">
                  {cap.summary}
                </p>

                {/* Problems vs Solutions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 text-xs">
                  <div className="p-6 bg-[#11111c] border-l-2 border-[#8B5CF6]">
                    <span className="font-mono text-xs text-[#8B5CF6] uppercase font-bold block mb-3">
                      CORE CHALLENGES ADDRESSED
                    </span>
                    <ul className="space-y-2.5 text-[#9494A8]">
                      {cap.businessProblems.map((prob) => (
                        <li key={prob} className="flex items-start gap-2">
                          <span className="text-[#8B5CF6] font-mono">&bull;</span>
                          <span>{prob}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 bg-[#11111c] border-l-2 border-[#06B6D4]">
                    <span className="font-mono text-xs text-[#06B6D4] uppercase font-bold block mb-3">
                      OUR ENGINEERING SOLUTIONS
                    </span>
                    <ul className="space-y-2.5 text-[#F1F1F5]">
                      {cap.engineeringSolutions.map((sol) => (
                        <li key={sol} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Diagram */}
                <div className="my-8">
                  <TechDiagram
                    type={diagramType}
                    title={`${cap.title.toUpperCase()} — ARCHITECTURAL SCHEMATIC`}
                  />
                </div>

                {/* Tech Stack */}
                <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-[#9494A8]">STACK:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {cap.techStack.map((tech) => (
                        <span key={tech} className="px-2.5 py-0.5 bg-[#161624] border border-white/10 text-white">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Footer Callout */}
      <div className="mt-20 p-12 bg-[#0d0d16] border border-white/10 text-center flex flex-col items-center">
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mb-4">
          Need an architectural review of your AI roadmap?
        </h3>
        <p className="font-sans text-sm text-[#9494A8] max-w-lg mb-8 leading-relaxed">
          We consult directly with CTOs, VP of Engineering, and technical founders to design private,
          scalable AI infrastructure.
        </p>
        <MagneticButton href="/contact" variant="primary" size="lg" className="bg-[#8B5CF6] hover:bg-[#7C3AED] border-[#8B5CF6] shadow-[0_0_24px_rgba(139,92,246,0.35)]">
          SCHEDULE AN ARCHITECTURAL CONSULTATION
        </MagneticButton>
      </div>
    </div>
  );
}
