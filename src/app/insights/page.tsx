"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock, Tag, ChevronRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";
import { ARTICLES, Article } from "@/components/data/insights";

export default function InsightsPage() {
  const [selectedArticleSlug, setSelectedArticleSlug] = useState<string | null>(null);

  const activeArticle =
    ARTICLES.find((a) => a.slug === selectedArticleSlug) || null;

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
      {/* Header */}
      <SectionHeader
        number="05"
        tag="TECHNICAL JOURNAL"
        title="Engineering essays &amp;"
        highlight="architectural research."
        description="Deep technical notes on non-deterministic AI evaluation, eBPF Linux kernel hardening, distributed event streaming, and resilient state machine design."
        align="split"
      />

      {/* If an article is open in full reading view */}
      {activeArticle ? (
        <article className="my-12 p-8 md:p-16 bg-[#111111] border border-white/10 max-w-4xl mx-auto font-sans relative">
          <button
            onClick={() => setSelectedArticleSlug(null)}
            className="font-mono text-xs text-[#E53935] hover:text-white transition-colors mb-8 flex items-center gap-1.5 uppercase tracking-wider"
          >
            <span>&larr; BACK TO JOURNAL ARCHIVE</span>
          </button>

          {/* Article Header */}
          <div className="pb-8 border-b border-white/10 mb-8">
            <div className="flex items-center gap-4 font-mono text-xs text-[#929292] mb-4">
              <span className="text-[#E53935] uppercase">{activeArticle.category}</span>
              <span>/</span>
              <span>{activeArticle.date}</span>
              <span>/</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-white mb-6 leading-tight">
              {activeArticle.title}
            </h1>

            <div className="flex items-center gap-3 font-mono text-xs text-[#929292]">
              <span className="w-2 h-2 rounded-full bg-[#E53935]" />
              <span>AUTHOR: {activeArticle.author.name}</span>
              <span>//</span>
              <span className="text-white">{activeArticle.author.role}</span>
            </div>
          </div>

          {/* Key Takeaways Box */}
          <div className="p-6 bg-[#171717] border-l-2 border-[#E53935] mb-10">
            <h3 className="font-mono text-xs uppercase text-[#E53935] font-bold mb-4">
              KEY ARCHITECTURAL TAKEAWAYS
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#F4F4F4]">
              {activeArticle.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E53935] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Paragraphs */}
          <div className="space-y-6 text-base text-[#d1d1d1] leading-relaxed font-sans">
            {activeArticle.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Tags & Return */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-[#E53935]" />
              <div className="flex flex-wrap gap-1.5">
                {activeArticle.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-[#171717] text-[#929292]">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedArticleSlug(null)}
              className="text-white hover:text-[#E53935] transition-colors"
            >
              CLOSE ESSAY
            </button>
          </div>
        </article>
      ) : (
        /* Article Index Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-12">
          {ARTICLES.map((article, idx) => (
            <GaussianReveal key={article.slug} delay={0.08 * idx}>
              <div
                onClick={() => setSelectedArticleSlug(article.slug)}
                className="group p-8 bg-[#111111] border border-white/10 hover:border-[#E53935]/50 transition-all duration-300 flex flex-col justify-between h-full cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-[#929292] pb-4 border-b border-white/10 mb-6">
                    <span className="text-[#E53935] uppercase">{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#E53935] transition-colors mb-4 line-clamp-3">
                    {article.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-[#929292] leading-relaxed mb-6 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between font-mono text-xs">
                  <span className="text-[#929292]">{article.date}</span>
                  <span className="text-white group-hover:text-[#E53935] transition-colors flex items-center gap-1 font-medium">
                    READ ESSAY
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E53935] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </GaussianReveal>
          ))}
        </div>
      )}

      {/* Newsletter / Direct Editorial Follow */}
      <div className="mt-16 p-12 bg-[#111111] border border-white/10 text-center flex flex-col items-center">
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white mb-3">
          Interested in our technical research?
        </h3>
        <p className="font-sans text-sm text-[#929292] max-w-lg mb-6">
          We periodically publish comprehensive whitepapers and architecture teardowns on AI systems,
          distributed computing, and Linux security.
        </p>
        <MagneticButton href="/contact" variant="outline" size="md">
          REACH OUT FOR RESEARCH COLLABORATION
        </MagneticButton>
      </div>
    </div>
  );
}
