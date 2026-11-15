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
  },
];
