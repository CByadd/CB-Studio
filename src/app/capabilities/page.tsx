import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TechDiagram from "@/components/ui/TechDiagram";
import AICapabilitiesMatrix from "@/components/ui/AICapabilitiesMatrix";
import AIArchitectureVisualizer from "@/components/ui/AIArchitectureVisualizer";
import MagneticButton from "@/components/motion/MagneticButton";
import GaussianReveal from "@/components/motion/GaussianReveal";
import { CAPABILITIES } from "@/components/data/capabilities";

export const metadata: Metadata = {
  title: "AI Capabilities & Architecture — CB STUDIO",
  description:
    "Explore CB STUDIO's primary AI & LLM engineering capabilities: Custom LLM systems, private RAG pipelines, autonomous multi-agent orchestration, fine-tuning, and sovereign GPU infrastructure.",
  alternates: {
    canonical: "/capabilities",
  },
  openGraph: {
    title: "AI Capabilities & Architecture — CB STUDIO",
    description:
      "Explore CB STUDIO's primary AI & LLM engineering capabilities: Custom LLM systems, private RAG pipelines, autonomous multi-agent orchestration, fine-tuning, and sovereign GPU infrastructure.",
    url: "https://cb-studio-one.vercel.app/capabilities",
    siteName: "CB STUDIO",
  },
};

const capabilitiesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://cb-studio-one.vercel.app/capabilities#webpage",
      url: "https://cb-studio-one.vercel.app/capabilities",
      name: "AI Capabilities & Architecture — CB STUDIO",
      isPartOf: {
        "@id": "https://cb-studio-one.vercel.app/#website",
      },
      about: {
        "@id": "https://cb-studio-one.vercel.app/#organization",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://cb-studio-one.vercel.app/capabilities#breadcrumb",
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
          name: "Capabilities",
          item: "https://cb-studio-one.vercel.app/capabilities",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://cb-studio-one.vercel.app/capabilities#service",
      name: "Enterprise AI & LLM Systems Engineering",
      provider: {
        "@id": "https://cb-studio-one.vercel.app/#organization",
      },
      serviceType: "AI & Software Engineering",
      description:
        "Custom LLM application engineering, private RAG architectures, autonomous multi-agent swarms, model fine-tuning, and GPU cluster infrastructure.",
    },
  ],
};

export default function CapabilitiesPage() {
  const supportingDisciplines = CAPABILITIES.filter((c) => c.id !== "ai-llm");

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[var(--bg-page)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(capabilitiesJsonLd) }}
      />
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
      <GaussianReveal delay={0.1} className="my-12">
        <AICapabilitiesMatrix />
      </GaussianReveal>

      {/* ==================================================== */}
      {/* 02. INTERACTIVE AI ARCHITECTURE PIPELINE             */}
      {/* ==================================================== */}
      <GaussianReveal delay={0.1} className="my-20">
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] block mb-2 font-semibold">
            REFERENCE PIPELINE ARCHITECTURE
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
            How We Architect Enterprise RAG &amp; Inference
          </h3>
        </div>

        <AIArchitectureVisualizer />
      </GaussianReveal>

      {/* ==================================================== */}
      {/* 03. INTERCONNECTED SUPPORTING DISCIPLINES            */}
      {/* ==================================================== */}
      <div className="my-24 pt-16 border-t border-[var(--rule-subtle)]">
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
              <GaussianReveal key={cap.id} delay={0.08}>
                <section
                  id={cap.id}
                  className="scroll-mt-28 p-8 md:p-12 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] font-sans"
                >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-[var(--rule-subtle)] gap-4 mb-8">
                  <div>
                    <div className="font-mono text-xs text-[var(--accent)] uppercase font-semibold tracking-widest mb-1">
                      SUPPORTING DISCIPLINE // {cap.number}
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)]">
                      {cap.title}
                    </h2>
                    <p className="font-mono text-xs text-[var(--text-secondary)] italic mt-1">
                      &ldquo;{cap.tagline}&rdquo;
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <MagneticButton
                      href={`/services/${
                        cap.id === "software"
                          ? "software-engineering"
                          : cap.id === "interactive-3d"
                          ? "3d-interactive"
                          : cap.id
                      }`}
                      variant="primary"
                      size="sm"
                    >
                      VIEW DISCIPLINE SPECIFICATION
                    </MagneticButton>
                    <MagneticButton
                      href="/contact"
                      variant="outline"
                      size="sm"
                    >
                      CONSULT
                    </MagneticButton>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed mb-8 max-w-3xl">
                  {cap.summary}
                </p>

                {/* Problems vs Solutions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 text-xs">
                  <div className="p-6 bg-[var(--bg-raised-2)] border-l-2 border-[var(--rule-strong)]">
                    <span className="font-mono text-xs text-[var(--text-muted)] uppercase font-semibold block mb-3">
                      CORE CHALLENGES ADDRESSED
                    </span>
                    <ul className="space-y-2.5 text-[var(--text-secondary)]">
                      {cap.businessProblems.map((prob) => (
                        <li key={prob} className="flex items-start gap-2">
                          <span className="text-[var(--text-muted)] font-mono">&bull;</span>
                          <span>{prob}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 bg-[var(--bg-raised-2)] border-l-2 border-[var(--accent)]">
                    <span className="font-mono text-xs text-[var(--accent)] uppercase font-semibold block mb-3">
                      OUR ENGINEERING SOLUTIONS
                    </span>
                    <ul className="space-y-2.5 text-[var(--text-primary)]">
                      {cap.engineeringSolutions.map((sol) => (
                        <li key={sol} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent)] flex-shrink-0 mt-0.5" />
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
                <div className="pt-6 border-t border-[var(--rule-subtle)] flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--text-secondary)]">STACK:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {cap.techStack.map((tech) => (
                        <span key={tech} className="px-2.5 py-0.5 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] text-[var(--text-secondary)]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </GaussianReveal>
          );
        })}
      </div>
    </div>

    {/* Footer Callout */}
    <GaussianReveal delay={0.1}>
      <div className="mt-20 p-12 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] text-center flex flex-col items-center">
        <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] mb-4">
          Need an architectural review of your AI roadmap?
        </h3>
        <p className="font-sans text-sm text-[var(--text-secondary)] max-w-lg mb-8 leading-relaxed">
          We consult directly with CTOs, VP of Engineering, and technical founders to design private,
          scalable AI infrastructure.
        </p>
        <MagneticButton href="/contact" variant="primary" size="lg">
          SCHEDULE AN ARCHITECTURAL CONSULTATION
        </MagneticButton>
      </div>
    </GaussianReveal>
  </div>
);
}