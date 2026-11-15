import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight, Cpu } from "lucide-react";
import { SERVICES_DATA, type ServiceDetail } from "@/components/data/services-detail";
import { PROJECTS } from "@/components/data/projects";
import TechDiagram from "@/components/ui/TechDiagram";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];

  if (!service) {
    return {
      title: "Service Not Found — CB STUDIO",
      description: "Requested technical service discipline was not found.",
      robots: { index: false },
    };
  }

  const url = `https://cb-studio-one.vercel.app/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url,
      siteName: "CB STUDIO",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];

  if (!service) {
    notFound();
  }

  const relatedProjectList = PROJECTS.filter((p) =>
    service.relatedProjects.includes(p.id)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `https://cb-studio-one.vercel.app/services/${service.slug}#webpage`,
        url: `https://cb-studio-one.vercel.app/services/${service.slug}`,
        name: service.metaTitle,
        description: service.metaDescription,
        isPartOf: {
          "@id": "https://cb-studio-one.vercel.app/#website",
        },
        about: {
          "@id": "https://cb-studio-one.vercel.app/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://cb-studio-one.vercel.app/services/${service.slug}#breadcrumb`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `https://cb-studio-one.vercel.app/services/${service.slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `https://cb-studio-one.vercel.app/services/${service.slug}#service`,
        name: service.title,
        serviceType: service.title,
        description: service.overview,
        provider: {
          "@id": "https://cb-studio-one.vercel.app/#organization",
        },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          businessFunction: "https://schema.org/ProvideService",
        },
      },
    ],
  };

  return (
    <article className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[var(--bg-page)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Crawlable Breadcrumbs */}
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
              href="/capabilities"
              className="hover:text-[var(--accent)] transition-colors"
            >
              CAPABILITIES
            </Link>
          </li>
          <ChevronRight className="w-3 h-3 text-[var(--text-tertiary)]" />
          <li className="text-[var(--text-primary)] font-semibold truncate max-w-[200px] md:max-w-none">
            {service.title}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-[var(--rule-subtle)] pb-12 mb-16">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--accent)] mb-4">
          <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
          <span>DISCIPLINE // {service.disciplineNumber}</span>
          <span className="text-[var(--text-tertiary)]">// PRODUCTION SPECIFICATION</span>
        </div>

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium text-[var(--text-primary)] tracking-tight max-w-4xl mb-6">
          {service.title}
        </h1>

        <p className="text-lg md:text-xl text-[var(--text-secondary)] font-normal max-w-3xl leading-relaxed mb-8">
          {service.subtitle}
        </p>

        {/* Benchmark Metric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[var(--rule-subtle)]">
          {service.metrics.map((m, idx) => (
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

      {/* Architecture Overview */}
      <section className="mb-20">
        <GaussianReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
              // ARCHITECTURAL OVERVIEW
            </div>
            <div className="lg:col-span-8">
              <p className="text-base md:text-lg text-[var(--text-secondary)] leading-relaxed mb-6 font-normal">
                {service.overview}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {service.techStack.map((tech) => (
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

      {/* Interactive Architectural Pipeline Schematic */}
      <section className="mb-20">
        <GaussianReveal>
          <div className="mb-6 flex items-center justify-between">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
              // SYSTEM SCHEMATIC & TOPOLOGY
            </div>
            <div className="font-mono text-[10px] text-[var(--text-tertiary)] uppercase tracking-wider">
              INTERACTIVE PIPELINE INSPECTION
            </div>
          </div>
          <TechDiagram type={service.schematicType} />
        </GaussianReveal>
      </section>

      {/* Technical Pillars Specification */}
      <section className="mb-20">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-8">
          // CORE ARCHITECTURAL PILLARS
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {service.architecturalPillars.map((pillar, idx) => (
            <GaussianReveal key={idx} delay={idx * 0.1}>
              <div className="h-full p-6 md:p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs text-[var(--accent)] tracking-widest mb-3">
                    0{idx + 1} // SUBSYSTEM
                  </div>
                  <h3 className="text-lg md:text-xl font-display font-medium text-[var(--text-primary)] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-[var(--rule-subtle)]">
                  <div className="font-mono text-[10px] uppercase text-[var(--text-tertiary)] mb-1">
                    SPECIFICATION TARGET
                  </div>
                  <div className="font-mono text-xs text-[var(--text-primary)]">
                    {pillar.specification}
                  </div>
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>
      </section>

      {/* Deliverables Checklist */}
      <section className="mb-20 p-8 md:p-10 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
              // PRODUCTION DELIVERABLES
            </div>
            <h2 className="text-xl md:text-2xl font-display font-medium text-[var(--text-primary)] mb-4">
              Engineered for Auditability & Sovereignty
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Every engagement produces production-grade containerized manifests, deterministic schemas, automated test harnesses, and complete code ownership.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.deliverables.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 bg-[var(--bg-page)] border border-[var(--rule-subtle)]"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] mt-0.5 shrink-0" />
                <span className="text-sm text-[var(--text-primary)] leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedProjectList.length > 0 && (
        <section className="mb-20">
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-8">
            // VERIFIED PRODUCTION CASE STUDIES
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProjectList.map((project) => (
              <GaussianReveal key={project.id}>
                <Link
                  href={`/projects/${project.id}`}
                  className="group block p-6 md:p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] hover:border-[var(--accent)] transition-all h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-[var(--text-tertiary)] mb-3">
                      <span>{project.discipline} // {project.year}</span>
                      <ArrowUpRight className="w-4 h-4 text-[var(--text-tertiary)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <h3 className="text-lg md:text-xl font-display font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 line-clamp-2">
                      {project.subtitle}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[var(--rule-subtle)] flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 bg-[var(--bg-page)] border border-[var(--rule-subtle)] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              </GaussianReveal>
            ))}
          </div>
        </section>
      )}

      {/* Engagement Call-To-Action */}
      <footer className="pt-12 border-t border-[var(--rule-subtle)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
            // ARCHITECTURAL CONSULTATION
          </div>
          <p className="text-base text-[var(--text-primary)] font-medium">
            Deploy deterministic AI and sovereign infrastructure with CB STUDIO.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/capabilities"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-5 py-3 border border-[var(--rule-base)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            ALL CAPABILITIES
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-5 py-3 bg-[var(--text-primary)] text-[var(--bg-page)] hover:bg-[var(--accent)] hover:text-[var(--bg-page)] transition-all"
          >
            COMMENCE ARCHITECTURE INQUIRY
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
