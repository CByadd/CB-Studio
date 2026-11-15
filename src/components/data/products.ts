export interface ProductSystem {
  id: string;
  name: string;
  subtitle: string;
  status: "AVAILABLE" | "ACTIVE_BETA" | "RESEARCH_LAB" | "PROTOTYPE";
  statusColor: string;
  category: string;
  tagline: string;
  overview: string;
  problemStatement: string;
  features: { title: string; description: string }[];
  architecture: {
    ingestion: string;
    processing: string;
    modelLayer: string;
    serving: string;
  };
  techStack: string[];
  metrics: { label: string; value: string }[];
  availability: string;
  demoUrl?: string;
}

export const PRODUCTS: ProductSystem[] = [
  {
    id: "cb-knowledge",
    name: "CB Knowledge",
    subtitle: "Enterprise Knowledge Intelligence",
    status: "ACTIVE_BETA",
    statusColor: "var(--status-beta)",
    category: "AI & Cognitive Systems",
    tagline: "Unify fragmented enterprise knowledge into an audited semantic reasoning engine.",
    overview:
      "CB Knowledge is an on-premise and private cloud AI intelligence system that indexes multimodal enterprise data stores—internal wikis, code repositories, PDF manuals, and Slack history—into a low-latency semantic graph with exact citation verification.",
    problemStatement:
      "Enterprise teams lose thousands of engineering hours searching through disconnected silos, while standard vector search models hallucinate and fail to provide verifiable sources for critical business procedures.",
    features: [
      {
        title: "Hierarchical Hybrid Search",
        description:
          "Combines BM25 lexical keyword matching with multi-vector dense semantic embeddings for 99.4% retrieval recall across complex technical queries.",
      },
      {
        title: "Deterministic Citations",
        description:
          "Every generated response links directly to exact line numbers, page offsets, and timestamped internal documents with cryptographic SHA-256 hashes.",
      },
      {
        title: "Role-Based Data Isolation",
        description:
          "Inherits enterprise ACLs and Active Directory groups, guaranteeing users only query and retrieve data they are authorized to access.",
      },
      {
        title: "Private Inference Boundary",
        description:
          "Runs 100% locally or inside your private VPC without exposing confidential IP or customer data to third-party public LLM APIs.",
      },
    ],
    architecture: {
      ingestion: "Streaming connectors for Confluence, GitHub, Jira, S3, Google Workspace",
      processing: "Unstructured document chunking with metadata extraction and table preservation",
      modelLayer: "Quantized Llama 3.3 70B & Qdrant vector index running on local NVIDIA H100s",
      serving: "Sub-200ms streaming gRPC & REST API with WebSocket citation callbacks",
    },
    techStack: ["Python", "FastAPI", "Qdrant", "vLLM", "Docker", "PyTorch", "Next.js"],
    metrics: [
      { label: "Retrieval Recall", value: "99.4%" },
      { label: "P95 Query Latency", value: "<180ms" },
      { label: "Data Leakage", value: "0.00%" },
    ],
    availability: "Private Beta for Selected Enterprise Teams",
  },
  {
    id: "cb-automate",
    name: "CB Automate",
    subtitle: "AI Workflow Orchestration Engine",
    status: "AVAILABLE",
    statusColor: "var(--status-active)",
    category: "Intelligent Automation",
    tagline: "Autonomous multi-agent execution with deterministic state transitions and guardrails.",
    overview:
      "CB Automate is an infrastructure-first agent orchestrator that coordinates distributed worker agents to execute multi-step engineering and business workflows with zero-loss state persistence and human-in-the-loop approvals.",
    problemStatement:
      "Most agent frameworks are fragile toy demos that drift into endless loops, fail during transient API errors, and lack deterministic rollback mechanisms when tasks fail halfway through.",
    features: [
      {
        title: "Durable Async State Machines",
        description:
          "Every step, variable mutation, and agent tool execution is checkpointed into durable storage, allowing instant pause, resume, and rollback.",
      },
      {
        title: "Sandboxed Tool Execution",
        description:
          "Agents execute bash commands, SQL queries, and Python code inside ephemeral microVM sandboxes with network egress constraints.",
      },
      {
        title: "Consensus & Verification Gates",
        description:
          "High-risk decisions require algorithmic consensus between secondary validator agents or designated human team members before execution.",
      },
      {
        title: "Real-Time Telemetry & Tracing",
        description:
          "Inspect agent reasoning trees, prompt cost matrices, and tool execution timelines with OpenTelemetry-compliant trace exports.",
      },
    ],
    architecture: {
      ingestion: "EventBridge triggers, webhook endpoints, and cron schedule runners",
      processing: "Distributed directed acyclic graph (DAG) execution engine backed by Redis",
      modelLayer: "Multi-model routing between fast reasoning models and deep verification engines",
      serving: "Interactive visual control plane and programmatic CLI with replay debugger",
    },
    techStack: ["TypeScript", "Go", "Temporal", "Redis", "Docker", "PostgreSQL", "React"],
    metrics: [
      { label: "Execution Reliability", value: "99.98%" },
      { label: "State Recovery", value: "100% Zero-Loss" },
      { label: "Max Concurrency", value: "10k+ Tasks" },
    ],
    availability: "Production Ready / Deployment Ready",
  },
  {
    id: "cb-modelops",
    name: "CB ModelOps",
    subtitle: "AI Model Deployment & Observability Platform",
    status: "ACTIVE_BETA",
    statusColor: "var(--status-production)",
    category: "Infrastructure & MLOps",
    tagline: "Ship, serve, monitor, and auto-scale open-weight LLMs on bare-metal and private cloud.",
    overview:
      "CB ModelOps is an enterprise deployment control plane for hosting open-source foundation models. It automates GPU resource pooling, continuous throughput monitoring, model quantization, and real-time hallucination scoring.",
    problemStatement:
      "Teams deploying open-weight models face massive operational overhead: manual CUDA driver troubleshooting, erratic GPU memory spikes, unpredictable cold starts, and zero visibility into response drift.",
    features: [
      {
        title: "Unified GPU Cluster Autoscaling",
        description:
          "Dynamic fractional GPU allocation and automatic instance scale-to-zero when workloads are idle, cutting infrastructure spend by up to 60%.",
      },
      {
        title: "High-Throughput Continuous Batching",
        description:
          "Built-in vLLM and TensorRT-LLM runtimes supporting PagedAttention and speculative decoding for 4x higher token throughput per watt.",
      },
      {
        title: "Automated Drift & Quality Guardrails",
        description:
          "Continuous semantic evaluation scoring incoming queries against benchmark datasets to detect model decay, toxic prompts, and prompt injection attacks.",
      },
      {
        title: "One-Click Safe Blue/Green Deploys",
        description:
          "Roll out new fine-tuned model weights with fractional traffic routing, automated regression canary testing, and instant rollback.",
      },
    ],
    architecture: {
      ingestion: "Prometheus metrics scrapers and eBPF GPU memory telemetry hooks",
      processing: "Intelligent queue prioritization and dynamic KV-cache eviction manager",
      modelLayer: "Quantized AWQ / GGUF model registry with cryptographic signature verification",
      serving: "OpenAI-compatible drop-in API gateway with per-client rate limits and token billing",
    },
    techStack: ["Kubernetes", "CUDA", "vLLM", "Prometheus", "Grafana", "Go", "Python"],
    metrics: [
      { label: "Throughput Boost", value: "4.2x Faster" },
      { label: "GPU Idle Cost Reduction", value: "-58%" },
      { label: "Cold Start Latency", value: "<1.4s" },
    ],
    availability: "Active Deployment with Enterprise Partners",
  },
  {
    id: "cb-extract",
    name: "CB Extract",
    subtitle: "Intelligent Document Processing & Parsing",
    status: "PROTOTYPE",
    statusColor: "var(--status-prototype)",
    category: "Cognitive Document Engineering",
    tagline: "Transform dense, complex technical documents into clean structured data schemas.",
    overview:
      "CB Extract is an experimental cognitive parsing pipeline engineered to ingest messy engineering schematics, financial balance sheets, multi-column research papers, and scanned legal filings, outputting mathematically verified JSON and tabular schemas.",
    problemStatement:
      "Legacy OCR software breaks on nested tables, multi-column layouts, and technical drawings, requiring tedious manual data entry that costs organizations millions annually.",
    features: [
      {
        title: "Vision-Language Spatial Parsing",
        description:
          "Leverages state-of-the-art vision-language models to perceive bounding boxes, nested hierarchies, and visual table alignments.",
      },
      {
        title: "Strict JSON Schema Guarantee",
        description:
          "Outputs are strictly constrained using Pydantic schema validation; invalid structures are rejected and automatically re-parsed.",
      },
      {
        title: "Mathematical Consistency Checks",
        description:
          "Built-in verification algorithms check tabular arithmetic (sums, subtractions, ratios) to flag document inconsistencies before ingestion.",
      },
      {
        title: "Multilingual & Low-Quality Scans",
        description:
          "Noise-resistant neural de-warping and contrast normalization handles skewed, low-resolution phone photos and aged microfiche scans.",
      },
    ],
    architecture: {
      ingestion: "Batch PDF, TIFF, PNG, and multi-page document upload queue via S3 presigned URLs",
      processing: "Visual layout segmentation and neural deskewing pre-processing pipeline",
      modelLayer: "Fine-tuned ColPali vision-retriever and OCR-free multimodal language encoders",
      serving: "Asynchronous task queue with webhook notifications and structured JSON export",
    },
    techStack: ["Python", "OpenCV", "PyTorch", "FastAPI", "RabbitMQ", "PostgreSQL"],
    metrics: [
      { label: "Table Structure Accuracy", value: "98.7%" },
      { label: "Processing Speed", value: "0.8s / Page" },
      { label: "Schema Conformance", value: "100.0%" },
    ],
    availability: "R&D Lab Prototype / Interactive Demo Available",
  },
];
