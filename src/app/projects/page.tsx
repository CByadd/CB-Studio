"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, AlertTriangle, Layers, ExternalLink, Filter, Info } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TechDiagram from "@/components/ui/TechDiagram";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import { PROJECTS, ProjectItem } from "@/components/data/projects";

export default function ProjectsPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>("ALL");
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const filters = ["ALL", "Client Engineering", "Independent Product", "Experimental R&D"];

  const filteredProjects =
    selectedFilter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedFilter);

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[#050508]">
      {/* Header */}
      <SectionHeader
        number="04"
        tag="TECHNICAL PORTFOLIO"
        title="Engineering archive &amp;"
        highlight="system case studies."
        description="A transparent catalog of genuine engineering systems, client solutions, and experimental research. Clearly segmented between client engagements, proprietary products, and research lab prototypes."
        align="split"
      />

      {/* Engineering Integrity Notice */}
      <div className="p-4 bg-[#0a0a14] border border-[#8B5CF6]/30 mb-8 flex items-start gap-3 font-mono text-xs text-[#9494A8]">
        <Info className="w-4 h-4 text-[#06B6D4] flex-shrink-0 mt-0.5" />
        <div>
          <span className="text-white font-bold">ENGINEERING TRANSPARENCY NOTICE: </span>
          <span>
            We never invent clients, testimonials, business results, or simulated project ownership. Performance
            metrics reported below reflect controlled benchmark test environments and verified client staging suites.
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 py-6 my-4 border-y border-white/10 font-mono text-xs">
        <span className="text-[#9494A8] mr-2 flex items-center gap-1.5 uppercase">
          <Filter className="w-3.5 h-3.5 text-[#06B6D4]" />
          FILTER ARCHIVE:
        </span>
        {filters.map((filter) => {
          const isActive = selectedFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 border transition-all duration-200 uppercase tracking-wider cursor-pointer ${
                isActive
                  ? "bg-[#8B5CF6] text-white border-[#8B5CF6] shadow-[0_0_16px_rgba(139,92,246,0.3)]"
                  : "bg-[#0b0b12] text-[#9494A8] border-white/10 hover:text-white hover:border-white/25"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Projects List */}
      <div className="space-y-16 my-12">
        {filteredProjects.map((project) => {
          const isExpanded = expandedProjectId === project.id;
          return (
            <section
              key={project.id}
              id={project.id}
              className="scroll-mt-28 p-8 md:p-12 bg-[#0c0c14] border border-white/10 hover:border-white/20 transition-all duration-300 font-sans"
            >
              {/* Top Meta */}
              <div className="flex flex-wrap items-center justify-between pb-6 border-b border-white/10 gap-4 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-[#8B5CF6] font-bold uppercase">{project.discipline}</span>
                  <span className="text-white/20">/</span>
                  <span className="text-white">{project.category}</span>
                </div>
                <div className="text-[#9494A8]">YEAR // {project.year}</div>
              </div>

              {/* Title & Subtitle */}
              <div className="my-6">
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white mb-3">
                  {project.title}
                </h2>
                <p className="font-sans text-base text-[#9494A8] leading-relaxed max-w-3xl">
                  {project.subtitle}
                </p>
              </div>

              {/* Challenge vs Solution Split */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-8">
                <div className="p-6 bg-[#11111c] border-l-2 border-[#8B5CF6]">
                  <span className="font-mono text-xs uppercase text-[#8B5CF6] font-bold block mb-2">
                    THE ENGINEERING CHALLENGE
                  </span>
                  <p className="font-sans text-sm text-[#F1F1F5] leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-6 bg-[#11111c] border-l-2 border-[#06B6D4]">
                  <span className="font-mono text-xs uppercase text-[#06B6D4] font-bold block mb-2">
                    THE ARCHITECTURAL SOLUTION
                  </span>
                  <p className="font-sans text-sm text-[#9494A8] leading-relaxed">
                    {project.engineeringSolution}
                  </p>
                </div>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8 font-mono">
                {project.metrics.map((m) => (
                  <div key={m.label} className="p-4 bg-[#08080e] border border-white/5 text-center">
                    <div className="text-[10px] text-[#9494A8] uppercase">{m.label}</div>
                    <div className="text-xl font-bold text-white mt-1">{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Architectural Implementation Details */}
              <div className="my-8 pt-6 border-t border-white/10">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#9494A8] mb-4">
                  IMPLEMENTATION HIGHLIGHTS
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {project.architectureDetails.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 p-3 bg-[#08080e] border border-white/5">
                      <span className="font-mono text-[#06B6D4] font-bold">0{dIdx + 1}.</span>
                      <span className="text-[#F1F1F5] font-sans">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lessons Learned */}
              <div className="my-6 p-4 bg-[#0f0f18] border border-white/10 text-xs font-mono">
                <span className="text-[#8B5CF6] uppercase block mb-1 font-bold">
                  ENGINEERING RETROSPECTIVE &amp; LESSONS LEARNED
                </span>
                <p className="font-sans text-[#9494A8] leading-relaxed italic">
                  &ldquo;{project.lessonsLearned}&rdquo;
                </p>
              </div>

              {/* Schematic Diagram (Toggleable) */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  <span className="text-[#9494A8] mr-1">TECH:</span>
                  {project.technologies.map((t) => (
                    <span key={t} className="px-2.5 py-0.5 bg-[#141422] border border-white/10 text-white">
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setExpandedProjectId(isExpanded ? null : project.id)}
                  className="font-mono text-xs uppercase text-[#06B6D4] hover:text-[#8B5CF6] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{isExpanded ? "HIDE SCHEMATIC" : "VIEW ARCHITECTURAL SCHEMATIC"}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {isExpanded && (
                <div className="mt-8">
                  <TechDiagram
                    type={project.schematicType}
                    title={`${project.title.toUpperCase()} // SYSTEM SCHEMATIC`}
                  />
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Inquire on Engineering Work */}
      <div className="mt-16 p-12 bg-[#0d0d16] border border-white/10 text-center flex flex-col items-center">
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mb-4">
          Have an advanced AI engineering challenge?
        </h3>
        <p className="font-sans text-sm text-[#9494A8] max-w-lg mb-8 leading-relaxed">
          We partner with ambitious enterprises and technology leaders to build custom LLM infrastructure
          and multi-agent systems with strict reliability standards.
        </p>
        <MagneticButton href="/contact" variant="primary" size="lg" className="bg-[#8B5CF6] hover:bg-[#7C3AED] border-[#8B5CF6] shadow-[0_0_24px_rgba(139,92,246,0.35)]">
          DISCUSS YOUR AI ARCHITECTURE
        </MagneticButton>
      </div>
    </div>
  );
}
