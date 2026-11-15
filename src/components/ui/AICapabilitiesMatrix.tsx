"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain,
  Database,
  Server,
  Workflow,
  Sparkles,
  Search,
  Zap,
  Cpu,
  ArrowUpRight,
  CheckCircle2,
  Terminal,
  Layers,
  Shield,
} from "lucide-react";

export interface AICapability {
  id: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  architectureHighlights: string[];
  techStack: string[];
  benchmark: { label: string; value: string };
  codeSnippet: string;
  icon: any;
}

export const AI_CAPABILITIES_DATA: AICapability[] = [
  {
    id: "custom-llm",
    number: "01",
    title: "Custom LLM Application Engineering",
    tagline: "Deterministic systems built on non-deterministic models.",
    summary:
      "We design enterprise-grade LLM applications with strict output schema validation, prompt caching, stateful conversation trees, and domain-tuned guardrails that eliminate hallucinations.",
    architectureHighlights: [
      "Grammar-guided decoding enforcing 100% syntactically valid JSON schemas",
      "Dynamic prompt compression reducing context window token costs by up to 40%",
      "Multi-turn state machines with automated context compaction and session persistence",
    ],
    techStack: ["Python", "FastAPI", "Outlines", "Pydantic", "LangGraph", "Docker"],
    benchmark: { label: "Schema Conformance", value: "100.0%" },
    codeSnippet: `@app.post("/v1/reason")
async def generate_response(prompt: ReasoningPrompt) -> ValidatedSchema:
    schema_regex = build_grammar_fsm(ValidatedSchema)
    response = await vllm_engine.generate(
        prompt.query,
        sampling_params=SamplingParams(logits_processors=[schema_regex])
    )
    return ValidatedSchema.model_validate_json(response.text)`,
    icon: Brain,
  },
  {
    id: "enterprise-rag",
    number: "02",
    title: "Retrieval-Augmented Generation (RAG)",
    tagline: "Verifiable precision over millions of enterprise documents.",
    summary:
      "Hierarchical hybrid retrieval architectures combining dense vector representations with BM25 lexical keyword search, cross-encoder reranking, and cryptographic source citation hashing.",
    architectureHighlights: [
      "Atomic table chunking preserving multi-tier tabular headers and numerical formulas",
      "Reciprocal Rank Fusion (RRF) combining dense semantic vectors and lexical token inverted indices",
      "Cryptographic citation hashing linking every generated token directly to page and line offsets",
    ],
    techStack: ["Qdrant", "Milvus", "bge-large-en", "vLLM", "FlashAttention-3", "PostgreSQL"],
    benchmark: { label: "Retrieval Recall", value: "99.4%" },
    codeSnippet: `async def hybrid_retrieve(query: str, top_k: int = 5) -> List[DocumentChunk]:
    dense_vec = await embed_dense(query)
    sparse_vec = compute_bm25_tokens(query)
    candidates = await qdrant.query_points_fusion(
        dense=dense_vec, sparse=sparse_vec, rrf_k=60, limit=40
    )
    return cross_encoder_rerank(query, candidates)[:top_k]`,
    icon: Database,
  },
  {
    id: "private-deployment",
    number: "03",
    title: "Private & On-Premise LLM Deployment",
    tagline: "Zero third-party data egress. 100% sovereign compute.",
    summary:
      "Turnkey deployment of open-weight foundation models (Llama 3.3, DeepSeek-R1, Mistral) on bare-metal GPU servers or dedicated private VPC enclaves with air-gapped security compliance.",
    architectureHighlights: [
      "Host-level kernel hardening (CIS benchmarks, eBPF syscall monitoring, unprivileged namespaces locked)",
      "Zero network egress beyond the private VPC boundary with strict security group isolation",
      "Local weight encryption at rest and in GPU memory using secure hardware enclaves",
    ],
    techStack: ["Kubernetes", "Linux Kernel", "eBPF", "Triton", "NVIDIA H100", "WireGuard"],
    benchmark: { label: "Data Egress", value: "0.00% Sovereign" },
    codeSnippet: `# Linux Kernel Sysctl Enclave Hardening
sysctl -w kernel.unprivileged_userns_clone=0
sysctl -w net.ipv4.conf.all.rp_filter=1
sysctl -w kernel.modules_disabled=1
# WireGuard Encrypted Model Weight Replication
wg set wg0 peer $ENCLAVE_PUBKEY allowed-ips 10.100.0.0/24`,
    icon: Server,
  },
  {
    id: "multi-agent-swarms",
    number: "04",
    title: "Autonomous Agents & Multi-Agent Swarms",
    tagline: "Durable state machines coordinating distributed worker swarms.",
    summary:
      "Enterprise multi-agent orchestrators with append-only event ledgers, ephemeral sandboxed code execution, algorithmic consensus protocols, and human-in-the-loop sign-off gates.",
    architectureHighlights: [
      "Zero-loss state persistence: Every thought, parameter mutation, and tool call is checkpointed in Redis/PostgreSQL",
      "Isolated container sandboxes with strict CPU, RAM, and network egress limits for tool execution",
      "Consensus protocols requiring peer validator agents to sign off on destructive side effects",
    ],
    techStack: ["Temporal", "Go", "TypeScript", "Redis", "Docker", "PostgreSQL"],
    benchmark: { label: "State Recovery", value: "100% Zero-Loss" },
    codeSnippet: `// Durable Agent State Machine Transition
workflow.ExecuteActivity(ctx, RunSandboxedToolActivity, toolParams)
  .Get(ctx, &toolResult);
if (toolResult.RequiresConsensus) {
    workflow.Await(ctx, func() bool { return validatorApproved; });
}`,
    icon: Workflow,
  },
  {
    id: "model-fine-tuning",
    number: "05",
    title: "Fine-Tuning & Model Optimization",
    tagline: "Domain-specific intelligence tailored to proprietary datasets.",
    summary:
      "Parameter-Efficient Fine-Tuning (PEFT, LoRA/QLoRA), Direct Preference Optimization (DPO), and Reinforcement Learning from Human/AI Feedback (RLHF/RLAIF) to master proprietary enterprise workflows.",
    architectureHighlights: [
      "QLoRA 4-bit quantized backpropagation reducing GPU memory requirements by 70%",
      "Automated synthetic dataset generation with multi-perspective quality filtering",
      "Continuous regression benchmark testing against established gold-standard evaluation suites",
    ],
    techStack: ["PyTorch", "Hugging Face", "DeepSpeed", "Axolotl", "TRL", "Weights & Biases"],
    benchmark: { label: "Domain Accuracy Lift", value: "+38.4%" },
    codeSnippet: `lora_config = LoraConfig(
    r=64, lora_alpha=128,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    lora_dropout=0.05, bias="none", task_type="CAUSAL_LM"
)
model = get_peft_model(base_model, lora_config)
dpo_trainer.train()`,
    icon: Sparkles,
  },
  {
    id: "vector-databases",
    number: "06",
    title: "Vector Databases & Semantic Search",
    tagline: "Sub-millisecond similarity search across billion-scale vectors.",
    summary:
      "Production vector database infrastructure engineering. Cluster sharding, HNSW index optimization, scalar and payload filtering, and dynamic multi-tenant partitioning for enterprise datasets.",
    architectureHighlights: [
      "Distributed HNSW graph quantization (Product Quantization & Scalar Quantization) for 4x memory savings",
      "Tenant-isolated collection sharding ensuring strict multi-tenant customer data separation",
      "Real-time vector indexing with sub-100ms commit latencies and zero search disruption",
    ],
    techStack: ["Qdrant", "Milvus", "pgvector", "Rust", "C++", "Docker"],
    benchmark: { label: "Vector Search P95", value: "<12ms" },
    codeSnippet: `client.create_collection(
    collection_name="enterprise_knowledge",
    vectors_config=VectorParams(size=1024, distance=Distance.COSINE),
    quantization_config=ScalarQuantization(
        scalar=ScalarQuantizationConfig(type=ScalarType.INT8, quantile=0.99)
    )
)`,
    icon: Search,
  },
  {
    id: "inference-optimization",
    number: "07",
    title: "Inference Optimization & GPU Runtimes",
    tagline: "Maximized token throughput per watt and per dollar.",
    summary:
      "Cutting-edge model serving runtimes utilizing vLLM, TensorRT-LLM, continuous batching, FP8 KV-caches, and speculative decoding to unlock maximum throughput with ultra-low latency.",
    architectureHighlights: [
      "Continuous dynamic batching interleaving concurrent requests to eliminate idle GPU compute cores",
      "FP8 and INT4 weight quantization preserving perplexity within 0.5% of FP16 baselines",
      "Dynamic auto-scaling down to zero during off-peak hours to slash operational cloud costs",
    ],
    techStack: ["vLLM", "TensorRT-LLM", "CUDA", "Triton", "Prometheus", "Grafana"],
    benchmark: { label: "Throughput Boost", value: "4.2x Faster" },
    codeSnippet: `engine_args = AsyncEngineArgs(
    model="meta-llama/Llama-3.3-70B-Instruct",
    tensor_parallel_size=4,
    gpu_memory_utilization=0.92,
    enable_speculative_decoding=True,
    kv_cache_dtype="fp8"
)`,
    icon: Zap,
  },
  {
    id: "ai-automation",
    number: "08",
    title: "AI Integrations & Workflow Automation",
    tagline: "Intelligent autonomous pipelines embedded into core operations.",
    summary:
      "Bridging frontier AI models with enterprise backends: ERPs, CRMs, internal APIs, Slack, and cloud storage. Engineered for deterministic error handling and auditable compliance.",
    architectureHighlights: [
      "Event-driven webhook triggers executing distributed microservice pipelines with automated retries",
      "Bidirectional synchronization with Salesforce, SAP, Jira, GitHub, and custom SQL databases",
      "Full cryptographic audit trails tracking every AI decision and API payload mutation",
    ],
    techStack: ["Kafka", "RabbitMQ", "Go", "Python", "GraphQL", "PostgreSQL"],
    benchmark: { label: "Workflow Reliability", value: "99.98%" },
    codeSnippet: `async def handle_event(event: WebhookPayload):
    ctx = await verify_signature_and_auth(event)
    async with db.transaction():
        result = await agent_orchestrator.dispatch(event.payload)
        await audit_ledger.record(ctx.id, result.sha256_proof)
    return {"status": "dispatched", "ref": result.id}`,
    icon: Cpu,
  },
];

