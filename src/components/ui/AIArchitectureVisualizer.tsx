"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Binary,
  Database,
  Search,
  Filter,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Play,
  RotateCcw,
  ArrowRight,
  Layers,
  Terminal,
} from "lucide-react";

export default function AIArchitectureVisualizer() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isRunningSimulation, setIsRunningSimulation] = useState<boolean>(false);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);

  const stages = [
    {
      id: "ingestion",
      stepNumber: "01",
      name: "Multimodal Ingestion & Chunking",
      sub: "PDF / Markdown / Code / Audio",
      icon: FileText,
      color: "#8B5CF6",
      telemetry: "CHUNK SIZE: 512 TOKENS // OVERLAP: 64 // TABLE BOUNDARIES PRESERVED",
      description:
        "Raw enterprise documents are parsed into structured Markdown with strict preservation of hierarchy, table borders, and code blocks. Semantic boundary chunking prevents fragmented context.",
      specifications: [
        "Unstructured document segmentation with neural layout analysis",
        "Deterministic atomic table chunking with parent-child context linking",
        "Metadata tagging: source URI, cryptographic SHA-256 hash, section headers",
      ],
    },
    {
      id: "embedding",
      stepNumber: "02",
      name: "Dense & Sparse Vectorization",
      sub: "bge-large-en + BM25 Lexical",
      icon: Binary,
      color: "#8B5CF6",
      telemetry: "DIMENSIONS: 1024D // INDEX: HNSW GRAPH // QUANTIZATION: INT8",
      description:
        "Every chunk is vectorized using multi-vector dense embedding models while concurrently generating BM25 sparse lexical tokens to capture both conceptual semantics and exact component IDs.",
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
      color: "#06B6D4",
      telemetry: "RECALL RATE: 99.4% // TOP-K: 40 -> 5 // RERANK LATENCY: 24MS",
      description:
        "The user query triggers parallel dense vector similarity search and sparse inverted-index lookup. Results are merged via Reciprocal Rank Fusion (RRF) and scored by a cross-encoder model.",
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
      color: "#06B6D4",
      telemetry: "CLUSTER: 8x H100 SXM5 // KV-CACHE: PAGED_ATTN // THROUGHPUT: 1,840 T/S",
      description:
        "The verified context and system guardrails are injected into private on-premise foundation models running on high-throughput vLLM runtimes with FlashAttention-3 and speculative decoding.",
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
      color: "#10B981",
      telemetry: "SCHEMA CONFORMANCE: 100% // CITATION VERIFICATION: CRYPTOGRAPHIC",
      description:
        "Output tokens are strictly constrained by grammar-guided finite state automata to ensure valid JSON schema adherence. Every factual assertion is tagged with an exact source offset citation.",
      specifications: [
        "Outlines / JSON schema grammar enforcement at the token logit-bias level",
        "Cryptographic source hash verification linking each fact to original document bytes",
        "Zero-trust safety classifier verifying absence of prompt injections and data leaks",
      ],
    },
  ];

  // Automated Simulation Runner
  const runSimulation = () => {
    if (isRunningSimulation) return;
    setIsRunningSimulation(true);
    setSimulationLogs([]);
    setActiveStep(0);

    const logMessages = [
      "[01 // INGESTION]: Ingested 48-page technical specification PDF. Generated 142 semantic atomic chunks.",
      "[02 // VECTORIZATION]: Encoded 142 chunks into 1024-dimensional dense vectors + BM25 sparse index in Qdrant (18ms).",
      "[03 // HYBRID RETRIEVAL]: Query 'What is the maximum thermal dissipation threshold?' -> RRF Top-5 chunks extracted (24ms).",
      "[04 // GPU INFERENCE]: vLLM continuous batching dispatched to NVIDIA H100 cluster. Tokens generated at 1,840 t/s (62ms).",
      "[05 // VALIDATION]: Grammar-guided JSON validated. Cryptographic citation tagged to spec_v4.pdf#L182-L210 (12ms).",
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < stages.length) {
        setActiveStep(current);
        setSimulationLogs((prev) => [...prev, logMessages[current]]);
        current++;
      } else {
        clearInterval(interval);
        setIsRunningSimulation(false);
      }
    }, 1200);
  };

  const currentStage = stages[activeStep];

  return (
    <div className="w-full bg-[#0a0a10] border border-white/10 p-6 md:p-10 font-mono relative overflow-hidden">
      {/* Background ambient grid */}
      <div className="absolute inset-0 bg-grid-dense opacity-25 pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-white/10 gap-4 relative z-10">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#8B5CF6] uppercase font-bold tracking-widest mb-1">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
            <span>ENTERPRISE AI ARCHITECTURE EXPLORER</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-white">
            End-to-End Enterprise RAG &amp; Inference Pipeline
          </h3>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={runSimulation}
            disabled={isRunningSimulation}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-2 border transition-all cursor-pointer ${
              isRunningSimulation
                ? "bg-[#171722] text-[#9494A8] border-white/10 cursor-not-allowed"
                : "bg-[#8B5CF6] hover:bg-[#7C3AED] text-white border-[#8B5CF6] shadow-[0_0_20px_rgba(139,92,246,0.3)]"
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isRunningSimulation ? "EXECUTING PACKET..." : "SIMULATE LIVE PIPELINE"}</span>
          </button>
        </div>
      </div>

      {/* Stage Nodes Flow Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 my-8 relative z-10">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          const isSelected = activeStep === idx;
          return (
            <motion.div
              key={stage.id}
              onClick={() => {
                if (!isRunningSimulation) setActiveStep(idx);
              }}
              whileHover={{ y: -2 }}
              className={`p-4 border transition-all duration-200 cursor-pointer relative ${
                isSelected
                  ? "bg-[#141422] border-[#8B5CF6] shadow-[0_0_25px_rgba(139,92,246,0.25)]"
                  : "bg-[#0d0d14] border-white/10 hover:border-white/20"
              }`}
            >
              {/* Top Step Number & Icon */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] text-[#9494A8] font-bold">
                  STAGE {stage.stepNumber}
                </span>
                <Icon
                  className="w-4 h-4 transition-colors"
                  style={{ color: isSelected ? stage.color : "#9494A8" }}
                />
              </div>

              {/* Title & Sub */}
              <div className="text-xs font-bold text-white mb-1 leading-tight line-clamp-1">
                {stage.name}
              </div>
              <div className="text-[10px] text-[#06B6D4] truncate mb-3">{stage.sub}</div>

              {/* Active Step Indicator Pill */}
              {isSelected && (
                <motion.div
                  layoutId="activePipelineStep"
                  className="h-1 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] absolute bottom-0 left-0 right-0"
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Expanded Stage Detailed Blueprint */}
      <div className="p-6 md:p-8 bg-[#0f0f18] border border-white/10 relative z-10 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b border-white/10 gap-2 mb-6">
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-bold uppercase px-2.5 py-1 border"
              style={{
                borderColor: currentStage.color,
                color: currentStage.color,
                backgroundColor: "rgba(139, 92, 246, 0.08)",
              }}
            >
              STAGE {currentStage.stepNumber} SPECIFICATION
            </span>
            <h4 className="text-base sm:text-lg font-bold text-white font-display">
              {currentStage.name}
            </h4>
          </div>

          <div className="font-mono text-[11px] text-[#06B6D4]">
            {currentStage.telemetry}
          </div>
        </div>

        <p className="font-sans text-sm text-[#F1F1F5] leading-relaxed mb-6">
          {currentStage.description}
        </p>

        {/* Technical Architectural Specifications */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {currentStage.specifications.map((spec, sIdx) => (
            <div key={sIdx} className="p-3 bg-[#09090e] border border-white/5 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] flex-shrink-0 mt-0.5" />
              <span className="text-xs text-[#9494A8] font-sans leading-relaxed">{spec}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Live Simulation Terminal Console */}
      <div className="p-4 bg-[#06060a] border border-white/10 relative z-10">
        <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/10 text-[10px] text-[#9494A8]">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span className="text-white font-bold">PIPELINE EXECUTION TELEMETRY</span>
          </div>
          <span className="text-[#10B981]">SYSTEM STATUS: NOMINAL</span>
        </div>

        <div className="space-y-1.5 text-xs text-[#9494A8] min-h-[72px]">
          {simulationLogs.length === 0 ? (
            <div className="text-[#5E5E72] italic py-2">
              &gt; Click &quot;SIMULATE LIVE PIPELINE&quot; above to trace an interactive query execution through all 5 neural processing stages.
            </div>
          ) : (
            simulationLogs.map((log, lIdx) => (
              <motion.div
                key={lIdx}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="font-mono text-xs flex items-start gap-2 text-[#06B6D4]"
              >
                <span className="text-[#8B5CF6]">&gt;</span>
                <span>{log}</span>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
