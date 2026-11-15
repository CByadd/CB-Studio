"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Server, Database, Shield, Cpu, Activity, ArrowRight, CheckCircle2 } from "lucide-react";

interface TechDiagramProps {
  type: "rag" | "security" | "stream" | "spatial" | "mesh";
  title?: string;
  className?: string;
}

export default function TechDiagram({ type, title, className = "" }: TechDiagramProps) {
  const [activeStep, setActiveStep] = useState<number>(0);

  const configs = {
    rag: {
      name: "HYBRID RAG RETRIEVAL & VERIFICATION PIPELINE",
      nodes: [
        {
          id: "ingest",
          label: "01 // Ingestion",
          sub: "PDF / Markdown / Code",
          detail: "Hierarchical chunking with table boundaries and parent-child context trees preserved.",
          icon: Server,
        },
        {
          id: "embed",
          label: "02 // Dense & Sparse",
          sub: "Qdrant + BM25 Lexical",
          detail: "Dual vector encoding pairing dense semantic representations with exact token indexes.",
          icon: Database,
        },
        {
          id: "rerank",
          label: "03 // Cross-Encoder",
          sub: "Top-K Dynamic Ranking",
          detail: "Deep attention re-ranking selecting top-5 relevant chunks with score thresholds.",
          icon: Cpu,
        },
        {
          id: "verify",
          label: "04 // Verified Output",
          sub: "Pydantic Schema + Hash",
          detail: "Cryptographic citation hashes linking generated response tokens back to source offsets.",
          icon: CheckCircle2,
        },
      ],
      telemetry: "STREAMING LATENCY: 142MS // RETRIEVAL RECALL: 99.4% // CHUNKS: 4.2M",
    },
    security: {
      name: "ZERO-TRUST BARE-METAL K8S & eBPF ENGINE",
      nodes: [
        {
          id: "boot",
          label: "01 // Host Baseline",
          sub: "sysctl + CIS Benchmark",
          detail: "Kernel parameters locked, unprivileged user namespaces disabled, dmesg restricted.",
          icon: Shield,
        },
        {
          id: "identity",
          label: "02 // SPIFFE / SPIRE",
          sub: "Dynamic Workload mTLS",
          detail: "Ephemeral X.509 certificates with 15-minute rotation for every container socket.",
          icon: Server,
        },
        {
          id: "ebpf",
          label: "03 // eBPF Probes",
          sub: "Kernel Hook Intercept",
          detail: "Continuous tracepoints on sys_enter_execve blocking unauthorized process spawning.",
          icon: Activity,
        },
        {
          id: "audit",
          label: "04 // Immutable Vault",
          sub: "Append-Only WORM Log",
          detail: "Tamper-proof cryptographic event ledger streamed directly to air-gapped storage.",
          icon: CheckCircle2,
        },
      ],
      telemetry: "OVERHEAD: <0.8% CPU // INTREPID PROBES: 48 // POLICIES ENFORCED: 100%",
    },
    stream: {
      name: "HIGH-THROUGHPUT DISTRIBUTED EVENT FABRIC",
      nodes: [
        {
          id: "ingress",
          label: "01 // Ingress Gateway",
          sub: "Non-blocking Go Pool",
          detail: "Asynchronous worker pool with adaptive rate-limiting and connection multiplexing.",
          icon: Server,
        },
        {
          id: "broker",
          label: "02 // Kafka Cluster",
          sub: "Partition Key Affinity",
          detail: "Ordered topic partitions with 3x replication factor and zero-loss commit logs.",
          icon: Database,
        },
        {
          id: "cache",
          label: "03 // Redis Mesh",
          sub: "In-Memory State Cache",
          detail: "Sub-millisecond state caching with sliding expiration windows and cluster sharding.",
          icon: Cpu,
        },
        {
          id: "sink",
          label: "04 // Partitioned DB",
          sub: "PostgreSQL Time-Series",
          detail: "Batch-inserted append tables partitioned by timestamp with automated retention pruning.",
          icon: CheckCircle2,
        },
      ],
      telemetry: "INGESTION: 250,000 EVENTS/SEC // END-TO-END: 38MS // LOSS: 0.000%",
    },
    spatial: {
      name: "REAL-TIME 3D SPATIAL COMPUTATION PIPELINE",
      nodes: [
        {
          id: "cad",
          label: "01 // Geometry Ingest",
          sub: "CAD / Blender Asset",
          detail: "Raw geometry converted into standardized GLTF format with Draco geometric compression.",
          icon: Server,
        },
        {
          id: "decimate",
          label: "02 // Mesh Decimation",
          sub: "-95% Polygon Budget",
          detail: "Automated topology simplification generating multi-tiered LOD (Level of Detail) meshes.",
          icon: Cpu,
        },
        {
          id: "shaders",
          label: "03 // Custom GLSL",
          sub: "GPU Vertex & Fragment",
          detail: "Physical PBR lighting and real-time volumetric heat-distribution shaders.",
          icon: Activity,
        },
        {
          id: "render",
          label: "04 // WebGL 60 FPS",
          sub: "Zero CPU Bottleneck",
          detail: "Instanced mesh buffers rendered at native display refresh rates with touch controls.",
          icon: CheckCircle2,
        },
      ],
      telemetry: "RENDER RATE: 60.0 FPS // DRAW CALLS: 14 // MEMORY: 42MB GPU VRAM",
    },
  };

  const current = type === "mesh" ? configs.security : configs[type];

  return (
    <div className={`p-6 md:p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] relative font-mono ${className}`}>
      {/* Corner Registration Marks */}
      <div className="registration-corner-tl" />
      <div className="registration-corner-tr" />
      <div className="registration-corner-bl" />
      <div className="registration-corner-br" />

      {/* Schematic Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[var(--rule-subtle)] gap-3 relative z-10">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[var(--accent)] block mb-1">
            ARCHITECTURAL SPECIFICATION
          </span>
          <h4 className="text-sm md:text-base font-bold text-[var(--text-primary)] tracking-wide font-display">
            {title || current.name}
          </h4>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-[var(--text-secondary)]">
          <span className="w-1.5 h-1.5 bg-[var(--accent)]" />
          <span>VALIDATED ARCHITECTURE</span>
        </div>
      </div>

      {/* Interactive Process Flow Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-6 relative z-10">
        {current.nodes.map((node, idx) => {
          const Icon = node.icon;
          const isSelected = activeStep === idx;
          return (
            <div
              key={node.id}
              onClick={() => setActiveStep(idx)}
              className={`p-4 cursor-pointer transition-colors duration-150 border ${
                isSelected
                  ? "bg-[var(--bg-raised-2)] border-[var(--accent)] text-[var(--text-primary)]"
                  : "bg-[var(--bg-page)] border-[var(--rule-subtle)] text-[var(--text-secondary)] hover:border-[var(--rule-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-4 h-4 ${isSelected ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"}`} />
                <span className="text-[9px] text-[var(--text-secondary)]">
                  0{idx + 1}/04
                </span>
              </div>
              <div className="text-xs font-bold text-[var(--text-primary)] mb-1 font-display">{node.label}</div>
              <div className="text-[10px] text-[var(--accent)] mb-2">{node.sub}</div>
              <p className="text-[11px] text-[var(--text-secondary)] font-sans leading-relaxed line-clamp-2">
                {node.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Expanded Active Node Detail Box */}
      <div className="p-4 bg-[var(--bg-raised-2)] border-l-2 border-[var(--accent)] border-y border-r border-[var(--rule-subtle)] relative z-10 mb-4">
        <div className="flex items-center gap-2 text-xs text-[var(--text-primary)] font-bold mb-1">
          <span>ACTIVE NODE: {current.nodes[activeStep].label}</span>
          <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" />
          <span className="text-[var(--text-secondary)] font-normal font-sans">
            {current.nodes[activeStep].sub}
          </span>
        </div>
        <p className="text-xs text-[var(--text-secondary)] font-sans leading-relaxed">
          {current.nodes[activeStep].detail}
        </p>
      </div>

      {/* Telemetry Bar */}
      <div className="flex items-center justify-between text-[10px] text-[var(--text-secondary)] border-t border-[var(--rule-subtle)] pt-3 relative z-10">
        <span className="tabular-nums">{current.telemetry}</span>
        <span className="hidden sm:inline text-[var(--accent)]">STATE: VERIFIED</span>
      </div>
    </div>
  );
}
