"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Binary,
  Filter,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Play,
  Terminal,
} from "lucide-react";

export default function AIArchitectureVisualizer() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isRunningSimulation, setIsRunningSimulation] = useState<boolean>(false);
  const [simulationLogs, setSimulationLogs] = useState<{ time: string; msg: string }[]>([]);

  const stages = [
    {
      id: "ingestion",
      stepNumber: "01",
      name: "Multimodal Ingestion & Chunking",
      sub: "PDF / Markdown / Code / Audio",
      icon: FileText,
      telemetry: "CHUNK SIZE: 512 TOKENS // OVERLAP: 64 // ATOMIC TABLES",
      description:
        "Enterprise source documents are segmented with neural layout analysis. Tabular headers and code boundaries are preserved as atomic chunk units with parent-child context trees.",
      specifications: [
        "Unstructured document segmentation with neural layout analysis",
        "Deterministic atomic table chunking with parent-child context linking",
        "Metadata tagging: source URI, cryptographic SHA-256 hash, section offsets",
      ],
    },
    {
      id: "embedding",
      stepNumber: "02",
      name: "Dense & Sparse Vectorization",
      sub: "bge-large-en + BM25 Lexical",
      icon: Binary,
      telemetry: "DIMENSIONS: 1024D // INDEX: HNSW GRAPH // INT8 QUANTIZATION",
      description:
        "Dual-pipeline representation generating dense semantic embeddings alongside BM25 sparse inverted-index token weights to capture both high-level concepts and exact serial numbers.",
      specifications: [
        "Dual-pipeline encoding: Dense semantic vector (1024-dim) + Sparse lexical weights",
        "Qdrant distributed vector collection with in-memory payload filtering",
        "Hardware-accelerated embedding inference via NVIDIA TensorRT-LLM",
      ],
    },
    {
      id: "retrieval",
      stepNumber: "03",
      name: "Hybrid Retrieval & Reranking",
      sub: "Reciprocal Rank Fusion (RRF)",
      icon: Filter,
      telemetry: "RECALL RATE: 99.4% // TOP-K: 40 -> 5 // RERANK LATENCY: 24MS",
      description:
        "Parallel dense vector similarity search and sparse inverted-index lookup merged via Reciprocal Rank Fusion (RRF). Cross-encoder model scores top candidates to discard hallucination noise.",
      specifications: [
        "Hybrid fusion weighting: 0.65 dense semantic + 0.35 exact lexical token match",
        "Cross-encoder deep self-attention re-ranking isolating the top 5 highest-relevance contexts",
        "Dynamic score threshold filtering discarding hallucination-inducing noise",
      ],
    },
    {
      id: "inference",
      stepNumber: "04",
      name: "Private GPU Cluster Inference",
      sub: "vLLM / Continuous Batching",
      icon: Cpu,
      telemetry: "CLUSTER: 8x H100 SXM5 // KV-CACHE: PAGED_ATTN // THROUGHPUT: 1,840 T/S",
      description:
        "Verified context and system guardrails execute in private sovereign foundation models on high-throughput vLLM runtimes with FlashAttention-3 and speculative decoding.",
      specifications: [
        "PagedAttention memory management eliminating fragmented GPU VRAM allocation",
        "Speculative decoding pairing small draft models for 2.8x faster token generation",
        "Zero egress to third-party public cloud APIs; 100% on-premise data enclave",
      ],
    },
    {
      id: "validation",
      stepNumber: "05",
      name: "Grammar Validation & Citation",
      sub: "Pydantic Schema + Hash Proof",
      icon: ShieldCheck,
      telemetry: "SCHEMA CONFORMANCE: 100% // CITATION VERIFICATION: CRYPTOGRAPHIC",
      description:
        "Output tokens are strictly constrained by grammar-guided finite state automata. Every factual assertion is tagged with a cryptographic hash pointing to exact document offsets.",
      specifications: [
        "Outlines / JSON schema grammar enforcement at the token logit-bias level",
        "Cryptographic source hash verification linking each fact to original document bytes",
        "Zero-trust safety classifier verifying absence of prompt injections and data leaks",
      ],
    },
  ];

  const runSimulation = () => {
    if (isRunningSimulation) return;
    setIsRunningSimulation(true);
    setSimulationLogs([]);
    setActiveStep(0);

    const logMessages = [
      { time: "00:00.012", msg: "INGESTION: Ingested 48-page technical specification PDF. Generated 142 semantic atomic chunks." },
      { time: "00:00.030", msg: "VECTORIZATION: Encoded 142 chunks into 1024-dim dense vectors + BM25 sparse index in Qdrant (18ms)." },
      { time: "00:00.054", msg: "HYBRID RETRIEVAL: Query 'thermal threshold' -> RRF Top-5 chunks extracted (24ms)." },
      { time: "00:00.116", msg: "GPU INFERENCE: vLLM continuous batching on NVIDIA H100 cluster. Tokens generated at 1,840 t/s (62ms)." },
      { time: "00:00.128", msg: "VALIDATION: Grammar JSON schema verified. Cryptographic citation tagged to spec_v4.pdf#L182-L210 (12ms)." },
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < stages.length) {
        setActiveStep(current);
        const nextLog = logMessages[current];
        setSimulationLogs((prev) => [...prev, nextLog]);
        current++;
      } else {
        clearInterval(interval);
        setIsRunningSimulation(false);
      }
    }, 1100);
  };

  const currentStage = stages[activeStep];

  return (
    <div className="w-full bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] p-6 md:p-10 font-mono relative overflow-hidden">
      {/* Corner Registration Marks */}
      <div className="registration-corner-tl" />
      <div className="registration-corner-tr" />
      <div className="registration-corner-bl" />
      <div className="registration-corner-br" />

      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-[var(--rule-subtle)] gap-4 relative z-10">
        <div>
          <div className="flex items-center gap-2 text-xs text-[var(--accent)] uppercase font-bold tracking-[0.1em] mb-1">
            <span className="w-1.5 h-1.5 bg-[var(--accent)]" />
            <span>FIG. 02 // ENTERPRISE AI PIPELINE SPECIFICATION</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
            End-to-End Enterprise RAG &amp; Inference Pipeline
          </h3>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={runSimulation}
            disabled={isRunningSimulation}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2 border transition-colors duration-150 cursor-pointer ${
              isRunningSimulation
                ? "bg-[var(--bg-raised-2)] text-[var(--text-secondary)] border-[var(--rule-subtle)] cursor-not-allowed"
                : "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-[var(--btn-primary-bg)] hover:opacity-90"
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isRunningSimulation ? "EXECUTING PACKET..." : "SIMULATE LIVE PIPELINE"}</span>
          </button>
        </div>
      </div>

      {/* Five Stages on a Single Connecting Rule */}
      <div className="relative my-8 z-10">
        {/* The Single Continuous Horizontal Rule */}
        <div className="hidden lg:block absolute top-[28px] left-[5%] right-[5%] h-px bg-[var(--rule-strong)] z-0" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 relative z-10">
          {stages.map((stage, idx) => {
            const isSelected = activeStep === idx;
            const isCompleted = activeStep > idx;
            return (
              <div
                key={stage.id}
                onClick={() => {
                  if (!isRunningSimulation) setActiveStep(idx);
                }}
                className={`p-4 border transition-colors duration-150 cursor-pointer relative ${
                  isSelected
                    ? "bg-[var(--bg-raised-2)] border-[var(--accent)] text-[var(--text-primary)]"
                    : isCompleted
                    ? "bg-[var(--bg-raised-1)] border-[var(--rule-strong)] text-[var(--text-primary)]"
                    : "bg-[var(--bg-page)] border-[var(--rule-subtle)] text-[var(--text-secondary)] hover:border-[var(--rule-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {/* Node Indicator */}
                <div className="flex items-center justify-between mb-3 text-[10px]">
                  <span className="font-bold">STAGE {stage.stepNumber}</span>
                  <span
                    className={`w-2 h-2 ${
                      isSelected
                        ? "bg-[var(--accent)]"
                        : isCompleted
                        ? "bg-[var(--text-primary)]"
                        : "bg-[var(--bg-raised-3)]"
                    }`}
                  />
                </div>

                <div className="text-xs font-bold font-display uppercase tracking-tight mb-1 line-clamp-1">
                  {stage.name}
                </div>
                <div className="text-[10px] text-[var(--text-secondary)] truncate">
                  {stage.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Expanded Stage Detailed Blueprint */}
      <div className="p-6 md:p-8 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] relative z-10 mb-6 font-sans">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b border-[var(--rule-subtle)] gap-2 mb-6 font-mono">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase px-2 py-0.5 border border-[var(--accent)] text-[var(--accent)] bg-[var(--accent-tint)]">
              STAGE {currentStage.stepNumber} ARCHITECTURE
            </span>
            <h4 className="text-base sm:text-lg font-bold text-[var(--text-primary)] font-display">
              {currentStage.name}
            </h4>
          </div>

          <div className="text-[11px] text-[var(--text-secondary)] tabular-nums">
            {currentStage.telemetry}
          </div>
        </div>

        <p className="text-sm text-[var(--text-primary)] leading-[1.55] max-w-[68ch] mb-6">
          {currentStage.description}
        </p>

        {/* Technical Architectural Specifications */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {currentStage.specifications.map((spec, sIdx) => (
            <div key={sIdx} className="p-3 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] flex items-start gap-2.5">
              <span className="font-mono text-xs text-[var(--accent)] mt-0.5">0{sIdx + 1}</span>
              <span className="text-xs text-[var(--text-secondary)] leading-relaxed font-sans">{spec}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Live Simulation Terminal Console with Timestamp Columns */}
      <div className="bg-[var(--code-bg)] border border-[var(--code-border)] relative z-10">
        <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--bg-raised-1)] border-b border-[var(--rule-subtle)] text-[10px] text-[var(--text-secondary)]">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span className="text-[var(--text-primary)] font-bold">PIPELINE EXECUTION TELEMETRY</span>
          </div>
          <span className="text-[var(--status-active)] font-bold">STATUS: OPERATIONAL</span>
        </div>

        <div className="p-4 space-y-1 text-xs text-[var(--text-secondary)] min-h-[88px] font-mono leading-[1.6]">
          {simulationLogs.length === 0 ? (
            <div className="text-[var(--text-tertiary)] italic py-2">
              &gt; Click &quot;SIMULATE LIVE PIPELINE&quot; above to trace an interactive query execution across all 5 stages.
            </div>
          ) : (
            simulationLogs.map((log, lIdx) => (
              <motion.div
                key={lIdx}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-start gap-3"
              >
                <span className="text-[var(--accent)] tabular-nums">{log.time}</span>
                <span className="text-[var(--rule-strong)]">|</span>
                <span className="text-[var(--text-primary)]">{log.msg}</span>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
