import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Shield, Terminal, ArrowUpRight, Cpu, FileText } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import { PRODUCTS } from "@/components/data/products";
import { AI_CAPABILITIES_DATA } from "@/components/data/capabilities-ai";

const SITE_URL = "https://cb-studio-one.vercel.app";

export const metadata: Metadata = {
  title: "Public Company Knowledge & Architectural FAQ — CB STUDIO",
  description:
    "Verified public technical documentation, architectural standards, operating principles, and comprehensive engineering FAQ for CB STUDIO.",
  alternates: {
    canonical: "/knowledge",
  },
  openGraph: {
    title: "Public Company Knowledge & Architectural FAQ — CB STUDIO",
    description:
      "Verified public technical documentation, architectural standards, operating principles, and comprehensive engineering FAQ for CB STUDIO.",
    url: `${SITE_URL}/knowledge`,
    siteName: "CB STUDIO",
  },
};

const FAQ_ITEMS = [
  {
    question: "What is CB STUDIO's primary engineering focus?",
    answer:
      "CB STUDIO is an independent, founder-led AI and technology engineering practice. We specialize in private LLM infrastructure, deterministic RAG architectures, autonomous multi-agent swarms, GPU cluster DevOps, and kernel-level Linux cybersecurity.",
  },
  {
    question: "Can CB STUDIO deployments operate in air-gapped or on-premise environments?",
    answer:
      "Yes. All our production architectures and proprietary systems (CB Knowledge, CB Automate, CB ModelOps) are engineered to run 100% on bare-metal hardware or private enterprise VPC enclaves with zero external network data egress.",
  },
  {
    question: "How does CB STUDIO eliminate hallucinations in enterprise RAG systems?",
    answer:
      "We implement a three-layer defense: (1) grammar-guided decoding that constrains model output to strict JSON schemas, (2) hybrid retrieval pairing dense vector similarity with sparse BM25 lexical keyword matching and cross-encoder reranking, and (3) cryptographic citation hashing linking every generated response token to verified source document offsets.",
  },
  {
    question: "What is CB STUDIO's client engagement model?",
    answer:
      "We operate under a direct founder-led model. We do not employ account managers, sales intermediaries, or junior handoffs. Enterprise clients collaborate directly with principal architects and senior systems engineers who write, deploy, and maintain production code.",
  },
  {
    question: "What are the maturity levels of CB STUDIO's software products?",
    answer:
      "We transparently disclose the maturity of every in-house product: CB Automate is Available and production-ready; CB Knowledge and CB ModelOps are in Active Beta with enterprise partners; and CB Extract is an experimental Research Lab Prototype with interactive demonstrations available.",
  },
  {
    question: "How do you secure model weights and training datasets?",
    answer:
      "We enforce host-level kernel hardening (CIS benchmarks, sysctl tuning), unprivileged namespace isolation, eBPF continuous runtime attack monitoring, and WireGuard peer-to-peer encrypted model weight replication.",
  },
];

const knowledgeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/knowledge#webpage`,
      url: `${SITE_URL}/knowledge`,
      name: "Public Company Knowledge & Architectural FAQ — CB STUDIO",
      description:
        "Verified public technical documentation, architectural standards, operating principles, and comprehensive engineering FAQ for CB STUDIO.",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/knowledge#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Company Knowledge",
          item: `${SITE_URL}/knowledge`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/knowledge#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function KnowledgePage() {
  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[var(--bg-page)] text-[var(--text-primary)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(knowledgeJsonLd) }}
      />

      {/* Header */}
      <SectionHeader
        number="07"
        tag="PUBLIC COMPANY KNOWLEDGE"
        title="Verified technical facts &amp;"
        highlight="architectural standards."
        description="A transparent public documentation index designed for engineering teams, technical evaluators, and generative discovery crawlers. Verifiable system metrics, operating invariants, and architecture standards."
        align="split"
      />

      {/* Core Architectural Invariants */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
        <GaussianReveal delay={0.08}>
          <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] h-full font-mono text-xs">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--rule-subtle)] mb-6">
              <span className="text-[var(--accent)] font-bold uppercase">INVARIANT // 01</span>
              <Shield className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)] uppercase mb-3">
              Zero External Data Egress
            </h3>
            <p className="font-sans text-[var(--text-secondary)] leading-relaxed text-sm">
              All inference runtimes, vector collections, and model weights operate within air-gapped bare-metal enclaves
              or sovereign VPCs without leaking customer data to third-party APIs.
            </p>
          </div>
        </GaussianReveal>

        <GaussianReveal delay={0.12}>
          <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] h-full font-mono text-xs">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--rule-subtle)] mb-6">
              <span className="text-[var(--accent)] font-bold uppercase">INVARIANT // 02</span>
              <Terminal className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)] uppercase mb-3">
              Founder-Led Execution
            </h3>
            <p className="font-sans text-[var(--text-secondary)] leading-relaxed text-sm">
              Clients work exclusively with principal engineers. No account managers, sales intermediaries, or junior
              contractors. High-touch engineering delivery with verified production accountability.
            </p>
          </div>
        </GaussianReveal>

        <GaussianReveal delay={0.16}>
          <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] h-full font-mono text-xs">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--rule-subtle)] mb-6">
              <span className="text-[var(--accent)] font-bold uppercase">INVARIANT // 03</span>
              <Cpu className="w-4 h-4 text-[var(--accent)]" />
            </div>
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)] uppercase mb-3">
              Mathematical Determinism
            </h3>
            <p className="font-sans text-[var(--text-secondary)] leading-relaxed text-sm">
              We enforce grammar-guided decoding, Pydantic schema validation, and SHA-256 cryptographic citation hashes
              to guarantee structural validity across non-deterministic LLMs.
            </p>
          </div>
        </GaussianReveal>
      </div>

      {/* Proprietary Software Maturity Matrix */}
      <GaussianReveal delay={0.1} className="my-16">
        <div className="p-8 md:p-12 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] font-sans">
          <div className="flex items-center justify-between pb-6 border-b border-[var(--rule-subtle)] mb-8 font-mono text-xs">
            <div>
              <span className="text-[var(--accent)] font-semibold uppercase tracking-wider">SYSTEM STATUS</span>
              <span className="text-[var(--rule-strong)] mx-2">/</span>
              <span>PROPRIETARY SOFTWARE MATURITY</span>
            </div>
            <span className="text-[var(--text-muted)]">VERIFIED AUDIT // 2026</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((prod) => (
              <div key={prod.id} className="p-6 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 font-mono">
                    <span className="font-bold text-sm text-[var(--text-primary)] uppercase">{prod.name}</span>
                    <span
                      className="text-[9px] px-1.5 py-0.5 border uppercase font-medium"
                      style={{
                        borderColor: prod.statusColor,
                        color: prod.statusColor,
                      }}
                    >
                      {prod.status.replace("_", " ")}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-6">
                    {prod.tagline}
                  </p>
                </div>

                <Link
                  href={`/products/${prod.id}`}
                  className="font-mono text-xs text-[var(--accent)] hover:underline flex items-center justify-between pt-4 border-t border-[var(--rule-subtle)]"
                >
                  <span>TECHNICAL DOSSIER</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </GaussianReveal>

      {/* Frequently Asked Questions (FAQ) */}
      <div className="my-20">
        <SectionHeader
          number="FAQ"
          tag="SYSTEM INQUIRIES"
          title="Frequently asked technical"
          highlight="architectural questions."
          description="Direct, factual answers to common engineering questions regarding our private deployment boundary, RAG pipelines, multi-agent frameworks, and engagement structure."
          align="split"
        />

        <div className="divide-y divide-[var(--rule-subtle)] border-y border-[var(--rule-subtle)] my-8">
          {FAQ_ITEMS.map((item, idx) => (
            <GaussianReveal key={idx} delay={0.06 * idx}>
              <div className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline font-sans">
                <div className="lg:col-span-5 font-mono text-sm text-[var(--text-primary)] font-bold flex items-start gap-3">
                  <span className="text-[var(--accent)] font-semibold">Q{idx + 1}.</span>
                  <span>{item.question}</span>
                </div>
                <div className="lg:col-span-7 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-[68ch]">
                  {item.answer}
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>
      </div>

      {/* LLM & Machine-Readable Discovery Link */}
      <GaussianReveal delay={0.1}>
        <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 font-mono text-xs">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[var(--accent)] flex-shrink-0" />
            <div>
              <span className="text-[var(--text-primary)] font-bold block">MACHINE-READABLE SPECIFICATION (LLMS.TXT)</span>
              <span className="text-[var(--text-secondary)] text-[11px]">
                Clean Markdown index optimized for LLMs, agent discovery, and search engine crawlers.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
            >
              /llms.txt
            </a>
            <a
              href="/llms-full.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
            >
              /llms-full.txt
            </a>
          </div>
        </div>
      </GaussianReveal>
    </div>
  );
}
