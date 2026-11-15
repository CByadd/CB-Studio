"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown, Shield, Cpu, Cloud, Terminal, Sparkles, Layers, CheckCircle } from "lucide-react";
import HeroCanvas from "@/components/motion/HeroCanvas";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import SectionHeader from "@/components/ui/SectionHeader";
import TechDiagram from "@/components/ui/TechDiagram";
import { CAPABILITIES } from "@/components/data/capabilities";
import { PRODUCTS } from "@/components/data/products";
import { PROJECTS } from "@/components/data/projects";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div className="w-full flex flex-col relative overflow-hidden">
      {/* ==================================================== */}
      {/* 00. HERO SECTION                                     */}
      {/* ==================================================== */}
      <section className="relative min-h-[92vh] flex flex-col justify-between pt-28 md:pt-36 pb-12 px-6 md:px-12 max-w-[1440px] mx-auto w-full">
        {/* Background ambient red glow behind title */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#E53935]/[0.04] rounded-full blur-[140px] pointer-events-none" />

        {/* Hero Top Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center flex-1">
          {/* Left Column: Expressive Oversized Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center z-10">
            {/* Eyebrow */}
            <GaussianReveal delay={0.1}>
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-[#171717] border border-white/10 font-mono text-[11px] uppercase tracking-widest text-[#929292] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#E53935] animate-pulse" />
                <span>INDEPENDENT TECHNOLOGY ENGINEERING STUDIO</span>
              </div>
            </GaussianReveal>

            {/* Oversized Main Heading */}
            <GaussianReveal delay={0.2} blurFrom={32} yOffset={20}>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold uppercase tracking-tight text-white leading-[0.95] mb-8">
                ENGINEERING <br />
                <span className="text-[#E53935] relative">
                  WHAT&apos;S NEXT.
                  <span className="absolute -bottom-2 left-0 w-24 h-1 bg-[#E53935]" />
                </span>
              </h1>
            </GaussianReveal>

            {/* Supporting Copy */}
            <GaussianReveal delay={0.3}>
              <p className="font-sans text-base sm:text-lg md:text-xl text-[#929292] max-w-xl leading-relaxed mb-10">
                We engineer intelligent systems, secure infrastructure and advanced digital
                experiences for businesses building what&apos;s next.
              </p>
            </GaussianReveal>

            {/* Action Buttons */}
            <GaussianReveal delay={0.4}>
              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton href="/projects" variant="primary" size="lg">
                  EXPLORE OUR WORK
                </MagneticButton>
                <MagneticButton href="/contact" variant="secondary" size="lg" showArrow={false}>
                  START A PROJECT
                </MagneticButton>
              </div>
            </GaussianReveal>
          </div>

          {/* Right Column: 3D Procedural Architectural Computational Visual */}
          <div className="lg:col-span-5 h-[420px] sm:h-[500px] lg:h-[580px] relative z-10 flex items-center justify-center">
            <GaussianReveal delay={0.25} blurFrom={28} className="w-full h-full">
              <div className="w-full h-full border border-white/10 bg-[#0d0d0d]/80 relative overflow-hidden">
                {/* Visual Header metadata */}
                <div className="absolute top-0 left-0 right-0 p-3.5 bg-[#171717]/80 backdrop-blur-sm border-b border-white/10 flex items-center justify-between z-20 font-mono text-[10px] text-[#929292]">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
                    <span>SYS.VISUAL // TESSERACT_CORE</span>
                  </div>
                  <span className="text-white/40">INTERACTIVE 3D WEBGL</span>
                </div>

                {/* 3D Canvas */}
                <HeroCanvas />

                {/* Footer coordinates */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-[#171717]/80 border-t border-white/10 flex items-center justify-between z-20 font-mono text-[10px] text-[#929292]">
                  <span>RENDER ENGINE: VECTOR MATRIX</span>
                  <span className="text-[#E53935]">HOVER TO ROTATE AXIS</span>
                </div>
              </div>
            </GaussianReveal>
          </div>
        </div>

        {/* Hero Bottom Bar: Scroll Indicator & Metrics */}
        <div className="pt-12 mt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 z-10">
          <div className="flex items-center gap-8 font-mono text-xs text-[#929292]">
            <div className="flex items-center gap-2">
              <span className="text-[#E53935] font-bold">01</span>
              <span>AI INFRASTRUCTURE</span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span className="text-[#E53935] font-bold">02</span>
              <span>DEVSECOPS HARDENING</span>
            </div>
            <div className="hidden lg:flex items-center gap-2">
              <span className="text-[#E53935] font-bold">03</span>
              <span>REAL-TIME SYSTEMS</span>
            </div>
          </div>

          <a
            href="#who-we-are"
            className="group flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#929292] hover:text-white transition-colors"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#E53935] transition-transform duration-200 group-hover:translate-y-1" />
          </a>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 01. INTRODUCTION SECTION: WHO WE ARE                 */}
      {/* ==================================================== */}
      <section id="who-we-are" className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10">
        <SectionHeader
          number="01"
          tag="WHO WE ARE"
          title="Technology is only powerful when"
          highlight="engineering makes it real."
          align="left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-8">
          {/* Left Column: Editorial Statement */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <GaussianReveal delay={0.1}>
              <p className="font-sans text-lg sm:text-xl text-[#F4F4F4] leading-relaxed">
                CB STUDIO is an independent technology engineering studio developing
                intelligent software, AI systems, infrastructure and interactive experiences.
              </p>
            </GaussianReveal>

            <GaussianReveal delay={0.2}>
              <p className="font-sans text-sm sm:text-base text-[#929292] leading-relaxed">
                Founded on the belief that enduring digital systems are born from rigorous
                craft rather than ephemeral hype, we partner directly with ambitious founders,
                enterprises, and technology leaders. We do not operate as a generic digital agency;
                we are a dedicated technical engineering force that designs, develops, secures, and
                deploys mission-critical systems.
              </p>
            </GaussianReveal>

            <GaussianReveal delay={0.3}>
              <div className="pt-4 flex items-center gap-6">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white hover:text-[#E53935] transition-colors"
                >
                  <span className="underline underline-offset-8 decoration-[#E53935] decoration-2">
                    READ OUR FULL STUDIO MANIFESTO
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#E53935] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </div>
            </GaussianReveal>
          </div>

          {/* Right Column: Technical Blueprint Card */}
          <div className="lg:col-span-6">
            <GaussianReveal delay={0.2} blurFrom={20}>
              <div className="p-8 bg-[#111111] border border-white/10 relative overflow-hidden font-mono">
                <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6 text-xs">
                  <span className="text-[#E53935] uppercase tracking-wider font-bold">
                    OPERATING ARCHITECTURE
                  </span>
                  <span className="text-[#929292]">FOUNDER-LED CORE</span>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="flex items-start justify-between py-2 border-b border-white/5">
                    <span className="text-[#929292]">DISCIPLINE SCOPE</span>
                    <span className="text-white text-right font-sans font-medium">
                      Intelligent Systems &amp; Infrastructure
                    </span>
                  </div>
                  <div className="flex items-start justify-between py-2 border-b border-white/5">
                    <span className="text-[#929292]">CODE INTEGRITY</span>
                    <span className="text-white text-right font-sans font-medium">
                      Zero Technical Debt / Fully Documented
                    </span>
                  </div>
                  <div className="flex items-start justify-between py-2 border-b border-white/5">
                    <span className="text-[#929292]">SECURITY STANDARD</span>
                    <span className="text-[#E53935] text-right font-sans font-medium">
                      Kernel-Level Zero-Trust Baseline
                    </span>
                  </div>
                  <div className="flex items-start justify-between py-2 border-b border-white/5">
                    <span className="text-[#929292]">DEPLOYMENT SPEED</span>
                    <span className="text-white text-right font-sans font-medium">
                      Automated GitOps / Instant Rollback
                    </span>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-[#171717] border border-white/10 text-xs text-[#929292] font-sans italic">
                  &ldquo;We deliberately keep our engineering team founder-led and focused.
                  Clients interface directly with the architects who author the code,
                  architect the infrastructure, and guarantee uptime.&rdquo;
                </div>
              </div>
            </GaussianReveal>
          </div>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 02. CAPABILITIES SECTION: WHAT WE ENGINEER           */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10">
        <SectionHeader
          number="02"
          tag="WHAT WE ENGINEER"
          title="Five specialized disciplines."
          highlight="Unified execution."
          description="We do not position ourselves as just an AI agency. We are an international technology engineering company building across intelligence, cloud, security, software, and spatial interfaces."
          align="split"
        />

        {/* Editorial Rows for Capabilities */}
        <div className="divide-y divide-white/10 border-y border-white/10 mt-12">
          {CAPABILITIES.map((cap, idx) => (
            <GaussianReveal key={cap.id} delay={0.08 * idx}>
              <div className="group py-12 md:py-16 hover:bg-[#111111]/40 transition-colors duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                  {/* Col 1-2: Index & Identifier */}
                  <div className="lg:col-span-2 font-mono text-sm">
                    <span className="text-[#E53935] font-bold text-lg">{cap.number}</span>
                    <span className="text-[#929292] block text-[10px] uppercase tracking-widest mt-1">
                      DISCIPLINE // 0{idx + 1}
                    </span>
                  </div>

                  {/* Col 3-6: Title & Summary */}
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white group-hover:text-[#E53935] transition-colors mb-3">
                      {cap.title}
                    </h3>
                    <p className="font-sans text-sm text-[#929292] leading-relaxed mb-4">
                      {cap.summary}
                    </p>
                    <p className="font-mono text-xs text-[#E53935]/80 italic">
                      &ldquo;{cap.tagline}&rdquo;
                    </p>
                  </div>

                  {/* Col 7-10: Key Technologies */}
                  <div className="lg:col-span-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#929292] block mb-2">
                      CORE STACK
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cap.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 bg-[#171717] border border-white/10 font-mono text-[11px] text-[#F4F4F4]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Col 11-12: Action Link */}
                  <div className="lg:col-span-2 flex items-center lg:justify-end">
                    <Link
                      href={`/capabilities#${cap.id}`}
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white group-hover:text-[#E53935] transition-colors py-2"
                    >
                      <span>EXPLORE</span>
                      <ArrowUpRight className="w-4 h-4 text-[#E53935] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 03. SELECTED ENGINEERING CASE STUDIES                */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10">
        <SectionHeader
          number="03"
          tag="SELECTED ENGINEERING"
          title="Engineered architectures."
          highlight="Proven in production."
          description="Genuine engineering case studies and experimental systems. We never invent clients, testimonials, or simulated ownership."
          align="split"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {featuredProjects.map((project, idx) => (
            <GaussianReveal key={project.id} delay={0.1 * idx}>
              <div className="group h-full bg-[#111111] border border-white/10 hover:border-white/25 transition-all duration-300 p-8 flex flex-col justify-between">
                <div>
                  {/* Top Category Header */}
                  <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6 font-mono text-xs">
                    <span className="text-[#E53935] uppercase tracking-wider font-semibold">
                      {project.discipline}
                    </span>
                    <span className="text-[#929292]">
                      {project.category} // {project.year}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white group-hover:text-[#E53935] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="font-sans text-sm text-[#929292] leading-relaxed mb-6">
                    {project.subtitle}
                  </p>

                  {/* Problem & Solution Compact Block */}
                  <div className="space-y-4 mb-8 text-xs font-sans">
                    <div className="p-4 bg-[#171717] border-l-2 border-[#E53935]">
                      <span className="font-mono text-[10px] uppercase text-[#E53935] block mb-1">
                        THE CHALLENGE
                      </span>
                      <p className="text-[#929292] leading-relaxed line-clamp-2">
                        {project.problem}
                      </p>
                    </div>

                    <div className="p-4 bg-[#171717] border-l-2 border-white/20">
                      <span className="font-mono text-[10px] uppercase text-white block mb-1">
                        ENGINEERING SOLUTION
                      </span>
                      <p className="text-[#929292] leading-relaxed line-clamp-2">
                        {project.engineeringSolution}
                      </p>
                    </div>
                  </div>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-3 mb-8 pt-4 border-t border-white/5 font-mono">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="p-3 bg-[#0d0d0d] border border-white/5">
                        <div className="text-[10px] text-[#929292] uppercase">{m.label}</div>
                        <div className="text-sm font-bold text-white mt-1">{m.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 bg-[#171717] font-mono text-[10px] text-[#929292]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects#${project.id}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-white group-hover:text-[#E53935] transition-colors"
                  >
                    <span>CASE STUDY</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E53935] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="mt-12 text-center">
          <MagneticButton href="/projects" variant="outline" size="md">
            VIEW ALL ENGINEERING WORK &amp; CASE STUDIES
          </MagneticButton>
        </div>
      </section>

      {/* ==================================================== */}
      {/* 04. EXPERIMENTAL SYSTEMS & INDEPENDENT PRODUCTS      */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10 bg-[#0c0c0c]/50">
        <SectionHeader
          number="04"
          tag="EXPERIMENTAL SYSTEMS"
          title="Proprietary platforms."
          highlight="Engineered in-house."
          description="Independent technology products developed by CB STUDIO. We transparently distinguish between active production platforms, beta deployments, and experimental research prototypes."
          align="split"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {PRODUCTS.map((product, idx) => (
            <GaussianReveal key={product.id} delay={0.1 * idx}>
              <div className="p-8 bg-[#111111] border border-white/10 relative overflow-hidden flex flex-col justify-between h-full group hover:border-[#E53935]/40 transition-all duration-300">
                {/* Top Status & Name */}
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                    <span className="font-mono text-xs font-bold text-white uppercase">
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

                  <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white mb-2">
                    {product.subtitle}
                  </h3>

                  <p className="font-sans text-xs text-[#E53935] font-mono mb-4">
                    {product.tagline}
                  </p>

                  <p className="font-sans text-sm text-[#929292] leading-relaxed mb-6">
                    {product.overview}
                  </p>

                  {/* Feature Bullets */}
                  <div className="space-y-2 mb-8">
                    {product.features.slice(0, 2).map((feat) => (
                      <div key={feat.title} className="flex items-start gap-2 text-xs font-sans">
                        <CheckCircle className="w-3.5 h-3.5 text-[#E53935] flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-medium text-white">{feat.title}: </span>
                          <span className="text-[#929292]">{feat.description}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer specs & CTA */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#929292]">
                    {product.availability}
                  </span>

                  <Link
                    href={`/products#${product.id}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-white group-hover:text-[#E53935] transition-colors"
                  >
                    <span>SYSTEM SPECS</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E53935] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>

        {/* Live Architecture Diagram Preview */}
        <div className="mt-16">
          <TechDiagram type="rag" title="CB KNOWLEDGE — CORE HYBRID VECTOR & LEXICAL PIPELINE" />
        </div>
      </section>

      {/* ==================================================== */}
      {/* 05. ENGINEERING PHILOSOPHY                           */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10">
        <GaussianReveal delay={0.1}>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-[#E53935] block mb-3">
              THE CB STUDIO ETHOS
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white">
              BUILT WITH INTENT. <br />
              <span className="text-[#E53935]">ENGINEERED TO LAST.</span>
            </h2>
          </div>
        </GaussianReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              num: "01",
              title: "Engineering before aesthetics.",
              desc: "Form follows functional integrity. We never mask brittle architectural decisions behind glossy animations or ephemeral design trends.",
            },
            {
              num: "02",
              title: "Security by design.",
              desc: "Defense-in-depth is not an afterthought. We harden every layer from kernel parameters and network isolation to token authentication.",
            },
            {
              num: "03",
              title: "Intelligence with purpose.",
              desc: "We deploy AI where it creates measurable leverage—not as a vanity badge. We prioritize deterministic evaluation and audit trails.",
            },
            {
              num: "04",
              title: "Systems built for scale.",
              desc: "We construct software to survive real-world traffic spikes, network partitions, and organizational growth without compounding tech debt.",
            },
          ].map((principle, idx) => (
            <GaussianReveal key={principle.num} delay={0.1 * idx}>
              <div className="p-8 bg-[#111111] border border-white/10 h-full flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xl font-bold text-[#E53935] block mb-6">
                    {principle.num}
                  </span>
                  <h3 className="font-display text-lg font-bold uppercase tracking-tight text-white mb-4">
                    {principle.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#929292] leading-relaxed">
                    {principle.desc}
                  </p>
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>
      </section>

      {/* ==================================================== */}
      {/* 06. DRAMATIC CONTACT CTA                             */}
      {/* ==================================================== */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1440px] mx-auto w-full border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(229,57,53,0.1)_0,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
          <GaussianReveal delay={0.1}>
            <span className="font-mono text-xs uppercase tracking-widest text-[#E53935] block mb-4">
              COLLABORATION &amp; INQUIRIES
            </span>
          </GaussianReveal>

          <GaussianReveal delay={0.2}>
            <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-extrabold uppercase tracking-tight text-white leading-tight mb-6">
              HAVE SOMETHING <br />
              <span className="text-[#E53935]">WORTH ENGINEERING?</span>
            </h2>
          </GaussianReveal>

          <GaussianReveal delay={0.3}>
            <p className="font-sans text-base sm:text-lg text-[#929292] max-w-xl mx-auto mb-10 leading-relaxed">
              Let&apos;s turn complex ideas into reliable technology. Direct founder-led engineering
              partnerships from architectural design to deployment.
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
