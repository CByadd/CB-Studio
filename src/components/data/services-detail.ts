export interface ServiceDetail {
  slug: string;
  title: string;
  subtitle: string;
  disciplineNumber: string;
  metaTitle: string;
  metaDescription: string;
  overview: string;
  architecturalPillars: {
    title: string;
    description: string;
    specification: string;
  }[];
  deliverables: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  schematicType: "rag" | "mesh" | "security" | "stream" | "spatial";
  relatedProjects: string[];
}

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  "ai-llm-engineering": {
    slug: "ai-llm-engineering",
    title: "AI & LLM Application Engineering",
    subtitle: "Deterministic systems built on foundation models with zero hallucination tolerance.",
    disciplineNumber: "01",
    metaTitle: "AI & LLM Application Engineering Services — CB STUDIO",
    metaDescription:
      "Enterprise custom LLM engineering: grammar-guided decoding, structured Pydantic schema enforcement, prompt context compaction, and sovereign model inference.",
    overview:
      "We design enterprise-grade LLM applications with strict output schema validation, prompt caching, stateful conversation trees, and domain-tuned guardrails. Rather than relying on fragile prompt engineering, we build compiler-like reliability into foundation model workflows.",
    architecturalPillars: [
      {
        title: "Grammar-Guided Decoding & Logits Processors",
        description:
          "We constrain model generation at the token-probability level using finite-state machine (FSM) grammar engines. Every completion is guaranteed to conform to strict JSON schemas.",
        specification: "100% syntactically valid JSON output guaranteed with Outlines and vLLM logit processors.",
      },
      {
        title: "Dynamic Prompt & Context Compaction",
        description:
          "Algorithmic prompt compression that strips redundant tokens, preserves semantic anchors, and reduces context window overhead by up to 40%.",
        specification: "Token overhead reduced by 40% with zero needle-in-a-haystack recall loss.",
      },
      {
        title: "Stateful Conversation DAGs",
        description:
          "Multi-turn conversation trees with automated context compaction, session persistence in Redis, and zero state drift across long-horizon dialogues.",
        specification: "Durable state storage with automated checkpointing and replay debugging.",
      },
    ],
    deliverables: [
      "Custom production LLM backend with REST and streaming gRPC endpoints",
      "Grammar-constrained schema validation engine with Pydantic integration",
      "Automated evaluation harness with statistical regression benchmark suites",
      "Full containerized Docker & Helm deployment manifests",
    ],
    metrics: [
      { label: "Schema Conformance", value: "100.0%" },
      { label: "P95 Token Latency", value: "<140ms" },
      { label: "Context Window Efficiency", value: "+40%" },
    ],
    techStack: ["Python", "FastAPI", "Outlines", "Pydantic", "vLLM", "Docker", "PyTorch"],
    schematicType: "rag",
    relatedProjects: ["aegis-rag-system", "cb-automate-engine"],
  },
  "rag-development": {
    slug: "rag-development",
    title: "Enterprise Retrieval-Augmented Generation (RAG)",
    subtitle: "Verifiable precision and cryptographic source citations over millions of enterprise documents.",
    disciplineNumber: "02",
    metaTitle: "Enterprise RAG Development & Semantic Search Architecture — CB STUDIO",
    metaDescription:
      "Production-grade hybrid RAG development: dense vector embeddings, BM25 lexical keyword matching, reciprocal rank fusion (RRF), and cryptographic citation hashing.",
    overview:
      "We engineer production hybrid RAG pipelines designed to eliminate hallucinations across complex technical domains. By combining dense semantic embeddings with lexical inverted indices and cross-encoder rerankers, our architectures achieve 99.4% retrieval recall.",
    architecturalPillars: [
      {
        title: "Atomic Table & Schematic Chunking",
        description:
          "Standard chunking breaks tabular data and formulas. We preserve multi-tier table headers, numerical columns, and parent-child document hierarchies as atomic indexing units.",
        specification: "Preserves complex nested tables and engineering CAD metadata without structural loss.",
      },
      {
        title: "Reciprocal Rank Fusion (RRF)",
        description:
          "Parallel dense vector search (bge-large-en, 1024D) and sparse lexical token matching merged through rank fusion algorithms to capture both abstract semantic intent and exact serial numbers.",
        specification: "RRF k=60 fusion ranking paired with cross-encoder re-ranking pipelines.",
      },
      {
        title: "Cryptographic Citation Hashing",
        description:
          "Every generated token links directly to exact line offsets, page numbers, and timestamped source files with verified SHA-256 integrity hashes.",
        specification: "Mathematically verifiable source provenance with zero hallucinated references.",
      },
    ],
    deliverables: [
      "End-to-end multi-modal ingestion pipeline for PDFs, CAD, Word, and Markdown",
      "Distributed Qdrant or Milvus vector cluster deployment with HNSW indexing",
      "Cross-encoder reranking microservice with sub-25ms latency",
      "Citation tracking interface with cryptographic verification proofs",
    ],
    metrics: [
      { label: "Retrieval Recall", value: "99.4%" },
      { label: "P95 Retrieval Latency", value: "<180ms" },
      { label: "Indexed Document Scale", value: "10M+ Chunks" },
    ],
    techStack: ["Qdrant", "Milvus", "bge-large-en", "vLLM", "FlashAttention-3", "PostgreSQL"],
    schematicType: "rag",
    relatedProjects: ["aegis-rag-system"],
  },
  "ai-agents": {
    slug: "ai-agents",
    title: "Autonomous Agents & Multi-Agent Swarms",
    subtitle: "Durable state machines coordinating distributed worker swarms with zero state loss.",
    disciplineNumber: "03",
    metaTitle: "Autonomous Multi-Agent Swarm Engineering — CB STUDIO",
    metaDescription:
      "Enterprise autonomous agent orchestration: durable event-driven state machines, ephemeral microVM code sandboxes, and algorithmic consensus protocols.",
    overview:
      "We build resilient multi-agent coordination frameworks where autonomous agents execute complex multi-step workflows. Unlike fragile prompt chains, our systems employ append-only event ledgers, durable execution checkpointing, and isolated microVM sandboxes.",
    architecturalPillars: [
      {
        title: "Zero-Loss State Persistence",
        description:
          "Every agent thought, parameter mutation, and tool invocation is checkpointed in Redis and PostgreSQL. If a container or network crashes, the workflow resumes with 100% zero-loss.",
        specification: "Temporal-backed event sourcing guaranteeing transactional execution consistency.",
      },
      {
        title: "Ephemeral MicroVM Sandboxes",
        description:
          "Worker agents execute bash commands, SQL queries, and Python code inside isolated microVM containers with hardware-enforced CPU, RAM, and network egress limits.",
        specification: "Strict microVM isolation with locked network egress and automated resource quotas.",
      },
      {
        title: "Algorithmic Consensus & Human Gates",
        description:
          "Destructive or mission-critical operations require secondary peer validator consensus or explicit human-in-the-loop approvals before state commits.",
        specification: "Multi-agent quorum protocol preventing unvetted side effects.",
      },
    ],
    deliverables: [
      "Durable agent orchestration engine with Temporal / Redis state persistence",
      "Secure microVM code and tool execution sandbox environment",
      "Visual trace inspector with OpenTelemetry-compliant execution logging",
      "Interactive human-in-the-loop sign-off control plane",
    ],
    metrics: [
      { label: "Execution Reliability", value: "99.98%" },
      { label: "State Recovery", value: "100% Zero-Loss" },
      { label: "Concurrent Worker Tasks", value: "10k+ Tasks" },
    ],
    techStack: ["Temporal", "Go", "TypeScript", "Redis", "Docker", "PostgreSQL"],
    schematicType: "stream",
    relatedProjects: ["cb-automate-engine", "event-stream-fabric"],
  },
  "cloud-devops": {
    slug: "cloud-devops",
    title: "Cloud & Bare-Metal GPU DevOps",
    subtitle: "High-performance GPU cluster orchestration and automated model serving pipelines.",
    disciplineNumber: "04",
    metaTitle: "Cloud & Bare-Metal GPU DevOps Engineering — CB STUDIO",
    metaDescription:
      "Bare-metal Kubernetes GPU orchestration, fractional compute pooling, vLLM / TensorRT-LLM runtimes, and continuous model serving.",
    overview:
      "Enterprise AI requires robust compute infrastructure. We architect bare-metal Kubernetes clusters and private cloud environments optimized for continuous LLM serving, fractional GPU allocation, automated model quantization, and real-time observability.",
    architecturalPillars: [
      {
        title: "Bare-Metal Kubernetes GPU Clustering",
        description:
          "Custom Kubernetes configurations with NVIDIA GPU Operator, automated CUDA driver lifecycle management, and NUMA node topology alignment.",
        specification: "Maximizes PCIe bandwidth and direct GPU-to-GPU NVLink throughput.",
      },
      {
        title: "Continuous Dynamic Batching & Runtimes",
        description:
          "vLLM and TensorRT-LLM runtimes with PagedAttention and speculative decoding, eliminating idle GPU compute cores and delivering 4.2x higher throughput.",
        specification: "FP8 and INT4 quantization maintaining perplexity within 0.5% of FP16 baselines.",
      },
      {
        title: "Scale-to-Zero Cost Control",
        description:
          "Automated dynamic scaling that spins down idle GPU instances during off-peak windows, slashing infrastructure expenditure by up to 58%.",
        specification: "Sub-1.4s cold start latency with pre-cached model weight weights in NVMe storage.",
      },
    ],
    deliverables: [
      "Production bare-metal or cloud Kubernetes cluster with GPU scheduling",
      "vLLM / TensorRT-LLM serving gateway with OpenAI-compatible API endpoints",
      "Prometheus & Grafana telemetry dashboards tracking VRAM and token throughput",
      "Automated CI/CD GitOps deployment pipelines for fine-tuned weights",
    ],
    metrics: [
      { label: "Token Throughput Boost", value: "4.2x Faster" },
      { label: "GPU Idle Cost Savings", value: "-58%" },
      { label: "Cold Start Latency", value: "<1.4s" },
    ],
    techStack: ["Kubernetes", "CUDA", "vLLM", "TensorRT-LLM", "Prometheus", "Grafana", "Linux"],
    schematicType: "mesh",
    relatedProjects: ["k8s-mesh-hardening"],
  },
  "cybersecurity": {
    slug: "cybersecurity",
    title: "Cybersecurity & Kernel Hardening",
    subtitle: "Zero-trust model enclaves, Linux sysctl hardening, and eBPF runtime threat detection.",
    disciplineNumber: "05",
    metaTitle: "AI Cybersecurity & Linux Kernel Hardening — CB STUDIO",
    metaDescription:
      "Linux kernel hardening, eBPF continuous runtime attack monitoring, zero-trust network policies, and air-gapped model weight protection.",
    overview:
      "We enforce defense-in-depth from host kernel parameters to token-level RBAC. By deploying non-invasive eBPF instrumentation and air-gapped network policies, we protect proprietary model weights and sensitive training corpora against exfiltration.",
    architecturalPillars: [
      {
        title: "Linux Kernel Hardening & CIS Baselines",
        description:
          "Host-level sysctl optimization, removal of unprivileged user namespaces, and strict AppArmor / SELinux containment profiles.",
        specification: "Disables unprivileged namespace clones and enforces strict reverse path filtering.",
      },
      {
        title: "eBPF Runtime Syscall Interception",
        description:
          "Continuous kernel-space threat detection using eBPF kprobes and Linux Security Modules (LSM). Detects and blocks container escapes and suspicious network egress.",
        specification: "Real-time threat detection with zero measurable latency overhead on GPU workloads.",
      },
      {
        title: "Air-Gapped Sovereign Boundaries",
        description:
          "Private VPC enclaves with locked security groups, encrypted NVMe model weight storage, and WireGuard peer-to-peer attestation.",
        specification: "Zero egress beyond authenticated private network boundaries.",
      },
    ],
    deliverables: [
      "Automated Linux kernel sysctl hardening scripts compliant with CIS benchmarks",
      "eBPF runtime security daemon configured with custom Falco / Tetragon rules",
      "Network isolation policies with WireGuard peer-to-peer encrypted mesh",
      "Automated vulnerability and container supply-chain scanning pipeline",
    ],
    metrics: [
      { label: "Unauthorized Egress", value: "0.00% Zero-Leak" },
      { label: "eBPF Monitoring Overhead", value: "<0.5% CPU" },
      { label: "Compliance Benchmark", value: "CIS Level 2" },
    ],
    techStack: ["Linux Kernel", "eBPF", "Cilium", "WireGuard", "AppArmor", "Falco"],
    schematicType: "security",
    relatedProjects: ["k8s-mesh-hardening", "kernel-ebpf-monitor"],
  },
  "software-engineering": {
    slug: "software-engineering",
    title: "High-Concurrency Software Architecture",
    subtitle: "Resilient microservices, streaming event fabrics, and low-latency distributed backends.",
    disciplineNumber: "06",
    metaTitle: "High-Concurrency Software Architecture Services — CB STUDIO",
    metaDescription:
      "High-throughput Go, Rust, and Python backends paired with Kafka and Redis for zero-loss agent state transitions and sub-50ms ingestion.",
    overview:
      "AI pipelines require rock-solid software foundations. We engineer high-throughput backend services in Go and Rust that ingest multimodal data streams, coordinate distributed workers, and maintain strict transactional data integrity under extreme load.",
    architecturalPillars: [
      {
        title: "Low-Latency Distributed Microservices",
        description:
          "Idiomatic Go and Rust microservices utilizing asynchronous event loops, memory arenas, and zero-copy buffers for ultra-low latency.",
        specification: "Sub-50ms ingestion latencies under sustained concurrent traffic.",
      },
      {
        title: "Event-Driven Streaming Fabrics",
        description:
          "Distributed Kafka and RabbitMQ message architectures with exactly-once delivery semantics, automated consumer partitioning, and dead-letter queue recovery.",
        specification: "Idempotent message processing preventing duplicate task execution.",
      },
      {
        title: "Cryptographic Audit Ledgers",
        description:
          "Append-only immutable event streams recording every AI inference input, intermediate tool mutation, and final system output with cryptographic SHA-256 proofs.",
        specification: "Tamper-evident audit logging for regulatory compliance.",
      },
    ],
    deliverables: [
      "Production Go / Rust microservice architecture with gRPC and REST interfaces",
      "Distributed Kafka event streaming topology with schema registry validation",
      "PostgreSQL & Redis caching cluster with connection pooling and read replicas",
      "Automated integration and end-to-end load testing test suites",
    ],
    metrics: [
      { label: "P99 Ingestion Latency", value: "<42ms" },
      { label: "Event Delivery Guarantee", value: "Exactly-Once" },
      { label: "Sustained Concurrency", value: "50k+ Req/Sec" },
    ],
    techStack: ["Go", "Rust", "Python", "Kafka", "Redis", "PostgreSQL", "gRPC"],
    schematicType: "stream",
    relatedProjects: ["event-stream-fabric"],
  },
  "3d-interactive": {
    slug: "3d-interactive",
    title: "Interactive 3D & Spatial Computing",
    subtitle: "Hardware-accelerated WebGL telemetry, network simulations, and spatial digital twins.",
    disciplineNumber: "07",
    metaTitle: "Interactive 3D & WebGL Spatial Computing Engineering — CB STUDIO",
    metaDescription:
      "WebGL and Three.js hardware-accelerated spatial telemetry, network visualizations, and real-time simulations running at locked 60 FPS.",
    overview:
      "We bridge complex AI systems and intuitive human comprehension through spatial 3D computing. Our WebGL and Three.js simulations render thousands of real-time AI agents, data topologies, and IoT telemetry streams at solid 60 FPS without taxing client devices.",
    architecturalPillars: [
      {
        title: "GPU Shader & Instanced Mesh Optimization",
        description:
          "Custom GLSL vertex and fragment shaders paired with hardware instanced geometry, allowing hundreds of thousands of active nodes with minimal draw calls.",
        specification: "Solid 60 FPS across desktop and mobile devices with zero frame drops.",
      },
      {
        title: "Real-Time Telemetry Data Topologies",
        description:
          "Live WebSocket streaming updating 3D node coordinates, connection weights, and data velocity in real time for industrial and network monitoring.",
        specification: "Sub-50ms visualization lag from backend event generation to canvas render.",
      },
      {
        title: "Responsive Architectural Integration",
        description:
          "Seamless integration into standard web viewports with adaptive canvas resolution scaling, device pixel ratio optimization, and graceful WebGL fallbacks.",
        specification: "Pure hardware acceleration with zero CPU blocking on main thread operations.",
      },
    ],
    deliverables: [
      "Custom WebGL / Three.js 3D canvas component with procedural shader animations",
      "Real-time WebSocket streaming telemetry integration layer",
      "Adaptive performance engine with dynamic level-of-detail (LOD) scaling",
      "Accessible fallback states and prefers-reduced-motion compliance",
    ],
    metrics: [
      { label: "Target Render Frame Rate", value: "60.0 FPS" },
      { label: "Instanced Node Capacity", value: "250,000+ Nodes" },
      { label: "Draw Call Overhead", value: "<12 Calls" },
    ],
    techStack: ["Three.js", "WebGL", "WebGPU", "GLSL Shaders", "React Three Fiber", "TypeScript"],
    schematicType: "spatial",
    relatedProjects: ["spatial-telemetry-twin"],
  },
};