export default function AICapabilitiesMatrix() {
  const [selectedId, setSelectedId] = useState<string>("custom-llm");

  const activeCapability =
    AI_CAPABILITIES_DATA.find((c) => c.id === selectedId) || AI_CAPABILITIES_DATA[0];
  const Icon = activeCapability.icon;

  return (
    <div className="w-full my-12">
      {/* Capability Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-8">
        {AI_CAPABILITIES_DATA.map((cap) => {
          const isSelected = cap.id === selectedId;
          const CapIcon = cap.icon;
          return (
            <button
              key={cap.id}
              onClick={() => setSelectedId(cap.id)}
              className={`p-3.5 border transition-all duration-200 text-left font-mono relative cursor-pointer ${
                isSelected
                  ? "bg-[#141424] border-[#8B5CF6] text-white shadow-[0_0_20px_rgba(139,92,246,0.25)]"
                  : "bg-[#0b0b12] border-white/10 text-[#9494A8] hover:border-white/25 hover:text-white"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-[#8B5CF6]">{cap.number}</span>
                <CapIcon className={`w-3.5 h-3.5 ${isSelected ? "text-[#06B6D4]" : "text-[#9494A8]"}`} />
              </div>
              <div className="text-[11px] font-bold font-display uppercase tracking-tight line-clamp-2 leading-tight">
                {cap.title}
              </div>

              {isSelected && (
                <motion.div
                  layoutId="activeCapTab"
                  className="h-0.5 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] absolute bottom-0 left-0 right-0"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Capability Deep-Dive Interactive Dossier */}
      <div className="p-8 md:p-12 bg-[#0e0e18] border border-white/10 relative overflow-hidden font-sans">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-8 border-b border-white/10 gap-6">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs text-[#8B5CF6] uppercase mb-2">
              <span className="font-bold">CAPABILITY // {activeCapability.number}</span>
              <span className="text-white/20">|</span>
              <span className="text-[#06B6D4] font-medium">{activeCapability.benchmark.label}: {activeCapability.benchmark.value}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-white mb-2">
              {activeCapability.title}
            </h3>
            <p className="font-mono text-xs sm:text-sm text-[#06B6D4] italic">
              &ldquo;{activeCapability.tagline}&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="px-6 py-3 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-mono text-xs uppercase tracking-wider font-semibold transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] flex items-center gap-2"
            >
              <span>DISCUSS {activeCapability.number} INITIATIVE</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Narrative & Technical Implementation Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-8">
          {/* Left Column: Summary & Architectural Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#9494A8] mb-3">
                ENGINEERING OVERVIEW
              </h4>
              <p className="text-sm sm:text-base text-[#F1F1F5] leading-relaxed">
                {activeCapability.summary}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-[#9494A8] mb-3">
                ARCHITECTURAL SPECIFICATIONS
              </h4>
              <div className="space-y-3">
                {activeCapability.architectureHighlights.map((highlight, hIdx) => (
                  <div key={hIdx} className="p-3.5 bg-[#090910] border border-white/5 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-[#9494A8] leading-relaxed font-sans">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="pt-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#9494A8] block mb-2">
                DEPLOYED RUNTIMES &amp; FRAMEWORKS
              </span>
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {activeCapability.techStack.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-[#141422] border border-white/10 text-white">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Code & Production Architecture Terminal */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="p-4 bg-[#06060a] border border-white/10 flex-1 flex flex-col font-mono text-xs">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[10px] text-[#9494A8]">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#06B6D4]" />
                  <span className="text-white font-bold">ARCHITECTURE_IMPLEMENTATION.PY</span>
                </div>
                <span className="text-[#8B5CF6]">TYPE-SAFE RUNTIME</span>
              </div>

              <pre className="p-4 bg-[#0a0a10] border border-white/5 text-[#9494A8] text-xs leading-relaxed overflow-x-auto flex-1 font-mono">
                <code>{activeCapability.codeSnippet}</code>
              </pre>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-[#9494A8]">
                <span>VALIDATION: COMPILED</span>
                <span className="text-[#10B981]">BENCHMARK: {activeCapability.benchmark.label} ({activeCapability.benchmark.value})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
