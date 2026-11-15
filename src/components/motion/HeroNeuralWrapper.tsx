"use client";

import React from "react";
import dynamic from "next/dynamic";

const HeroNeuralField = dynamic(
  () => import("./HeroNeuralField"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[380px] sm:min-h-[420px] lg:min-h-[480px] flex items-center justify-center bg-[var(--bg-raised-1)]/40 border border-[var(--rule-subtle)]">
        <div className="font-mono text-xs text-[var(--text-tertiary)] uppercase tracking-wider animate-pulse flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          <span>INITIALIZING SPATIAL NEURAL FIELD...</span>
        </div>
      </div>
    ),
  }
);

export default function HeroNeuralWrapper() {
  return <HeroNeuralField />;
}
