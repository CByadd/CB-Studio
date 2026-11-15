export interface CapabilityDetail {
  id: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  businessProblems: string[];
  engineeringSolutions: string[];
  techStack: string[];
  exampleApplications: string[];
  architectureOverview: string;
}

export const CAPABILITIES: CapabilityDetail[] = [
  {
    id: "ai-llm",
    number: "01",
    title: "AI & LLM Engineering",
    tagline: "Deterministic systems built on non-deterministic intelligence.",
    summary:
      "We design and deploy resilient enterprise AI architectures: high-throughput retrieval augmented generation (RAG), autonomous multi-agent swarms, customized parameter-efficient fine-tuning (PEFT/LoRA), and private on-premise inference infrastructure with strict latency and security boundaries.",
    businessProblems: [
      "Hallucinations and unpredictable outputs contaminating enterprise workflows",
      "High latency and ballooning inference costs from generic cloud API calls",
      "Confidential IP and sensitive customer data exposed to third-party model providers",
      "Difficulty maintaining deterministic audit trails for AI decision-making",
    ],
    engineeringSolutions: [
      "Hierarchical hybrid search RAG with dynamic re-ranking & dense vector embeddings",
      "Self-hosted quantized model inference engines (vLLM, TensorRT-LLM, Ollama)",
      "Multi-agent consensus protocols with stateful orchestration & guardrail validators",
      "Domain-specific model distillation, PEFT/LoRA fine-tuning and evaluation pipelines",
    ],
    techStack: [
      "Python",
      "PyTorch",
      "vLLM",
      "TensorRT-LLM",
      "Qdrant",
      "Milvus",
      "LangGraph",
      "Llama 3.3",
      "DeepSeek-R1",
      "Hugging Face",
    ],
    exampleApplications: [
      "Enterprise internal knowledge reasoning agent spanning millions of documents",
      "Automated financial contract auditing & regulatory compliance extraction",
      "Autonomous triage and self-healing triage agents for site reliability engineering",
      "High-precision code refactoring and migration engines for legacy enterprise codebases",
    ],
    architectureOverview:
      "Vector embeddings pipeline feeding semantic chunk caches, query transformation rewrites, hybrid dense/sparse retrieval with cross-encoder re-ranking, and verified structured JSON schema enforcement at the model output layer.",
  },
  {
    id: "cloud-devops",
    number: "02",
    title: "Cloud & DevOps Engineering",
    tagline: "Resilient infrastructure as immutable, automated code.",
    summary:
      "We architect high-availability cloud platforms, zero-downtime deployment pipelines, distributed Kubernetes clusters, and observability fabrics that scale effortlessly while eliminating architectural bloat and runaway cloud spend.",
    businessProblems: [
      "Fragile manual deployments prone to human error and unexpected outages",
      "Unoptimized multi-cloud bills with untracked resource leaks and idle instances",
      "Fragmented logging and metrics making root-cause diagnosis slow and painful",
      "Monolithic deployment bottlenecks preventing teams from shipping with velocity",
    ],
    engineeringSolutions: [
      "Declarative Infrastructure as Code (IaC) with Terraform, OpenTofu and AWS CDK",
      "Automated GitOps pipelines utilizing ArgoCD, Helm, and GitHub Actions",
      "Container orchestration across bare-metal and managed Kubernetes (EKS, GKE)",
      "Comprehensive telemetry mesh using OpenTelemetry, Prometheus, Grafana, and Loki",
    ],
    techStack: [
      "AWS",
      "Google Cloud",
      "Kubernetes",
      "Docker",
      "Terraform",
      "OpenTofu",
      "ArgoCD",
      "Ansible",
      "Prometheus",
      "Grafana",
      "Linux",
    ],
    exampleApplications: [
      "Multi-region failover Kubernetes architecture supporting 50k+ req/sec",
      "Continuous delivery pipeline with automated canary analysis and instant rollback",
      "Automated infrastructure spin-up for isolated ephemeral staging environments",
      "Cost-optimized hybrid cloud migration moving compute to reserved bare-metal clusters",
    ],
    architectureOverview:
      "Multi-tier VPC topology with strict security group isolation, transit gateways, automated horizontal and vertical pod autoscaling, distributed object storage replication, and centralized telemetry visualization.",
  },
  {
    id: "cybersecurity",
    number: "03",
    title: "Cybersecurity & Infrastructure Security",
    tagline: "Zero-trust defenses hardened from kernel to edge.",
    summary:
      "We engineer defense-in-depth security architectures: automated kernel-level Linux hardening, eBPF continuous runtime security monitoring, network perimeter isolation, cryptographic key management, and rigorous vulnerability assessments.",
    businessProblems: [
      "Vulnerabilities in application dependencies and base container images",
      "Excessive privileges and lateral movement risks within private networks",
      "Compliance exposure across SOC2 Type II, ISO 27001, and HIPAA mandates",
      "Blind spots in live production workloads before, during, and after intrusion attempts",
    ],
    engineeringSolutions: [
      "Host security hardening (CIS Benchmarks, AppArmor, SELinux, auditd)",
      "Continuous container runtime threat detection via eBPF probes (Tetragon, Falco)",
      "Automated secret rotation and zero-trust identity federation with HashiCorp Vault",
      "Network micro-segmentation with WireGuard tunnels and mutual TLS (mTLS)",
    ],
    techStack: [
      "Linux Kernel",
      "eBPF",
      "Falco",
      "HashiCorp Vault",
      "WireGuard",
      "Trivy",
      "AppArmor",
      "SELinux",
      "Wazuh",
      "OpenSSL",
    ],
    exampleApplications: [
      "Hardened Linux bastion gateway with short-lived SSH certificates and MFA enforcement",
      "Zero-trust API service mesh with automated mutual TLS and token revocation",
      "Automated DevSecOps security scanning integrated into pull request pipelines",
      "Cryptographic tamper-evident audit logging for sensitive financial transactions",
    ],
    architectureOverview:
      "Layered defense model enforcing least-privilege IAM, automated image signing with Sigstore/Cosign, kernel-level eBPF syscall filtering, and immutable off-site encrypted audit logs.",
  },
  {
    id: "software",
    number: "04",
    title: "Software Engineering",
    tagline: "High-performance distributed systems engineered for permanence.",
    summary:
      "We construct modern full-stack web applications, mission-critical backend APIs, and distributed event-driven data pipelines. Engineered with clean modular architecture, rigorous type safety, and uncompromising throughput.",
    businessProblems: [
      "Technical debt from hastily built prototypes slowing down product iteration",
      "Sluggish user interfaces degrading user conversion and product credibility",
      "Backend database bottlenecks under unexpected traffic spikes",
      "Inconsistent API contracts causing frontend-backend integration failures",
    ],
    engineeringSolutions: [
      "Domain-Driven Design (DDD) with clean hexagonal / onion architecture patterns",
      "High-throughput asynchronous backends utilizing Go, Rust, Node.js, and Python",
      "Event-driven messaging and real-time streaming architectures (Kafka, RabbitMQ, Redis)",
      "Full-stack web applications built on Next.js, React, TypeScript, and modern CSS",
    ],
    techStack: [
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Go",
      "Rust",
      "PostgreSQL",
      "Redis",
      "GraphQL",
      "gRPC",
      "Tailwind CSS",
    ],
    exampleApplications: [
      "High-concurrency data streaming analytics dashboard with sub-100ms updates",
      "Enterprise multi-tenant SaaS platform with granular role-based access control",
      "Decoupled headless commerce engine integrating real-time inventory systems",
      "Distributed workflow execution engine processing millions of daily jobs",
    ],
    architectureOverview:
      "Micro-modular monorepo structure with strict type-sharing across client and server, connection-pooled PostgreSQL with read replicas, distributed Redis caching, and edge-cached CDN assets.",
  },
  {
    id: "interactive-3d",
    number: "05",
    title: "Interactive & 3D Engineering",
    tagline: "Immersive spatial computing and simulation built for the web.",
    summary:
      "We build interactive 3D simulations, real-time spatial digital twins, and immersive web experiences using WebGL, WebGPU, Three.js, Unity, and Blender. Delivering silky 60fps performance on any device.",
    businessProblems: [
      "Inability to visualize complex physical products, data structures, or spaces online",
      "Clunky, slow 3D rendering causing mobile devices to crash or throttle",
      "Disconnect between industrial CAD engineering models and consumer web interfaces",
      "Generic, forgettable digital branding failing to leave an impression",
    ],
    engineeringSolutions: [
      "Optimized 3D asset pipelines: polygon decimation, Draco compression, and PBR texturing",
      "Custom GLSL / TSL vertex and fragment shaders for physics-based rendering",
      "Spatial audio, camera physics, and raycast interaction mechanics",
      "Unity & Blender technical modeling and simulation asset conversion",
    ],
    techStack: [
      "Three.js",
      "WebGL / WebGPU",
      "GLSL",
      "Blender",
      "Unity",
      "React Three Fiber",
      "Draco",
      "GLTF / GLB",
      "Web Audio API",
    ],
    exampleApplications: [
      "Real-time 3D architectural digital twin monitoring IoT sensor telemetry",
      "Interactive procedural hardware configurator with high-fidelity material rendering",
      "Gamified 3D data visualization mapping global network topologies",
      "Spatial browser experience for luxury automotive & industrial machinery showcase",
    ],
    architectureOverview:
      "Chunked asset streaming with LOD (Level of Detail) meshes, custom deferred lighting shaders, instanced mesh rendering for thousands of dynamic nodes, and frame-budgeted RAF loops.",
  },
];
