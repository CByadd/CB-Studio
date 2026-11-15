export interface Article {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  author: {
    name: string;
    role: string;
  };
  content: string[];
  tags: string[];
  keyTakeaways: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: "deterministic-eval-llm-pipelines",
    title: "Deterministic Evaluation for Non-Deterministic LLM Pipelines",
    category: "AI Engineering",
    date: "OCT 2025",
    readTime: "7 MIN READ",
    excerpt:
      "Why standard string matching and generic LLM-as-a-judge approaches fail in production, and how to construct rigorous statistical benchmark suites with semantic unit tests.",
    author: {
      name: "Founder & Lead Architect",
      role: "CB STUDIO",
    },
    tags: ["LLM", "Evaluation", "Testing", "Python", "Architecture"],
    keyTakeaways: [
      "Temperature 0 is not deterministic across distributed multi-GPU inference engines due to floating-point summation order.",
      "LLM-as-a-judge suffers from self-preference bias, verbosity bias, and positional bias that distort benchmark results.",
      "Constraining model output to strict Pydantic schemas eliminates 80% of downstream parsing failures before evaluation.",
      "Composite evaluation suites pairing exact syntactic schema checks with embedding distance thresholds provide the only reliable quality floor.",
    ],
    content: [
      "When deploying large language models into enterprise environments where financial, legal, or infrastructural decisions depend on output fidelity, the standard developer approach—eyeballing prompt outputs in an interactive playground—is unacceptable. Non-determinism is the core challenge of modern AI engineering.",
      "A common misconception among software engineers entering the AI domain is that setting model temperature to 0 produces deterministic outputs. In production, this assumption breaks down. Distributed inference runtimes (such as vLLM or TensorRT-LLM) employ dynamic batching and parallel tensor operations across multiple streaming multiprocessors. Because floating-point addition is non-associative, minor variations in thread execution order yield slight numerical drift, which can flip the argmax token selection at critical transition probabilities.",
      "To build production-grade evaluation pipelines, we implement a layered testing pyramid: Layer 1 consists of syntactic schema enforcement (using grammar-guided decoding to guarantee 100% valid JSON conforming to a strict OpenAPI schema). Layer 2 utilizes deterministic deterministic checks (regex constraints, range validation, citation offset verification). Layer 3 deploys cross-encoder semantic similarity scoring against curated gold-standard test vectors.",
      "By isolating non-deterministic model completions behind deterministic programmatic filters, engineering teams can ship continuous model updates and prompt refactors with the same confidence as traditional test-driven microservice deployments.",
    ],
  },
  {
    slug: "hardening-production-linux-ebpf",
    title: "Hardening Production Linux Workloads at the Kernel & eBPF Layer",
    category: "Cybersecurity",
    date: "AUG 2025",
    readTime: "9 MIN READ",
    excerpt:
      "A deep dive into bypassing user-space monitoring limitations using eBPF kprobes, LSM hooks, and automated kernel hardening without performance degradation.",
    author: {
      name: "Systems & Security Engineering",
      role: "CB STUDIO",
    },
    tags: ["Linux", "eBPF", "Kernel", "Security", "DevOps"],
    keyTakeaways: [
      "User-space security agents can be bypassed or killed by root-compromised processes; kernel-space observation is mandatory.",
      "Linux Security Modules (LSM) hooks via eBPF allow proactive blocking of unauthorized syscalls in addition to passive logging.",
      "Strict sysctl tuning and disabling unprivileged user namespaces prevents the majority of local privilege escalation exploits.",
      "Ring-buffer memory management prevents event drops during high-volume DDoS or kernel panic scenarios.",
    ],
    content: [
      "The traditional approach to Linux server security has long relied on user-space daemons polling /proc, tailing system logs, or intercepting library calls via LD_PRELOAD. In modern adversarial threat landscapes, these methods exhibit critical vulnerabilities: they incur substantial CPU context-switching overhead and can be trivial to blind or terminate if an adversary obtains elevated permissions.",
      "Extended Berkeley Packet Filter (eBPF) fundamentally changes this security posture. By executing sandboxed bytecode directly within the Linux kernel in response to tracepoints, kprobes, and Linux Security Module (LSM) hooks, we gain real-time visibility into process execution, network packet transfers, and file system mutations with near-zero latency impact.",
      "At CB STUDIO, our standard infrastructure baseline implements a three-pronged security posture: First, kernel-level attack surface reduction. We disable unprivileged user namespaces, restrict dmesg access, disable kernel module loading post-boot, and enforce strict sysctl network parameters (such as rp_filter and syncookies).",
      "Second, we deploy custom eBPF probes attached to sys_enter_execve and security_socket_connect. When an unexpected binary execution occurs inside a production container (for instance, an unexpected /bin/sh invocation in an immutable Go microservice), the probe halts execution immediately and generates an unforgeable cryptographic alert.",
      "Security is not a plugin added after development; it is an architectural invariant baked into the kernel operating layer.",
    ],
  },
  {
    slug: "zero-loss-state-machines-for-agents",
    title: "Zero-Loss State Machines: Architecting Resilient Multi-Agent Swarms",
    category: "Software Architecture",
    date: "JUN 2025",
    readTime: "8 MIN READ",
    excerpt:
      "Why in-memory agent loops fail under network partition, and how to construct append-only event-driven state orchestrators that survive hardware failures.",
    author: {
      name: "Founder & Lead Architect",
      role: "CB STUDIO",
    },
    tags: ["Architecture", "Agents", "Distributed Systems", "State Machines"],
    keyTakeaways: [
      "Never store agent state in volatile memory; every transition must be persisted as an immutable event before execution.",
      "Idempotency tokens are necessary to prevent duplicate external tool execution during network retry cycles.",
      "Micro-sandboxes with isolated file systems ensure destructive commands do not pollute host environments.",
      "Consensus protocols between small, focused agents consistently outperform single massive monolithic prompts.",
    ],
    content: [
      "The developer ecosystem has been inundated with demonstrations of autonomous AI agents browsing the web, generating code, and executing shell commands. However, taking these architectures into mission-critical production environments quickly exposes their fragility.",
      "When an agent execution spans ten distinct steps and takes four minutes to complete, a network timeout on step seven in a naive in-memory loop results in catastrophic failure: all previous context is lost, partial database mutations are orphaned, and the entire workflow must be restarted from scratch—often duplicating expensive API costs and generating inconsistent states.",
      "The solution is rooted in distributed systems fundamentals: event-sourcing and durable state machines. Rather than maintaining agent memory in application RAM, we treat the agent as a deterministic state machine whose progress is governed by an append-only event ledger.",
      "Every user prompt, model completion, tool parameter generation, and tool return value is written to durable storage before any external side effect is executed. If a node crashes mid-execution, an idle worker node picks up the task lease, replays the event history in microseconds, and resumes execution at the exact pending step with zero human intervention.",
    ],
  },
];
