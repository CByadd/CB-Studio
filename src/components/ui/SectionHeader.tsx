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
}

export default function SectionHeader({
  number,
  tag,
  title,
  highlight,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-20 ${className}`}>
      <GaussianReveal delay={0.05}>
        {/* Editorial Eyebrow / Section Number */}
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#929292] mb-4">
          {number && <span className="text-[#E53935] font-semibold">{number}</span>}
          {number && tag && <span className="text-white/20">/</span>}
          {tag && <span className="tracking-wider">{tag}</span>}
          <div className="h-px bg-white/10 flex-1 max-w-[120px]" />
        </div>
      </GaussianReveal>

      {align === "split" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-baseline">
          <div className="lg:col-span-8">
            <GaussianReveal delay={0.12}>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
                {title}{" "}
                {highlight && <span className="text-[#E53935]">{highlight}</span>}
              </h2>
            </GaussianReveal>
          </div>
          {description && (
            <div className="lg:col-span-4">
              <GaussianReveal delay={0.2}>
                <p className="font-sans text-sm md:text-base text-[#929292] leading-relaxed">
                  {description}
                </p>
              </GaussianReveal>
            </div>
          )}
        </div>
      ) : (
        <div className={align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
          <GaussianReveal delay={0.12}>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.05] mb-4">
              {title}{" "}
              {highlight && <span className="text-[#E53935]">{highlight}</span>}
            </h2>
          </GaussianReveal>

          {description && (
            <GaussianReveal delay={0.2}>
              <p className="font-sans text-sm md:text-base text-[#929292] leading-relaxed">
                {description}
              </p>
            </GaussianReveal>
          )}
        </div>
      )}
    </div>
  );
}
