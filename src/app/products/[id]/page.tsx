import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight, Layers, ShieldCheck, Terminal, Zap } from "lucide-react";
import { PRODUCTS, type ProductSystem } from "@/components/data/products";
import GaussianReveal from "@/components/motion/GaussianReveal";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return {
      title: "Product Not Found — CB STUDIO",
      description: "Requested enterprise software product was not found.",
      robots: { index: false },
    };
  }

  const url = `https://cb-studio-one.vercel.app/products/${product.id}`;
  const title = `${product.name} — ${product.subtitle} | CB STUDIO`;
  const description = `${product.tagline} ${product.overview}`;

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
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `https://cb-studio-one.vercel.app/products/${product.id}#webpage`,
        url: `https://cb-studio-one.vercel.app/products/${product.id}`,
        name: `${product.name} — ${product.subtitle}`,
        description: product.overview,
        isPartOf: {
          "@id": "https://cb-studio-one.vercel.app/#website",
        },
        about: {
          "@id": "https://cb-studio-one.vercel.app/#organization",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://cb-studio-one.vercel.app/products/${product.id}#breadcrumb`,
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
            name: "Products",
            item: "https://cb-studio-one.vercel.app/products",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.name,
            item: `https://cb-studio-one.vercel.app/products/${product.id}`,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `https://cb-studio-one.vercel.app/products/${product.id}#software`,
        name: product.name,
        applicationCategory: product.category,
        operatingSystem: "Linux / Kubernetes / Docker",
        description: product.overview,
        softwareVersion: product.status,
        author: {
          "@id": "https://cb-studio-one.vercel.app/#organization",
        },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          price: "0",
          priceCurrency: "USD",
          description: product.availability,
        },
      },
    ],
  };

  const pipelineStages = [
    { label: "01 // Ingestion Layer", value: product.architecture.ingestion, icon: Layers },
    { label: "02 // Processing & Graph", value: product.architecture.processing, icon: Zap },
    { label: "03 // Model & Vector Layer", value: product.architecture.modelLayer, icon: Terminal },
    { label: "04 // Serving & Verification", value: product.architecture.serving, icon: ShieldCheck },
  ];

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
              href="/products"
              className="hover:text-[var(--accent)] transition-colors"
            >
              PRODUCTS
            </Link>
          </li>
          <ChevronRight className="w-3 h-3 text-[var(--text-tertiary)]" />
          <li className="text-[var(--text-primary)] font-semibold truncate max-w-[200px] md:max-w-none">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-[var(--rule-subtle)] pb-12 mb-16">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--text-tertiary)] mb-4">
          <span className="px-2.5 py-0.5 border border-[var(--rule-subtle)] bg-[var(--bg-raised-1)] text-[var(--accent)] font-semibold">
            STATUS // {product.status}
          </span>
          <span className="text-[var(--text-tertiary)]">CATEGORY // {product.category}</span>
          <span className="text-[var(--text-tertiary)]">// PRIVATE DEPLOYMENT</span>
        </div>

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium text-[var(--text-primary)] tracking-tight max-w-4xl mb-4">
          {product.name}
        </h1>

        <p className="text-xl md:text-2xl text-[var(--accent)] font-display font-medium mb-6">
          {product.subtitle}
        </p>

        <p className="text-base md:text-lg text-[var(--text-secondary)] font-normal max-w-3xl leading-relaxed mb-8">
          {product.tagline}
        </p>

        {/* Benchmark Metric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[var(--rule-subtle)]">
          {product.metrics.map((m, idx) => (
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

      {/* Problem vs System Overview */}
      <section className="mb-20">
        <GaussianReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)]">
              // PROBLEM & SYSTEM INTENT
            </div>
            <div className="lg:col-span-8 space-y-6">
              <div className="p-6 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
                <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-2">
                  THE INDUSTRIAL CHALLENGE
                </div>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                  {product.problemStatement}
                </p>
              </div>

              <div className="p-6 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
                <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] mb-2">
                  OUR ARCHITECTURAL SOLUTION
                </div>
                <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                  {product.overview}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                {product.techStack.map((tech) => (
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

      {/* 4-Tier Pipeline Specification */}
      <section className="mb-20">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-8">
          // 4-TIER PIPELINE ARCHITECTURE SPECIFICATION
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pipelineStages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <GaussianReveal key={idx} delay={idx * 0.1}>
                <div className="h-full p-6 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-[var(--accent)]">
                        {stage.label.split(" // ")[0]}
                      </span>
                      <Icon className="w-4 h-4 text-[var(--text-tertiary)]" />
                    </div>
                    <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-primary)] mb-3">
                      {stage.label.split(" // ")[1]}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {stage.value}
                    </p>
                  </div>
                </div>
              </GaussianReveal>
            );
          })}
        </div>
      </section>

      {/* Core Architectural Features */}
      <section className="mb-20">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-8">
          // CORE ARCHITECTURAL CAPABILITIES
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {product.features.map((feat, idx) => (
            <GaussianReveal key={idx} delay={idx * 0.1}>
              <div className="p-6 md:p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] h-full">
                <div className="font-mono text-xs text-[var(--accent)] tracking-widest mb-3">
                  0{idx + 1} // CAPABILITY
                </div>
                <h3 className="text-lg md:text-xl font-display font-medium text-[var(--text-primary)] mb-3">
                  {feat.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </GaussianReveal>
          ))}
        </div>
      </section>

      {/* Enterprise Deployment & Availability Notice */}
      <section className="mb-20 p-8 md:p-10 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] mb-2">
              // DEPLOYMENT AVAILABILITY & ISOLATION
            </div>
            <h2 className="text-xl md:text-2xl font-display font-medium text-[var(--text-primary)] mb-4">
              Private VPC & Bare-Metal Installation
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
              Current Maturity Level: <strong className="text-[var(--text-primary)]">{product.availability}</strong>.
            </p>
            <p className="text-xs text-[var(--text-tertiary)] leading-relaxed font-mono">
              INVARIANT: All CB STUDIO software products deploy within customer-owned network perimeters. Zero data or telemetry is transmitted externally.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-6 py-4 bg-[var(--text-primary)] text-[var(--bg-page)] hover:bg-[var(--accent)] hover:text-[var(--bg-page)] transition-all"
            >
              REQUEST PRIVATE DEPLOYMENT
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <footer className="pt-12 border-t border-[var(--rule-subtle)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
            // INTERNAL CATALOG
          </div>
          <p className="text-base text-[var(--text-primary)] font-medium">
            Explore more software platforms engineered by CB STUDIO.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-5 py-3 border border-[var(--rule-base)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            ALL PRODUCTS
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-5 py-3 bg-[var(--text-primary)] text-[var(--bg-page)] hover:bg-[var(--accent)] hover:text-[var(--bg-page)] transition-all"
          >
            CONTACT ENGINEERING TEAM
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </footer>
    </article>
  );
}
