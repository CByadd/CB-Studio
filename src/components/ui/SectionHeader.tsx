"use client";

import React from "react";
import GaussianReveal from "@/components/motion/GaussianReveal";

interface SectionHeaderProps {
  number?: string;
  tag?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center" | "split";
  className?: string;
  delay?: number;
}

export default function SectionHeader({
  number,
  tag,
  title,
  highlight,
  description,
  align = "split",
  className = "",
  delay = 0.05,
}: SectionHeaderProps) {
  return (
    <GaussianReveal delay={delay} className={`mb-12 md:mb-16 ${className}`}>
      {/* Consistent Index + Rule Lockup */}
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.1em] text-[var(--text-secondary)] mb-4">
        {number && <span className="text-[var(--accent)] font-bold">{number}</span>}
        {number && tag && <span className="text-[var(--rule-strong)]">/</span>}
        {tag && <span>{tag}</span>}
        <div className="h-px bg-[var(--rule-subtle)] flex-1 max-w-[120px]" />
      </div>

      {align === "split" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline">
          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[1.02]">
              {title}{" "}
              {highlight && <span className="text-[var(--accent)]">{highlight}</span>}
            </h2>
          </div>
          {description && (
            <div className="lg:col-span-4">
              <p className="font-sans text-sm md:text-base text-[var(--text-secondary)] leading-[1.55] max-w-[68ch]">
                {description}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className={align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] leading-[1.02] mb-4">
            {title}{" "}
            {highlight && <span className="text-[var(--accent)]">{highlight}</span>}
          </h2>

          {description && (
            <p className="font-sans text-sm md:text-base text-[var(--text-secondary)] leading-[1.55] max-w-[68ch]">
              {description}
            </p>
          )}
        </div>
      )}
    </GaussianReveal>
  );
}
