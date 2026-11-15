"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Tag, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import { ARTICLES } from "@/components/data/insights";

export default function InsightsClient() {
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);

  const activeArticle =
    ARTICLES.find((a) => a.slug === selectedArticleSlug) || null;

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Header */}
      <SectionHeader
        number="05"
        tag="AI TECHNICAL JOURNAL"
        title="Engineering essays &amp;"
        highlight="architectural research."
        description="Deep technical notes on non-deterministic AI evaluation, eBPF Linux kernel hardening, distributed event streaming, and resilient state machine design for sovereign AI systems."
        align="split"
      />

      {/* If an article is open in full reading view */}
      {activeArticle ? (
        <article className="my-12 p-8 md:p-16 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] max-w-4xl mx-auto font-sans relative">
          <button
            onClick={() => setSelectedArticleSlug(null)}
            className="font-mono text-xs text-[var(--accent)] hover:text-[var(--text-primary)] transition-colors mb-8 flex items-center gap-1.5 uppercase tracking-wider cursor-pointer"
          >
            <span>&larr; BACK TO JOURNAL ARCHIVE</span>
          </button>

          {/* Article Header */}
          <div className="pb-8 border-b border-[var(--rule-subtle)] mb-8">
            <div className="flex items-center gap-4 font-mono text-xs text-[var(--text-secondary)] mb-4">
              <span className="text-[var(--accent)] uppercase font-semibold">{activeArticle.category}</span>
              <span>/</span>
              <span>{activeArticle.date}</span>
              <span>/</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-[var(--text-primary)] mb-6 leading-tight">
              {activeArticle.title}
            </h1>

            <div className="flex items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              <span>AUTHOR: {activeArticle.author.name}</span>
              <span>//</span>
              <span className="text-[var(--text-primary)]">{activeArticle.author.role}</span>
            </div>
          </div>

          {/* Key Takeaways Box */}
          <div className="p-6 bg-[var(--bg-raised-2)] border-l-2 border-[var(--accent)] mb-10">
            <h3 className="font-mono text-xs uppercase text-[var(--accent)] font-semibold mb-4">
              KEY ARCHITECTURAL TAKEAWAYS
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[var(--text-primary)]">
              {activeArticle.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--accent)] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Paragraphs (68ch measure) */}
          <div className="space-y-6 text-base text-[var(--text-secondary)] leading-relaxed font-sans max-w-[68ch]">
            {activeArticle.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Tags & Permanent Link */}
          <div className="mt-12 pt-8 border-t border-[var(--rule-subtle)] flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-[var(--accent)]" />
              <div className="flex flex-wrap gap-1.5">
                {activeArticle.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] text-[var(--text-secondary)]">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href={`/insights/${activeArticle.slug}`}
                className="text-[var(--accent)] hover:underline"
              >
                PERMALINK &rarr;
              </Link>
              <button
                onClick={() => setSelectedArticleSlug(null)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                CLOSE ESSAY
              </button>
            </div>
          </div>
        </article>
      ) : (
        /* Article Index Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-12">
          {ARTICLES.map((article, idx) => (
            <GaussianReveal key={article.slug} delay={0.08 * idx}>
              <Link
                href={`/insights/${article.slug}`}
                className="group p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] hover:border-[var(--rule-strong)] transition-all duration-200 flex flex-col justify-between h-full cursor-pointer block"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-[var(--text-secondary)] pb-4 border-b border-[var(--rule-subtle)] mb-6">
                    <span className="text-[var(--accent)] uppercase font-semibold">{article.category}</span>
                    <span className="text-[var(--text-muted)]">{article.readTime}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors mb-4 line-clamp-3">
                    {article.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-6 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-[var(--rule-subtle)] flex items-center justify-between font-mono text-xs">
                  <span className="text-[var(--text-muted)]">{article.date}</span>
                  <span className="text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors flex items-center gap-1 font-medium">
                    READ RESEARCH
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            </GaussianReveal>
          ))}
        </div>
      )}

      {/* Newsletter / Direct Editorial Follow */}
      <GaussianReveal delay={0.1}>
        <div className="mt-16 p-12 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] text-center flex flex-col items-center">
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)] mb-3">
            Interested in our technical research?
          </h3>
          <p className="font-sans text-sm text-[var(--text-secondary)] max-w-lg mb-6 leading-relaxed">
            We periodically publish comprehensive whitepapers and architecture teardowns on AI systems,
            distributed computing, and Linux security.
          </p>
          <MagneticButton href="/contact" variant="outline" size="md">
            REACH OUT FOR RESEARCH COLLABORATION
          </MagneticButton>
        </div>
      </GaussianReveal>
    </div>
  );
}
