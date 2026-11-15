"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, AlertTriangle, Layers, ExternalLink, Filter } from "lucide-react";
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
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
      {/* Header */}
      <SectionHeader
        number="04"
        tag="ENGINEERING ARCHIVE"
        title="Technical case studies."
        highlight="Validated in production."
        description="A transparent catalog of genuine engineering systems, client solutions, and experimental research. Clearly segmented between client engagements, proprietary products, and research lab prototypes."
        align="split"
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 py-6 my-8 border-y border-white/10 font-mono text-xs">
        <span className="text-[#929292] mr-2 flex items-center gap-1.5 uppercase">
          <Filter className="w-3.5 h-3.5 text-[#E53935]" />
          FILTER ARCHIVE:
        </span>
        {filters.map((filter) => {
          const isActive = selectedFilter === filter;
          return (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 border transition-all duration-200 uppercase tracking-wider ${
                isActive
                  ? "bg-[#E53935] text-white border-[#E53935]"
                  : "bg-[#111111] text-[#929292] border-white/10 hover:text-white hover:border-white/25"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Projects List */}
      <div className="space-y-16 my-12">
        {filteredProjects.map((project, idx) => {
          const isExpanded = expandedProjectId === project.id;
          return (
            <section
              key={project.id}
              id={project.id}
              className="scroll-mt-28 p-8 md:p-12 bg-[#111111] border border-white/10 hover:border-white/20 transition-all duration-300 font-sans"
            >
              {/* Top Meta */}
              <div className="flex flex-wrap items-center justify-between pb-6 border-b border-white/10 gap-4 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-[#E53935] font-bold uppercase">{project.discipline}</span>
                  <span className="text-white/20">/</span>
                  <span className="text-white">{project.category}</span>
                </div>
                <div className="text-[#929292]">YEAR // {project.year}</div>
              </div>

              {/* Title & Subtitle */}
              <div className="my-6">
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white mb-3">
                  {project.title}
                </h2>
                <p className="font-sans text-base text-[#929292] leading-relaxed max-w-3xl">
                  {project.subtitle}
                </p>
              </div>

              {/* Challenge vs Solution Split */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-8">
                <div className="p-6 bg-[#171717] border-l-2 border-[#E53935]">
                  <span className="font-mono text-xs uppercase text-[#E53935] font-bold block mb-2">
                    THE ENGINEERING CHALLENGE
                  </span>
                  <p className="font-sans text-sm text-[#F4F4F4] leading-relaxed">
                    {project.problem}
                  </p>
                </div>

                <div className="p-6 bg-[#171717] border-l-2 border-white/20">
                  <span className="font-mono text-xs uppercase text-white font-bold block mb-2">
                    THE ARCHITECTURAL SOLUTION
                  </span>
                  <p className="font-sans text-sm text-[#929292] leading-relaxed">
                    {project.engineeringSolution}
                  </p>
                </div>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8 font-mono">
                {project.metrics.map((m) => (
                  <div key={m.label} className="p-4 bg-[#0d0d0d] border border-white/5 text-center">
                    <div className="text-[10px] text-[#929292] uppercase">{m.label}</div>
                    <div className="text-xl font-bold text-white mt-1">{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Architectural Implementation Details */}
              <div className="my-8 pt-6 border-t border-white/10">
                <h4 className="font-mono text-xs uppercase tracking-widest text-[#929292] mb-4">
                  IMPLEMENTATION HIGHLIGHTS
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {project.architectureDetails.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 p-3 bg-[#0d0d0d] border border-white/5">
                      <span className="font-mono text-[#E53935] font-bold">0{dIdx + 1}.</span>
                      <span className="text-[#F4F4F4] font-sans">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lessons Learned */}
              <div className="my-6 p-4 bg-[#141414] border border-white/10 text-xs font-mono">
                <span className="text-[#E53935] uppercase block mb-1 font-bold">
                  ENGINEERING RETROSPECTIVE &amp; LESSONS LEARNED
                </span>
                <p className="font-sans text-[#929292] leading-relaxed italic">
                  &ldquo;{project.lessonsLearned}&rdquo;
                </p>
              </div>

              {/* Schematic Diagram (Toggleable) */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  <span className="text-[#929292] mr-1">TECH:</span>
                  {project.technologies.map((t) => (
                    <span key={t} className="px-2.5 py-0.5 bg-[#171717] border border-white/10 text-white">
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setExpandedProjectId(isExpanded ? null : project.id)}
                  className="font-mono text-xs uppercase text-[#E53935] hover:text-white transition-colors flex items-center gap-1.5"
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
      <div className="mt-16 p-12 bg-[#111111] border border-white/10 text-center flex flex-col items-center">
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mb-4">
          Have a similar technical challenge?
        </h3>
        <p className="font-sans text-sm text-[#929292] max-w-lg mb-8">
          We engineer bespoke platforms for ambitious technology teams with strict reliability and
          performance requirements.
        </p>
        <MagneticButton href="/contact" variant="primary" size="lg">
          DISCUSS YOUR PROJECT
        </MagneticButton>
      </div>
    </div>
  );
}
