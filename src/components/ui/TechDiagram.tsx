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
    <div className={`p-6 md:p-8 bg-[#111111] border border-white/10 relative overflow-hidden font-mono ${className}`}>
      {/* Background scanline subtle accent */}
      <div className="absolute inset-0 bg-grid-dense opacity-30 pointer-events-none" />

      {/* Schematic Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-3 relative z-10">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[#E53935] block mb-1">
            ARCHITECTURAL SPECIFICATION
          </span>
          <h4 className="text-sm md:text-base font-bold text-white tracking-wide">
            {title || current.name}
          </h4>
        </div>

        <div className="flex items-center gap-2 text-[10px] text-[#929292]">
          <span className="w-2 h-2 rounded-full bg-[#E53935] animate-pulse" />
          <span>LIVE ARCHITECTURE SCHEMATIC</span>
        </div>
      </div>

      {/* Interactive Process Flow Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8 relative z-10">
        {current.nodes.map((node, idx) => {
          const Icon = node.icon;
          const isSelected = activeStep === idx;
          return (
            <motion.div
              key={node.id}
              onClick={() => setActiveStep(idx)}
              className={`p-4 cursor-pointer transition-all duration-200 border ${
                isSelected
                  ? "bg-[#171717] border-[#E53935] shadow-[0_0_20px_rgba(229,57,53,0.18)]"
                  : "bg-[#0d0d0d] border-white/5 hover:border-white/20"
              }`}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center justify-between mb-3">
                <Icon
                  className={`w-4 h-4 ${
                    isSelected ? "text-[#E53935]" : "text-[#929292]"
                  }`}
                />
                <span className="text-[9px] text-[#929292]">
                  0{idx + 1}/04
                </span>
              </div>
              <div className="text-xs font-bold text-white mb-1">{node.label}</div>
              <div className="text-[11px] text-[#E53935] mb-2">{node.sub}</div>
              <p className="text-[11px] text-[#929292] font-sans leading-relaxed line-clamp-2">
                {node.detail}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Expanded Active Node Detail Box */}
      <div className="p-4 bg-[#171717] border-l-2 border-[#E53935] border-y border-r border-white/5 relative z-10 mb-6">
        <div className="flex items-center gap-2 text-xs text-white font-bold mb-1">
          <span>ACTIVE NODE: {current.nodes[activeStep].label}</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#E53935]" />
          <span className="text-[#929292] font-normal font-sans">
            {current.nodes[activeStep].sub}
          </span>
        </div>
        <p className="text-xs text-[#929292] font-sans leading-relaxed">
          {current.nodes[activeStep].detail}
        </p>
      </div>

      {/* Live Telemetry Bar */}
      <div className="flex items-center justify-between text-[10px] text-[#929292] border-t border-white/10 pt-4 relative z-10">
        <span className="text-white/60">{current.telemetry}</span>
        <span className="hidden sm:inline text-[#E53935]">STATE: VALIDATED</span>
      </div>
    </div>
  );
}
