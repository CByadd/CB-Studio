import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight, Lightbulb } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/components/data/projects";
import TechDiagram from "@/components/ui/TechDiagram";
import GaussianReveal from "@/components/motion/GaussianReveal";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Case Study Not Found — CB STUDIO",
      description: "Requested technical engineering case study was not found.",
      robots: { index: false },
    };
  }

  const url = `https://cb-studio-one.vercel.app/projects/${project.id}`;
  const title = `${project.title} — Technical Case Study | CB STUDIO`;
  const description = `${project.subtitle} ${project.engineeringSolution}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "CB STUDIO",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `https://cb-studio-one.vercel.app/projects/${project.id}#webpage`,
        url: `https://cb-studio-one.vercel.app/projects/${project.id}`,
        name: project.title,
        description: project.subtitle,
        isPartOf: {
          "@id": "https://cb-studio-one.vercel.app/#website",
        },
        about: {
          "@id": "https://cb-studio-one.vercel.app/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://cb-studio-one.vercel.app/projects/${project.id}#breadcrumb`,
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
            name: "Projects",
            item: "https://cb-studio-one.vercel.app/projects",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `https://cb-studio-one.vercel.app/projects/${project.id}`,
          },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": `https://cb-studio-one.vercel.app/projects/${project.id}#case-study`,
        name: project.title,
        headline: project.subtitle,
        description: project.engineeringSolution,
        dateCreated: project.year,
        creator: {
          "@id": "https://cb-studio-one.vercel.app/#organization",
        },
        keywords: project.technologies.join(", "),
      },
    ],
  };

  return (
    <article className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[var(--bg-page)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center gap-2 font-mono text-xs text-[var(--text-tertiary)] tracking-wider uppercase">
          <li>
            <Link
              href="/"
              className="hover:text-[var(--accent)] transition-colors"
            >
              INDEX
            </Link>
          </li>
          <ChevronRight className="w-3 h-3 text-[var(--text-tertiary)]" />
          <li>
            <Link
              href="/projects"
              className="hover:text-[var(--accent)] transition-colors"
            >
              PROJECTS
            </Link>
          </li>
          <ChevronRight className="w-3 h-3 text-[var(--text-tertiary)]" />
          <li className="text-[var(--text-primary)] font-semibold truncate max-w-[200px] md:max-w-none">
            {project.title}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-[var(--rule-subtle)] pb-12 mb-16">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] mb-4">
          <span className="px-2.5 py-0.5 border border-[var(--rule-subtle)] bg-[var(--bg-raised-1)] text-[var(--accent)] font-semibold">
            {project.discipline}
          </span>
          <span className="text-[var(--text-tertiary)]">{project.category}</span>
          <span className="text-[var(--text-tertiary)]">// {project.year}</span>
        </div>

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium text-[var(--text-primary)] tracking-tight max-w-4xl mb-6">
          {project.title}
        </h1>

        <p className="text-lg md:text-xl text-[var(--text-secondary)] font-normal max-w-3xl leading-relaxed mb-8">
          {project.subtitle}
        </p>

        {/* Benchmark Metric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[var(--rule-subtle)]">
          {project.metrics.map((m, idx) => (
            <div
              key={idx}
              className="p-5 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]"
            >
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
                {m.label}
              </div>
              <div className="text-2xl md:text-3xl font-display font-medium text-[var(--text-primary)]">
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* Problem & Architectural Solution */}
      <section className="mb-20">
        <GaussianReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
              // PROBLEM STATEMENT & SYSTEM SOLUTION
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div className="p-6 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
                <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-2">
                  THE OPERATIONAL CHALLENGE
                </div>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-6 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
                <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2">
                  THE ENGINEERING ARCHITECTURE
                </div>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.engineeringSolution}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </GaussianReveal>
      </section>

      {/* Interactive Topology Diagram */}
      <section className="mb-20">
        <GaussianReveal>
          <div className="mb-6 flex items-center justify-between">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
              // PRODUCTION TOPOLOGY SCHEMATIC
            </div>
            <div className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase tracking-wider">
              INTERACTIVE PIPELINE INSPECTION
            </div>
          </div>
          <TechDiagram type={project.schematicType} />
        </GaussianReveal>
      </section>

      {/* Deep Architecture Details */}
      <section className="mb-20">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-8">
          // ARCHITECTURAL IMPLEMENTATION SPECIFICS
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.architectureDetails.map((detail, idx) => (
            <GaussianReveal key={idx} delay={idx * 0.1}>
              <div className="flex items-start gap-4 p-6 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] h-full">
                <CheckCircle2 className="w-5 h-5 text-[var(--accent)] mt-0.5 shrink-0" />
                <div>
                  <div className="font-mono text-xs text-[var(--text-tertiary)] mb-1">
                    DETAIL 0{idx + 1}
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed font-normal">
                    {detail}
                  </p>
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>
      </section>

      {/* Lessons Learned */}
      <section className="mb-20 p-8 md:p-10 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
        <GaussianReveal>
          <div className="flex items-start gap-4">
            <Lightbulb className="w-6 h-6 text-[var(--accent)] shrink-0 mt-1" />
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-2">
                // ARCHITECTURAL RETROSPECTIVE & LESSON LEARNED
              </div>
              <h2 className="text-lg md:text-xl font-display font-medium text-[var(--text-primary)] mb-3">
                Production Reality Over Theory
              </h2>
              <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                {project.lessonsLearned}
              </p>
            </div>
          </div>
        </GaussianReveal>
      </section>

      {/* Footer Navigation */}
      <footer className="pt-12 border-t border-[var(--rule-subtle)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
            // WORK ARCHIVE
          </div>
          <p className="text-base text-[var(--text-primary)] font-medium">
            Review more systems engineered by CB STUDIO.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-5 py-3 border border-[var(--rule-base)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            ALL PROJECTS
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-5 py-3 bg-[var(--text-primary)] text-[var(--bg-page)] hover:bg-[var(--accent)] hover:text-[var(--bg-page)] transition-all"
          >
            DISCUSS A SYSTEM BUILD
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
