export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Client Engineering" | "Independent Product" | "Experimental R&D";
  discipline: "AI & LLM" | "Cloud & DevOps" | "Cybersecurity" | "Software Architecture" | "Interactive & 3D";
  year: string;
  problem: string;
  engineeringSolution: string;
  architectureDetails: string[];
  technologies: string[];
  metrics: { label: string; value: string }[];
  lessonsLearned: string;
  featured: boolean;
  schematicType: "rag" | "mesh" | "security" | "stream" | "spatial";
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "aegis-rag-system",
    title: "High-Throughput Hybrid RAG Engine",
    subtitle: "Low-latency semantic retrieval and verification over 4.2M technical documents",
    category: "Client Engineering",
    discipline: "AI & LLM",
    year: "2025",
    problem:
      "A global industrial engineering consultancy struggled with internal search latencies exceeding 45 seconds across legacy PDF manuals, causing severe delays in field operations and frequent hallucinated component specifications.",
    engineeringSolution:
      "Architected a custom hybrid RAG platform pairing dense vector embeddings (bge-large-en) with BM25 sparse keyword indices in Qdrant, fronted by a cross-encoder re-ranking pipeline and strict schema-validated output generation.",
    architectureDetails: [
      "Chunking pipeline preserving hierarchical document metadata and nested CAD tables",
      "Dynamic query rewriting using speculative query expansion models",
      "Cryptographic citation tracking hashing original source offsets into response payloads",
      "Sub-200ms P95 query latency through asynchronous streaming token responses",
    ],
    technologies: ["Python", "FastAPI", "Qdrant", "vLLM", "Docker", "PyTorch", "Redis"],
    metrics: [
      { label: "P95 Query Latency", value: "185ms" },
      { label: "Citation Accuracy", value: "99.8%" },
      { label: "Indexed Corpus", value: "4.2M Docs" },
    ],
    lessonsLearned:
      "Generic chunking strategies fail catastrophic on technical engineering tables; maintaining semantic Markdown tables as atomic chunk units with parent-child context trees is essential for zero hallucination.",
    featured: true,
    schematicType: "rag",
  },
  {
    id: "k8s-mesh-hardening",
    title: "Zero-Trust Mesh & Kernel Hardening",
    subtitle: "Bare-metal Kubernetes cluster isolation with eBPF runtime threat detection",
    category: "Client Engineering",
    discipline: "Cybersecurity",
    year: "2025",
    problem:
      "A fintech data processing platform required strict multi-tenant isolation, automated CIS benchmark compliance, and real-time behavioral intrusion detection on bare-metal hardware without incurring virtualization hypervisor overhead.",
    engineeringSolution:
      "Implemented a zero-trust architecture combining Cilium network policies with WireGuard encrypted overlay tunnels, AppArmor host profiles, and eBPF syscall instrumentation using Falco and Tetragon for real-time anomaly blocking.",
    architectureDetails: [
      "Automated Linux kernel parameter tuning (sysctl) and removal of legacy unprivileged namespaces",
      "Mutual TLS (mTLS) enforcement with SPIFFE/SPIRE dynamic workload identity attestation",
      "Real-time eBPF event filtering with sub-millisecond detection of unauthorized process execution",
      "Tamper-proof audit logging streaming directly to an immutable write-once S3 vault",
    ],
    technologies: ["Linux Kernel", "eBPF", "Cilium", "Kubernetes", "Falco", "WireGuard", "Terraform"],
    metrics: [
      { label: "Throughput Overhead", value: "<1.2%" },
      { label: "CIS Compliance Score", value: "99.4%" },
      { label: "Intrusion Detection", value: "<14ms" },
    ],
    lessonsLearned:
      "Applying network policies after cluster initialization creates security race conditions; embedding identity attestation and kernel security modules into the initial node bootstrap scripts ensures zero attack surface at cold boot.",
    featured: true,
    schematicType: "security",
  },
  {
    id: "cb-automate-engine",
    title: "CB Automate: Distributed Task Orchestrator",
    subtitle: "Proprietary autonomous agent framework with durable execution guarantees",
    category: "Independent Product",
    discipline: "AI & LLM",
    year: "2024",
    problem:
      "Standard agent frameworks suffer from state drift, unrecoverable crashes during network timeouts, and lack structured rollback mechanisms when executing complex multi-step code generation tasks.",
    engineeringSolution:
      "Built an infrastructure-grade workflow orchestrator utilizing durable event-driven state machines, isolated Docker micro-sandboxes, and secondary algorithmic validation gates before executing destructive side-effects.",
    architectureDetails: [
      "Append-only event store capturing every intermediate thought, tool invocation, and token output",
      "Ephemeral container execution environments with strict CPU, memory, and network egress limits",
      "Multi-agent consensus protocol requiring validator agents to confirm code lint and safety checks",
      "Live WebSocket inspector interface with step-by-step backward time-travel debugging",
    ],
    technologies: ["Go", "TypeScript", "Temporal", "Docker", "PostgreSQL", "Next.js", "Redis"],
    metrics: [
      { label: "Task Execution Reliability", value: "99.98%" },
      { label: "Replay Determinism", value: "100%" },
      { label: "Max Concurrent Agents", value: "2,500+" },
    ],
    lessonsLearned:
      "Giving LLMs unconstrained tool access is an anti-pattern; constraining tools to typed interfaces with compile-time schema validation prevents 95% of common agent execution errors.",
    featured: true,
    schematicType: "stream",
  },
  {
    id: "spatial-telemetry-twin",
    title: "Real-Time 3D Industrial Digital Twin",
    subtitle: "WebGL spatial simulation rendering 15,000+ IoT data telemetry streams at 60 FPS",
    category: "Experimental R&D",
    discipline: "Interactive & 3D",
    year: "2024",
    problem:
      "Traditional 2D dashboard tables made it impossible for plant operators to pinpoint the spatial location and physical propagation of thermal spikes across complex multi-floor industrial facilities.",
    engineeringSolution:
      "Engineered a browser-based 3D digital twin platform using Three.js and custom GLSL vertex shaders, streaming real-time sensor telemetry via WebSockets and mapping volumetric heatmaps onto decimated 3D architectural models.",
    architectureDetails: [
      "Custom GLTF Draco compression reducing 280MB architectural CAD assemblies down to 14MB",
      "Instanced mesh rendering for 15,000+ interactive telemetry points with zero CPU bottleneck",
      "Volumetric fragment shaders simulating real-time thermodynamic heat dissipation",
      "Adaptive Level of Detail (LOD) and dynamic draw distance scaling on mobile hardware",
    ],
    technologies: ["Three.js", "WebGL", "GLSL", "Blender", "TypeScript", "WebSockets", "Rust"],
    metrics: [
      { label: "Frame Rate", value: "Solid 60 FPS" },
      { label: "Asset Size Reduction", value: "-95%" },
      { label: "Telemetry Ingestion Rate", value: "25k msgs/s" },
    ],
    lessonsLearned:
      "Avoid pushing raw 3D scene graphs over the CPU boundary on every frame; offloading spatial interpolation and color gradient math to custom GPU vertex shaders yields a 10x performance boost.",
    featured: true,
    schematicType: "spatial",
  },
  {
    id: "event-stream-fabric",
    title: "High-Concurrency Real-Time Event Fabric",
    subtitle: "Distributed Kafka and Go ingestion pipeline processing 250k events/sec",
    category: "Client Engineering",
    discipline: "Software Architecture",
    year: "2024",
    problem:
      "An enterprise logistics analytics client faced database deadlocks and message loss during peak holiday distribution surges, crashing their tracking systems.",
    engineeringSolution:
      "Architected a distributed event ingestion fabric in Go with Apache Kafka, utilizing partition-key affinity, asynchronous batching, and an in-memory Redis cluster before writing to partitioned PostgreSQL time-series tables.",
    architectureDetails: [
      "Non-blocking Go worker pools with backpressure throttling and circuit breakers",
      "Kafka consumer group rebalancing with exactly-once processing semantics",
      "Automated time-series table partitioning in PostgreSQL with pg_partman",
      "Real-time Grafana dashboard with Prometheus metrics tracking end-to-end ingestion latency",
    ],
    technologies: ["Go", "Kafka", "PostgreSQL", "Redis", "Docker", "Prometheus", "Grafana"],
    metrics: [
      { label: "Peak Ingestion Rate", value: "250k/sec" },
      { label: "End-to-End Latency", value: "<45ms" },
      { label: "Message Loss", value: "0.000%" },
    ],
    lessonsLearned:
      "Direct database writes under burst traffic are suicidal; decoupling ingestion from persistence using durable message brokers is the only reliable way to guarantee system survival.",
    featured: false,
    schematicType: "stream",
  },
  {
    id: "kernel-ebpf-monitor",
    title: "eBPF Linux Security Hardening Daemon",
    subtitle: "Independent research prototype for continuous kernel-level socket & file inspection",
    category: "Experimental R&D",
    discipline: "Cybersecurity",
    year: "2025",
    problem:
      "Traditional security monitoring agents run in user space, consuming 15-20% CPU and remaining vulnerable to evasion or termination by root-level attacker compromises.",
    engineeringSolution:
      "Developed a lightweight eBPF probe written in C and Go that attaches directly to kernel kprobes and tracepoints, capturing suspicious syscall patterns with less than 0.5% system overhead.",
    architectureDetails: [
      "Ring-buffer based communication between kernel eBPF bytecode and user-space Go daemon",
      "Zero-copy socket packet inspection matching known command-and-control signatures",
      "Automatic containment terminating compromised worker processes before persistence occurs",
      "Cryptographic logging to an offline hardware security module (HSM)",
    ],
    technologies: ["C", "Go", "eBPF", "Linux Kernel", "BCC", "Docker"],
    metrics: [
      { label: "CPU Overhead", value: "<0.4%" },
      { label: "Syscall Interception", value: "100%" },
      { label: "Agent Memory Footprint", value: "22MB" },
    ],
    lessonsLearned:
      "Kernel verifier rules are uncompromising; writing tight, bounded eBPF loops and avoiding large stack allocations is critical to passing kernel verification checks across multiple Linux distributions.",
    featured: false,
    schematicType: "security",
  },
];
