"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Filter, Info } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TechDiagram from "@/components/ui/TechDiagram";
import MagneticButton from "@/components/motion/MagneticButton";
import GaussianReveal from "@/components/motion/GaussianReveal";
import { PROJECTS } from "@/components/data/projects";

export default function ProjectsClient() {
  const [selectedFilter, setSelectedFilter] = useState<string>("ALL");
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const filters = ["ALL", "Client Engineering", "Independent Product", "Experimental R&D"];

  const filteredProjects =
    selectedFilter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedFilter);

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[var(--bg-page)] text-[var(--text-primary)]">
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
      <GaussianReveal delay={0.05}>
        <div className="p-4 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] mb-8 flex items-start gap-3 font-mono text-xs text-[var(--text-secondary)]">
          <Info className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5" />
          <div>
            <span className="text-[var(--text-primary)] font-bold">ENGINEERING TRANSPARENCY NOTICE: </span>
            <span>
              We never invent clients, testimonials, business results, or simulated project ownership. Performance
              metrics reported below reflect controlled benchmark test environments and verified client staging suites.
            </span>
          </div>
        </div>
      </GaussianReveal>

      {/* Filter Tabs */}
      <GaussianReveal delay={0.08}>
        <div className="flex flex-wrap items-center gap-2 py-6 my-4 border-y border-[var(--rule-subtle)] font-mono text-xs">
          <span className="text-[var(--text-secondary)] mr-2 flex items-center gap-1.5 uppercase">
            <Filter className="w-3.5 h-3.5 text-[var(--accent)] font-semibold" />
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
                    ? "bg-[var(--accent)] text-[var(--btn-primary-text)] border-[var(--accent)] font-semibold"
                    : "bg-[var(--bg-raised-1)] text-[var(--text-secondary)] border-[var(--rule-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--rule-strong)]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </GaussianReveal>

      {/* Projects List */}
      <div className="space-y-16 my-12">
        {filteredProjects.map((project) => {
          const isExpanded = expandedProjectId === project.id;
          return (
            <GaussianReveal key={project.id} delay={0.08}>
              <section
                id={project.id}
                className="scroll-mt-28 p-8 md:p-12 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] hover:border-[var(--rule-strong)] transition-all duration-200 font-sans"
              >
                {/* Top Meta */}
                <div className="flex flex-wrap items-center justify-between pb-6 border-b border-[var(--rule-subtle)] gap-4 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <span className="text-[var(--accent)] font-semibold uppercase">{project.discipline}</span>
                    <span className="text-[var(--rule-strong)]">/</span>
                    <span className="text-[var(--text-primary)]">{project.category}</span>
                  </div>
                  <div className="text-[var(--text-muted)]">YEAR // {project.year}</div>
                </div>

                {/* Title & Subtitle */}
                <div className="my-6">
                  <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] mb-3">
                    <Link
                      href={`/projects/${project.id}`}
                      className="hover:text-[var(--accent)] transition-colors inline-flex items-center gap-2 group"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-5 h-5 text-[var(--text-tertiary)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </Link>
                  </h2>
                  <p className="font-sans text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                    {project.subtitle}
                  </p>
                </div>

                {/* Challenge vs Solution Split */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 my-8">
                  <div className="p-6 bg-[var(--bg-raised-2)] border-l-2 border-[var(--rule-strong)]">
                    <span className="font-mono text-xs uppercase text-[var(--text-muted)] font-semibold block mb-2">
                      THE ENGINEERING CHALLENGE
                    </span>
                    <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
                      {project.problem}
                    </p>
                  </div>

                  <div className="p-6 bg-[var(--bg-raised-2)] border-l-2 border-[var(--accent)]">
                    <span className="font-mono text-xs uppercase text-[var(--accent)] font-semibold block mb-2">
                      THE ARCHITECTURAL SOLUTION
                    </span>
                    <p className="font-sans text-sm text-[var(--text-primary)] leading-relaxed">
                      {project.engineeringSolution}
                    </p>
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8 font-mono">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="p-4 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] text-center">
                      <div className="text-[10px] text-[var(--text-muted)] uppercase">{m.label}</div>
                      <div className="text-xl font-bold text-[var(--text-primary)] mt-1 tabular-nums">{m.value}</div>
                    </div>
                  ))}
                </div>

                {/* Architectural Implementation Details */}
                <div className="my-8 pt-6 border-t border-[var(--rule-subtle)]">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-4">
                    IMPLEMENTATION HIGHLIGHTS
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    {project.architectureDetails.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2 p-3 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)]">
                        <span className="font-mono text-[var(--accent)] font-semibold">0{dIdx + 1}.</span>
                        <span className="text-[var(--text-secondary)] font-sans">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lessons Learned */}
                <div className="my-6 p-4 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] text-xs font-mono">
                  <span className="text-[var(--accent)] uppercase block mb-1 font-semibold">
                    ENGINEERING RETROSPECTIVE &amp; LESSONS LEARNED
                  </span>
                  <p className="font-sans text-[var(--text-secondary)] leading-relaxed italic">
                    &ldquo;{project.lessonsLearned}&rdquo;
                  </p>
                </div>

                {/* Schematic Diagram (Toggleable) */}
                <div className="mt-8 pt-6 border-t border-[var(--rule-subtle)] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2 font-mono text-xs">
                    <span className="text-[var(--text-secondary)] mr-1">TECH:</span>
                    {project.technologies.map((t) => (
                      <span key={t} className="px-2.5 py-0.5 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] text-[var(--text-secondary)]">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Link
                      href={`/projects/${project.id}`}
                      className="font-mono text-xs uppercase text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors flex items-center gap-1.5"
                    >
                      <span>DEEP CASE STUDY</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() => setExpandedProjectId(isExpanded ? null : project.id)}
                      className="font-mono text-xs uppercase text-[var(--accent)] hover:text-[var(--text-primary)] transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>{isExpanded ? "HIDE SCHEMATIC" : "VIEW ARCHITECTURAL SCHEMATIC"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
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
            </GaussianReveal>
          );
        })}
      </div>

      {/* Inquire on Engineering Work */}
      <GaussianReveal delay={0.1}>
        <div className="mt-16 p-12 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] text-center flex flex-col items-center">
          <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] mb-4">
            Have an advanced AI engineering challenge?
          </h3>
          <p className="font-sans text-sm text-[var(--text-secondary)] max-w-lg mb-8 leading-relaxed">
            We partner with ambitious enterprises and technology leaders to build custom LLM infrastructure
            and multi-agent systems with strict reliability standards.
          </p>
          <MagneticButton href="/contact" variant="primary" size="lg">
            DISCUSS YOUR AI ARCHITECTURE
          </MagneticButton>
        </div>
      </GaussianReveal>
    </div>
  );
}
