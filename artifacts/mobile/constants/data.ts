export interface PhaseSection {
  title: string;
  items: { t: string; isNew?: boolean; skip?: boolean; d?: number }[];
}

export interface Phase {
  id: number;
  label: string;
  title: string;
  time: string;
  range: string;
  color: string;
  fill: string;
  overview: string;
  sections: PhaseSection[];
  deliverables: string[];
  reinforce: string[];
  exit: string[];
  note: string | null;
}

export interface Project {
  n: string;
  d: "b" | "i" | "h";
  desc: string;
  skills: string[];
  layer: string;
}

export interface MonthlyGroup {
  m: number;
  phase: string;
  phaseColor: string;
  phaseFill: string;
  projects: Project[];
}

export interface RefItem {
  n: string;
  url: string;
  type: string;
  desc: string;
}

export interface RefSection {
  phase: string;
  items: RefItem[];
}

export interface FieldPrecisionItem {
  title: string;
  time: string;
  sections: { deep: string[]; integrate: string[]; skip: string[] };
  why: string;
}

export const phases: Phase[] = [
  {
    id: 0,
    label: "Phase 0",
    title: "Python + Systems Foundations",
    time: "0–2.5 months",
    range: "0%→10%",
    color: "#686660",
    fill: "#f0efe9",
    overview:
      "Phase 0 is about building the machine before building anything with it. You need reliable Python, reliable Git, reliable SQL, and a reliable development environment. Skip anything that doesn't directly support Phase 1. The CS fundamentals added here prevent hitting a wall in Phase 3 when systems reasoning becomes essential.",
    sections: [
      {
        title: "Python core",
        items: [
          { t: "Variables, data types, control flow", d: 0 },
          { t: "Functions — args, kwargs, return", d: 0 },
          { t: "OOP — classes, inheritance, dunder", d: 0 },
          { t: "Error handling — try/except/finally", d: 0 },
          { t: "File I/O — open, read, write, with", d: 0 },
          { t: "List comprehensions + generators", d: 0 },
          { t: "Type hints (basic: int, str, list, dict)", d: 0, isNew: true },
          { t: "Virtual environments (venv)", d: 0, isNew: true },
          { t: "pytest basics — assert, test functions", d: 0, isNew: true },
        ],
      },
      {
        title: "Systems",
        items: [
          { t: "Linux terminal — nav, permissions, pipes", d: 0 },
          { t: "Git — init, add, commit, push, branch, merge", d: 0 },
          { t: "GitHub — repos, PRs, issues, README", d: 0 },
          { t: "VS Code — shortcuts, extensions, debugger", d: 0 },
          { t: "ruff + black for code formatting", d: 0, isNew: true },
        ],
      },
      {
        title: "Math foundations",
        items: [
          { t: "Statistics — mean, median, std, distributions", d: 0 },
          { t: "Probability — events, conditional, Bayes intuition", d: 0 },
          { t: "Linear algebra — vectors, matrices, dot product", d: 0 },
          { t: "Data intuition — scale, outliers, correlation intuition", d: 0 },
          { t: "Calculus — skip until deep learning (Phase 3)", skip: true },
        ],
      },
      {
        title: "Data basics",
        items: [
          { t: "CSV / JSON — read, write, parse", d: 0 },
          { t: "Pandas fundamentals — DataFrame, Series, iloc", d: 0 },
          { t: "NumPy — arrays, broadcasting, indexing", d: 0 },
          { t: "SQL fundamentals — SELECT, WHERE, JOIN, GROUP BY", d: 0 },
          { t: "SQLite — quick local database for practice", d: 0 },
        ],
      },
      {
        title: "CS fundamentals",
        items: [
          { t: "Data structures — arrays, stacks, queues, hash maps, trees", d: 0, isNew: true },
          { t: "Algorithms — searching, sorting, recursion, Big-O analysis", d: 0, isNew: true },
          { t: "Computer architecture — stack vs heap, memory basics", d: 0, isNew: true },
          { t: "Networking basics — client/server, HTTP, DNS, requests", d: 0, isNew: true },
          { t: "Concurrency basics — threads vs processes, race conditions", d: 0, isNew: true },
        ],
      },
    ],
    deliverables: ["Python CLI apps", "GitHub portfolio", "SQL exercises", "Mini data projects"],
    reinforce: [],
    exit: [
      "2 working Python apps pushed to GitHub",
      "SQL notebook with 10+ queries",
      "README on every repo",
    ],
    note: null,
  },
  {
    id: 1,
    label: "Phase 1",
    title: "Data Science Core",
    time: "2.5–6.5 months",
    range: "10%→30%",
    color: "#1355a0",
    fill: "#e5effc",
    overview:
      "Phase 1 is about developing data intuition and building the analytical thinking muscle that underlies all ML work. The goal is not to memorize scikit-learn APIs — it is to understand what data is telling you, how to clean it honestly, how to model it responsibly, and how to evaluate results without fooling yourself. Classical ML is not outdated; it is still 60% of real production ML.",
    sections: [
      {
        title: "Data analysis",
        items: [
          { t: "Pandas deep dive — groupby, merge, pivot, apply", d: 0 },
          { t: "NumPy advanced — vectorized ops, broadcasting", d: 0 },
          { t: "Data cleaning — nulls, duplicates, type coercion, outliers", d: 0 },
          { t: "EDA — shape, distribution, correlation, anomaly detection", d: 0 },
        ],
      },
      {
        title: "Statistics",
        items: [
          { t: "Distributions — normal, binomial, Poisson", d: 0 },
          { t: "Hypothesis testing — t-test, chi-square, p-values", d: 0 },
          { t: "Confidence intervals + A/B testing fundamentals", d: 0 },
          { t: "Correlation vs causation — critical thinking", d: 0 },
          { t: "Advanced Bayesian stats — skip (not needed at this stage)", skip: true },
        ],
      },
      {
        title: "Visualization",
        items: [
          { t: "Matplotlib — figures, axes, subplots, formatting", d: 0 },
          { t: "Seaborn — statistical plots, heatmaps", d: 0 },
          { t: "Plotly — interactive dashboards", d: 0 },
        ],
      },
      {
        title: "Classical ML",
        items: [
          { t: "Linear regression — math intuition + implementation", d: 0 },
          { t: "Logistic regression — classification, sigmoid, decision boundary", d: 0 },
          { t: "Decision trees — splits, depth, overfitting", d: 0 },
          { t: "Random Forest — ensemble, bagging, feature importance", d: 0 },
          { t: "XGBoost — gradient boosting, key hyperparameters", d: 0 },
          { t: "SVMs — skip for most use cases (niche, rarely production)", skip: true },
          { t: "k-NN — skip (toy model, doesn't scale)", skip: true },
        ],
      },
      {
        title: "Evaluation",
        items: [
          { t: "Train/val/test splits — never touch test during training", d: 0 },
          { t: "Cross-validation — k-fold, stratified", d: 0 },
          { t: "Precision, Recall, F1, ROC-AUC, confusion matrix", d: 0 },
          { t: "Bias vs variance — diagnose underfitting/overfitting", d: 0 },
          { t: "Feature engineering — encoding, scaling, creation", d: 0 },
          { t: "Imbalanced data — SMOTE, class weights", d: 0 },
        ],
      },
    ],
    deliverables: ["Kaggle projects", "ML notebooks", "Technical writeups", "Portfolio projects"],
    reinforce: [
      "Python OOP (Phase 0)",
      "Git commits per notebook (Phase 0)",
      "SQL to load data (Phase 0)",
      "Type hints in all new code (Phase 0)",
    ],
    exit: [
      "1 end-to-end ML project: load → clean → model → evaluate → document",
      "Kaggle score + writeup",
      "Statistical analysis report",
    ],
    note: null,
  },
  {
    id: 2,
    label: "Phase 2",
    title: "Data Engineering + Cloud",
    time: "6.5–11 months",
    range: "30%→50%",
    color: "#0f6e50",
    fill: "#e3f5ee",
    overview:
      "Phase 2 transforms you from analyst to engineer. You learn how data moves at scale, how systems get deployed, and how cloud infrastructure works. This phase is where most data scientists fail — they can model data but cannot move it reliably. The Dockerization and cloud skills here are used in every single phase from here on. Security basics are introduced now, not later.",
    sections: [
      {
        title: "Data engineering",
        items: [
          { t: "ETL vs ELT — when to transform where", d: 0 },
          { t: "Airflow — DAGs, operators, task dependencies, scheduling", d: 0 },
          { t: "Data warehousing — fact/dimension tables, star schema", d: 0 },
          { t: "Data quality — validation, null checks, idempotent pipelines", d: 0, isNew: true },
          { t: "Parquet format — columnar storage, why it matters", d: 0 },
          { t: "Kafka / Flink — skip until Phase 7 streaming specialization", skip: true },
        ],
      },
      {
        title: "Advanced SQL",
        items: [
          { t: "Window functions — ROW_NUMBER, RANK, LAG, LEAD, SUM OVER", d: 0, isNew: true },
          { t: "CTEs — WITH clause, recursive CTEs", d: 0, isNew: true },
          { t: "Query optimization — EXPLAIN, indexes, execution plans", d: 0, isNew: true },
          { t: "Schema design — normalization, foreign keys", d: 0, isNew: true },
          { t: "Stored procedures — skip (rarely needed in modern DE)", skip: true },
        ],
      },
      {
        title: "Big data",
        items: [
          { t: "PySpark — RDDs, DataFrames, transformations, actions", d: 0 },
          { t: "Partitioning + batch processing concepts", d: 0 },
          { t: "Large dataset handling — chunking, lazy evaluation", d: 0 },
          { t: "Hadoop ecosystem — skip (largely replaced by Spark/cloud)", skip: true },
        ],
      },
      {
        title: "Cloud (AWS default)",
        items: [
          { t: "EC2 — launch, SSH, security groups, key pairs", d: 0 },
          { t: "S3 — buckets, IAM policies, versioning, lifecycle", d: 0 },
          { t: "IAM — users, roles, policies, least privilege principle", d: 0 },
          { t: "VPC — subnets, route tables, security groups, NACLs", d: 0 },
          { t: "RDS — managed PostgreSQL, connection, backups", d: 0 },
          { t: "Lambda basics — serverless triggers for simple pipelines", d: 0 },
        ],
      },
      {
        title: "Containers",
        items: [
          { t: "Docker — Dockerfile, build, run, push, volumes, networks", d: 0 },
          { t: "docker-compose — multi-service local dev", d: 0 },
          { t: "Multi-stage builds — smaller production images", d: 0 },
          { t: "Docker Swarm — skip (Kubernetes replaced it)", skip: true },
        ],
      },
      {
        title: "Security basics",
        items: [
          { t: "Secrets management — env vars, .env files, never commit keys", d: 0, isNew: true },
          { t: "IAM least privilege — role per service, not root access", d: 0, isNew: true },
          { t: "Secure env variables in Docker and cloud", d: 0, isNew: true },
          { t: "Basic logging — structured logs for all services", d: 0, isNew: true },
        ],
      },
    ],
    deliverables: ["ETL project", "Dockerized app", "Cloud deployment", "Data infrastructure project"],
    reinforce: [
      "Python scripting (Phase 0)",
      "Pandas for pipeline input (Phase 1)",
      "Git for pipeline versioning (Phase 0)",
      "pytest for pipeline validation (Phase 0)",
    ],
    exit: [
      "ETL pipeline running in Docker, deployed to EC2",
      "Data stored in S3 or RDS",
      "Advanced SQL notebook (window functions, CTEs)",
    ],
    note: null,
  },
  {
    id: 3,
    label: "Phase 3",
    title: "Machine Learning Engineering",
    time: "11–17 months",
    range: "50%→65%",
    color: "#4c44bb",
    fill: "#eeedfc",
    overview:
      "Phase 3 transforms you from a data scientist who builds models into an engineer who deploys, monitors, and maintains them. The key shift: models are software services, not notebooks. PyTorch is the primary framework — TensorFlow is secondary unless your environment already uses it. Testing is now mandatory — every API gets a pytest suite.",
    sections: [
      {
        title: "Deep learning foundations",
        items: [
          { t: "Neural networks — forward pass, loss, backprop intuition", d: 0 },
          { t: "Activation functions — ReLU, sigmoid, softmax — when/why", d: 0 },
          { t: "CNNs — convolutions, pooling, feature maps", d: 0 },
          { t: "RNNs / LSTMs — sequential data, vanishing gradients", d: 0 },
          { t: "Attention mechanism — why transformers work", d: 0 },
          { t: "Transformers — encoder/decoder, self-attention, positional encoding", d: 0 },
          { t: "Calculus — backprop requires chain rule intuition, not deep calculus", d: 0 },
          { t: "TensorFlow — skip for this roadmap unless your target job uses it", skip: true },
        ],
      },
      {
        title: "PyTorch (deep, not broad)",
        items: [
          { t: "Tensors, autograd, computational graph", d: 0 },
          { t: "nn.Module — custom layers, forward method", d: 0 },
          { t: "DataLoaders + datasets — batching, transforms", d: 0 },
          { t: "Training loop — optimizer, scheduler, loss", d: 0 },
          { t: "Model checkpointing — save/load state_dict", d: 0 },
          { t: "GPU usage — .to(device), torch.cuda, profiling", d: 0 },
        ],
      },
      {
        title: "MLOps",
        items: [
          { t: "MLflow — experiment tracking, model registry, UI", d: 0 },
          { t: "DVC — data versioning, pipeline tracking", d: 0 },
          { t: "Model cards — document every model before deploying", d: 0, isNew: true },
          { t: "Hyperparameter tuning — Optuna (skip Ray Tune at this stage)", d: 0 },
          { t: "Regularization — L1/L2, dropout, early stopping", d: 0 },
        ],
      },
      {
        title: "APIs + UI",
        items: [
          { t: "FastAPI — routes, pydantic models, async, background tasks", d: 0 },
          { t: "pytest for APIs — TestClient, fixtures, mocking", d: 0, isNew: true },
          { t: "Streamlit — rapid model demo UIs", d: 0, isNew: true },
          { t: "React basics — component, state, fetch — enough for a demo", d: 0, isNew: true },
          { t: "Flask — skip unless maintaining an existing Flask codebase", skip: true },
        ],
      },
      {
        title: "Technical writing",
        items: [
          { t: "README standards — setup, usage, architecture, examples", d: 0, isNew: true },
          { t: "Architecture Decision Records (ADR) — document why, not just what", d: 0, isNew: true },
          { t: "Experiment logs — what you tried, what failed, why", d: 0, isNew: true },
        ],
      },
      {
        title: "Code quality",
        items: [
          { t: "ruff linting + black formatting on all code", d: 0, isNew: true },
          { t: "Type hints throughout — mypy for checking", d: 0, isNew: true },
          { t: "Async Python basics — async/await, aiohttp for async APIs", d: 0, isNew: true },
        ],
      },
    ],
    deliverables: ["Production ML API", "Monitoring dashboard", "Streamlit demo", "Model documentation"],
    reinforce: [
      "SQL to load training data (Phase 2)",
      "Docker to containerize model (Phase 2)",
      "Cloud to deploy API (Phase 2)",
      "pytest for all APIs (Phase 0 introduced)",
      "Secrets management for keys (Phase 2)",
    ],
    exit: [
      "1 production ML API: FastAPI + Docker + cloud + auth + tests + docs",
      "MLflow experiment tracker with 5+ runs",
      "Streamlit or React demo live",
    ],
    note: null,
  },
  {
    id: 4,
    label: "Phase 4",
    title: "Modern AI Engineering",
    time: "17–25 months",
    range: "65%→80%",
    color: "#b84e1a",
    fill: "#fceee6",
    overview:
      "Phase 4 is the most complex and time-consuming phase. Budget 8 months minimum. The key discipline: pick one tool in each category and go deep. Do not collect vector databases. Do not collect RAG frameworks. Pick Chroma for development, Qdrant for production. Pick LangChain as your RAG framework. Learn the others by comparison later. RAG production-readiness alone takes 2–3 months. Agents take another 2. Do not rush.",
    sections: [
      {
        title: "4A — LLM foundations",
        items: [
          { t: "Tokenization — how text becomes tokens, context windows", d: 0 },
          { t: "Inference — temperature, top-p, top-k, sampling strategies", d: 0 },
          { t: "Fine-tuning concepts — LoRA, QLoRA, PEFT (understand, not implement yet)", d: 0 },
          { t: "Embeddings — what they are, how similarity works, cosine distance", d: 0 },
          { t: "Context windows — how to manage long documents", d: 0 },
          { t: "Training LLMs from scratch — skip (research only, not engineering)", skip: true },
        ],
      },
      {
        title: "4B — LLM APIs",
        items: [
          { t: "OpenAI API — chat completions, streaming, functions, vision", d: 0 },
          { t: "Anthropic Claude API — messages, system prompts", d: 0 },
          { t: "HuggingFace transformers — pipeline, AutoModel", d: 0 },
          { t: "Ollama — local inference with Mistral / Llama", d: 0 },
          { t: "Prompt engineering — zero-shot, few-shot, chain-of-thought, role", d: 0 },
          { t: "Token management — count before sending, truncation strategies", d: 0 },
        ],
      },
      {
        title: "4C — Embeddings + vector DBs",
        items: [
          { t: "Semantic search — embed query, retrieve by cosine similarity", d: 0 },
          { t: "Chroma — default for development (in-memory and persistent)", d: 0 },
          { t: "Qdrant — default for production (scalable, filtered search)", d: 0 },
          { t: "Sentence-transformers + text-embedding-3-small", d: 0 },
          { t: "Pinecone, Weaviate, FAISS, LanceDB — learn by comparison only", skip: true },
        ],
      },
      {
        title: "4D — RAG systems",
        items: [
          { t: "Chunking strategies — fixed, sentence, semantic, recursive", d: 0 },
          { t: "Embedding pipelines — load → chunk → embed → store", d: 0 },
          { t: "Retrieval — similarity search, metadata filtering", d: 0 },
          { t: "Hybrid search — vector + BM25 keyword (production essential)", d: 0 },
          { t: "Reranking — cross-encoder reranking for quality", d: 0 },
          { t: "Context compression — reduce retrieved context size", d: 0 },
          { t: "LangChain — default RAG framework, go deep", d: 0 },
          { t: "LlamaIndex — learn by comparison, not primary", skip: true },
          { t: "Streaming responses — critical for good UX", d: 0 },
        ],
      },
      {
        title: "4E — AI agents",
        items: [
          { t: "Tool calling — define tools, let LLM call them", d: 0 },
          { t: "ReAct prompting — reason + act loop", d: 0 },
          { t: "Memory systems — short-term (buffer) + long-term (vector recall)", d: 0 },
          { t: "Multi-step reasoning — break tasks into subtasks", d: 0 },
          { t: "LangGraph — graph-based agent workflows", d: 0, isNew: true },
          { t: "AutoGPT-style fully autonomous agents — skip (unreliable)", skip: true },
        ],
      },
      {
        title: "4F — Multimodal",
        items: [
          { t: "Whisper — speech-to-text, local and API", d: 0 },
          { t: "Vision APIs — GPT-4V / Claude vision for image understanding", d: 0 },
          { t: "TTS — OpenAI TTS, ElevenLabs basics", d: 0 },
          { t: "Video AI — skip until Phase 7 CV specialization", skip: true },
        ],
      },
      {
        title: "4G — AI safety",
        items: [
          { t: "Prompt injection — attack types, detection, defense", d: 0 },
          { t: "Jailbreak prevention — system prompt hardening", d: 0 },
          { t: "Hallucination mitigation — grounding, citation, verification", d: 0 },
          { t: "AI red teaming — adversarial testing of your own systems", d: 0 },
          { t: "OWASP LLM Top 10 — the standard security framework for LLMs", d: 0, isNew: true },
        ],
      },
    ],
    deliverables: [
      "AI chatbot",
      "Local LLM app",
      "Semantic search engine",
      "Advanced RAG app",
      "Autonomous agent",
      "Voice assistant",
      "Secure AI app",
    ],
    reinforce: [
      "FastAPI for LLM endpoints (Phase 3)",
      "Docker + cloud for AI app (Phase 2)",
      "SQL for structured RAG retrieval (Phase 2)",
      "Monitoring for LLM outputs (Phase 3)",
      "pytest for LLM response testing (Phase 3)",
      "Security for prompt injection defense (Phase 2)",
    ],
    exit: [
      "1 production RAG app: hybrid search + reranking + streaming + auth + monitoring",
      "1 autonomous agent with tools + memory",
      "AI red teaming report on your own system",
    ],
    note: "Phase 4 is now correctly budgeted at 8 months (17–25). RAG alone: 2–3 months. Agents: 2 months. Safety + multimodal: 1–2 months. Do not compress this. Most AI engineer failures trace back to rushing Phase 4.",
  },
  {
    id: 5,
    label: "Phase 5",
    title: "DevOps / Platform Engineering",
    time: "25–29 months",
    range: "80%→90%",
    color: "#1355a0",
    fill: "#e5effc",
    overview:
      "Phase 5 wraps everything you've built into production-grade infrastructure. The goal is systems that can run without you — automated deployment, automatic scaling, continuous monitoring. System design is added here because at this point you have enough context to reason about distributed systems meaningfully. Jenkins is optional here — GitHub Actions is enough for solo or small-team workflows.",
    sections: [
      {
        title: "Infrastructure",
        items: [
          { t: "Kubernetes — pods, deployments, services, ingress, secrets, configmaps", d: 0 },
          { t: "Kubernetes HPA — auto-scaling based on CPU and custom metrics", d: 0 },
          { t: "Terraform — providers, resources, state, modules, workspaces", d: 0 },
          { t: "Helm charts — templated Kubernetes deployments", d: 0 },
          { t: "Jenkins — optional/secondary; GitHub Actions covers this roadmap for solo work", skip: true },
        ],
      },
      {
        title: "CI/CD",
        items: [
          { t: "GitHub Actions — workflows, jobs, steps, secrets, matrix builds", d: 0 },
          { t: "Full pipeline — lint → test → build → push ECR → deploy K8s", d: 0 },
          { t: "Rollback strategy — how to revert a bad deploy in 1 command", d: 0 },
        ],
      },
      {
        title: "Monitoring",
        items: [
          { t: "Prometheus — metrics scraping, exporters, alertmanager", d: 0 },
          { t: "Grafana — dashboards, panels, alerts, data sources", d: 0 },
          { t: "Structured logging — JSON logs, log aggregation", d: 0 },
          { t: "Distributed tracing — OpenTelemetry basics", d: 0, isNew: true },
        ],
      },
      {
        title: "System design",
        items: [
          { t: "Distributed system patterns — sharding, replication, consensus", d: 0, isNew: true },
          { t: "API design — REST principles, versioning, pagination, rate limiting", d: 0, isNew: true },
          { t: "Data schema design — migration strategies, backward compatibility", d: 0, isNew: true },
          { t: "Capacity planning — estimate load, cost, scaling inflection points", d: 0, isNew: true },
          { t: "CAP theorem — consistency vs availability trade-offs", d: 0, isNew: true },
        ],
      },
      {
        title: "Reliability",
        items: [
          { t: "SLOs, SLIs, SLAs — define and measure service quality", d: 0 },
          { t: "Load testing — Locust for stress-testing your AI API", d: 0 },
          { t: "Chaos engineering basics — what happens when services fail?", d: 0 },
        ],
      },
    ],
    deliverables: [
      "Auto-scaling AI system",
      "Full CI/CD pipeline",
      "Monitoring + alerting",
      "IaC-managed infrastructure",
    ],
    reinforce: [
      "Docker as foundation for Kubernetes (Phase 2)",
      "ML models deployed via CI/CD (Phase 3)",
      "LLM apps scaled via Kubernetes (Phase 4)",
      "Cloud infra extended with Terraform (Phase 2)",
      "Security in all pipelines (Phase 2)",
    ],
    exit: [
      "Full CI/CD pipeline live: lint→test→build→deploy",
      "Kubernetes cluster with HPA and monitoring",
      "Terraform managing all infrastructure",
    ],
    note: null,
  },
  {
    id: 6,
    label: "Phase 6",
    title: "Cybersecurity",
    time: "29–33 months",
    range: "90%→95%",
    color: "#902020",
    fill: "#fceaea",
    overview:
      "Phase 6 hardens everything you've built. Note: basic secrets management and API security were introduced in Phase 2 precisely so you don't reach month 29 with totally insecure systems. This phase goes deep — not just applying security but understanding attack vectors, performing structured pentests, and writing security documentation that non-technical stakeholders can read.",
    sections: [
      {
        title: "Security fundamentals",
        items: [
          { t: "Networking — TCP/IP, DNS, TLS, HTTP vs HTTPS internals", d: 0 },
          { t: "Linux hardening — CIS Benchmark, unnecessary services, file permissions", d: 0 },
          { t: "Authentication — OAuth2, JWT, session management, MFA", d: 0 },
          { t: "Zero trust principles — never trust, always verify", d: 0 },
        ],
      },
      {
        title: "Web security",
        items: [
          { t: "OWASP Top 10 — all 10 vulnerabilities, how to test and fix", d: 0 },
          { t: "SQL injection, XSS, CSRF, IDOR, SSRF — attack + defense", d: 0 },
          { t: "API security — input validation, rate limiting, auth on every endpoint", d: 0 },
          { t: "Pentesting basics — methodology, tools (Burp Suite, nmap)", d: 0 },
          { t: "Threat modeling — STRIDE framework applied to your systems", d: 0 },
        ],
      },
      {
        title: "Cloud security",
        items: [
          { t: "IAM deep — permission boundaries, SCPs, role chaining", d: 0 },
          { t: "AWS Security Hub + GuardDuty — automated threat detection", d: 0 },
          { t: "HashiCorp Vault or AWS Secrets Manager — production secrets", d: 0 },
          { t: "Cloud hardening — S3 block public access, CloudTrail, Config", d: 0 },
          { t: "Container security — image scanning, no root in containers", d: 0, isNew: true },
        ],
      },
      {
        title: "AI-specific security",
        items: [
          { t: "OWASP LLM Top 10 — applied to your own systems", d: 0 },
          { t: "Model extraction attacks — protecting your models", d: 0 },
          { t: "Data poisoning awareness — know the threat even if not defending yet", d: 0 },
          { t: "Privacy — PII handling, data minimization, GDPR basics", d: 0, isNew: true },
        ],
      },
      {
        title: "Communication",
        items: [
          { t: "Security audit reports — structured, severity-rated findings", d: 0, isNew: true },
          { t: "Stakeholder briefings — technical → non-technical translation", d: 0, isNew: true },
          { t: "Incident response runbooks — step-by-step for common scenarios", d: 0, isNew: true },
        ],
      },
    ],
    deliverables: ["Hardened AI deployment", "Pentest report", "Security audit", "Hardened infrastructure"],
    reinforce: [
      "Harden all Docker deployments (Phase 2)",
      "OWASP all FastAPI endpoints (Phase 3)",
      "IAM audit all cloud resources (Phase 2)",
      "Extend monitoring with security alerts (Phase 5)",
    ],
    exit: [
      "Full pentest report on your own AI app",
      "All OWASP findings documented and fixed",
      "Security monitoring dashboard live",
    ],
    note: null,
  },
  {
    id: 7,
    label: "Phase 7",
    title: "Specialization + Authority",
    time: "33–36 months",
    range: "95%→100%",
    color: "#4a7a10",
    fill: "#eaf3de",
    overview:
      "Phase 7 is proof-of-integration. The flagship project must touch all 8 phases — not just demonstrate your specialization. Choose one track to go deep on. Authority is built through public work: writing, open source, demos. The market pays top dollar for people who can do everything AND explain it clearly.",
    sections: [
      {
        title: "Choose one specialization track",
        items: [
          { t: "AI Infrastructure — distributed inference, GPU optimization, vLLM", d: 0 },
          { t: "NLP + LLM Systems — advanced RAG, fine-tuning, LLM evaluation", d: 0 },
          { t: "AI Security — red teaming, model attacks, LLM defense", d: 0 },
          { t: "Computer Vision — object detection, real-time video AI, YOLO", d: 0 },
          { t: "AI Products — SaaS AI platforms, product engineering, monetization", d: 0 },
        ],
      },
      {
        title: "Authority building",
        items: [
          { t: "Flagship project — must touch all 8 phases in one system", d: 0 },
          { t: "Open source contributions — meaningful PRs, not typo fixes", d: 0 },
          { t: "Technical writing — blog series, GitHub Pages or Medium", d: 0 },
          { t: "Portfolio website — projects, writing, contact, GitHub link", d: 0 },
          { t: "Community presence — LinkedIn, Discord, GitHub activity", d: 0 },
          { t: "Freelance or consulting — 1 paid or pro bono real project", d: 0 },
        ],
      },
      {
        title: "Interview preparation",
        items: [
          { t: "DSA basics — arrays, hashing, two pointers, BFS/DFS, dynamic prog", d: 0, isNew: true },
          { t: "System design interviews — practice with System Design Primer", d: 0, isNew: true },
          { t: "ML interview questions — model selection, training pipeline, evaluation", d: 0, isNew: true },
          { t: "LeetCode 75 (Neetcode list) — sufficient for most AI engineer roles", d: 0, isNew: true },
        ],
      },
    ],
    deliverables: ["Flagship project", "Public portfolio", "Freelance work", "Professional authority"],
    reinforce: [
      "Every layer of your stack visible in one system",
      "Flagship project is proof of the entire roadmap",
    ],
    exit: [
      "Flagship project live in production",
      "Portfolio website published",
      "Technical blog series started (3+ posts)",
      "LeetCode 75 completed",
    ],
    note: null,
  },
];

export const monthlyProjects: MonthlyGroup[] = [
  {
    m: 1,
    phase: "Phase 0",
    phaseColor: "#686660",
    phaseFill: "#f0efe9",
    projects: [
      { n: "CLI calculator", d: "b", desc: "Command-line calculator with history, error handling, and type hints. Practice functions, OOP, and clean code.", skills: ["Python", "OOP", "Type hints", "Error handling"], layer: "Foundation project — all future projects use Python" },
      { n: "Personal expense tracker", d: "b", desc: "Read/write CSV expenses, filter by category, print monthly summary. Practice file I/O, Pandas basics, and Git commits.", skills: ["Python", "CSV", "Pandas", "Git"], layer: "Introduces data in/out pattern used in every future data project" },
      { n: "GitHub profile setup", d: "b", desc: "Set up GitHub profile, write a compelling README.md, push first 2 projects with proper commit history and README.", skills: ["Git", "GitHub", "Markdown"], layer: "Every project from here on lives on GitHub" },
      { n: "Linux file organizer", d: "b", desc: "Bash/Python script that organizes a messy folder by extension type automatically. Practice terminal + automation.", skills: ["Python", "Linux", "Automation", "os module"], layer: "Linux muscle memory for all future server work" },
    ],
  },
  {
    m: 2,
    phase: "Phase 0",
    phaseColor: "#686660",
    phaseFill: "#f0efe9",
    projects: [
      { n: "Student grade manager (OOP)", d: "b", desc: "Classes: Student, Subject, GradeBook. Add/update/delete. Persist to JSON file. Use type hints throughout.", skills: ["Python OOP", "Type hints", "JSON", "pytest basics"], layer: "OOP pattern reused in Phase 3 MLOps tooling" },
      { n: "SQLite data explorer", d: "b", desc: "Load a public dataset (world countries) into SQLite. Write 15 queries: filters, joins, aggregations, subqueries.", skills: ["SQL", "SQLite", "Python", "Data analysis"], layer: "SQL muscle memory for Phase 1 + Phase 2 data work" },
      { n: "Python code formatter setup", d: "b", desc: "Set up ruff + black on all your repos. Add pre-commit hooks. Enforce on all future code automatically.", skills: ["ruff", "black", "pre-commit", "Code quality"], layer: "Code quality standard for all 144 projects" },
      { n: "Password manager CLI", d: "i", desc: "Encrypted local password manager using Python. Practice OOP, file encryption (Fernet), input handling, pytest.", skills: ["Python", "Cryptography", "pytest", "Security basics"], layer: "First security-aware code project" },
    ],
  },
  {
    m: 3,
    phase: "Phase 1",
    phaseColor: "#1355a0",
    phaseFill: "#e5effc",
    projects: [
      { n: "Titanic full EDA", d: "i", desc: "Full EDA: null handling, distribution analysis, correlation heatmap, survival factor analysis. Documented notebook.", skills: ["Pandas", "Matplotlib", "Seaborn", "SQL", "Git"], layer: "Uses SQL to load data — Phase 0 reinforced" },
      { n: "Data cleaning pipeline", d: "i", desc: "Take a deliberately messy CSV (duplicates, wrong types, nulls, inconsistent labels). Write a full Python cleaning pipeline.", skills: ["Pandas", "Python", "Data quality", "pytest"], layer: "Data quality pattern reused in every ETL (Phase 2+)" },
      { n: "Statistics report", d: "i", desc: "Pick any public dataset. Run distributions, t-tests, chi-square. Write conclusions in plain English.", skills: ["SciPy", "Statistics", "Markdown", "Seaborn"], layer: "Statistical reasoning applied to model evaluation in Phase 1+" },
      { n: "Plotly interactive dashboard", d: "b", desc: "Build a Plotly Dash or express dashboard on any dataset. User can filter by year, region, or category.", skills: ["Plotly", "Pandas", "Python", "GitHub Pages"], layer: "Visualization skills used in ML reporting (Phase 1+)" },
    ],
  },
  {
    m: 4,
    phase: "Phase 1",
    phaseColor: "#1355a0",
    phaseFill: "#e5effc",
    projects: [
      { n: "Sales analysis dashboard", d: "i", desc: "Full sales dataset analysis: revenue trends, top products, regional breakdown. Plotly interactive charts.", skills: ["Pandas", "Plotly", "SQL", "EDA"], layer: "Business analytics — portfolio piece for analyst/DE roles" },
      { n: "A/B test simulator", d: "i", desc: "Simulate an A/B test: generate data, run t-test + Mann-Whitney, interpret results. Calculate required sample size.", skills: ["Statistics", "SciPy", "NumPy", "Hypothesis testing"], layer: "A/B testing used in ML evaluation and product analytics" },
      { n: "Correlation study writeup", d: "i", desc: "Analyze correlations in a dataset. Distinguish signal from noise. Write a 500-word technical article.", skills: ["NumPy", "Seaborn", "Statistics", "Technical writing"], layer: "Technical writing habit starts here — used every phase" },
      { n: "Feature engineering lab", d: "i", desc: "Take a raw dataset, engineer 5 new features, compare model performance before/after. Document findings.", skills: ["Pandas", "Scikit-learn", "Feature engineering"], layer: "Feature engineering critical for all classical ML work" },
    ],
  },
  {
    m: 5,
    phase: "Phase 1",
    phaseColor: "#1355a0",
    phaseFill: "#e5effc",
    projects: [
      { n: "House price predictor", d: "i", desc: "Linear regression end-to-end: EDA, feature engineering, model, cross-validation, evaluation, deployment as a simple function.", skills: ["Scikit-learn", "Pandas", "Linear regression", "SQL"], layer: "First complete ML pipeline — reused structure for all models" },
      { n: "Spam email classifier", d: "i", desc: "Logistic regression on email text. TF-IDF features, precision/recall analysis, confusion matrix, saved model.", skills: ["Logistic regression", "NLP basics", "Scikit-learn", "pytest"], layer: "Classification pipeline reused in Phase 3 deep learning" },
      { n: "Model comparison study", d: "i", desc: "Compare linear regression, decision tree, and random forest on the same dataset. Document bias/variance tradeoffs.", skills: ["Scikit-learn", "Evaluation metrics", "Technical writing"], layer: "Evaluation methodology used throughout ML engineering" },
      { n: "Kaggle entry #1", d: "i", desc: "Enter a beginner Kaggle competition. Submit predictions. Write a public kernel explaining your approach.", skills: ["Kaggle", "Feature engineering", "XGBoost", "Git"], layer: "Portfolio visibility on Kaggle starts here" },
    ],
  },
  {
    m: 6,
    phase: "Phase 1",
    phaseColor: "#1355a0",
    phaseFill: "#e5effc",
    projects: [
      { n: "Customer churn predictor", d: "i", desc: "Random Forest + XGBoost on churn data. Class imbalance handling. ROC-AUC, feature importance, threshold tuning.", skills: ["Random Forest", "XGBoost", "Imbalanced data", "Evaluation"], layer: "Production ML pattern: handle imbalance, tune threshold" },
      { n: "Kaggle competition writeup", d: "i", desc: "Document your full Kaggle approach: EDA, features, model, tuning, result. Publish as a GitHub portfolio writeup.", skills: ["Technical writing", "ML pipeline", "Documentation"], layer: "Public technical writing — authority building begins" },
      { n: "ML evaluation deep dive", d: "i", desc: "Build a Jupyter notebook that explains every metric: accuracy, precision, recall, F1, ROC-AUC, with visual examples.", skills: ["Evaluation metrics", "Matplotlib", "Scikit-learn"], layer: "Evaluation reference notebook — revisited every phase" },
      { n: "Mini ML blog post", d: "b", desc: "Write and publish a 600-word blog post explaining one concept from Phase 1 clearly. Target audience: beginners.", skills: ["Technical writing", "Communication", "Markdown"], layer: "Writing habit — one post per phase minimum" },
    ],
  },
  {
    m: 7,
    phase: "Phase 2",
    phaseColor: "#0f6e50",
    phaseFill: "#e3f5ee",
    projects: [
      { n: "CSV → PostgreSQL ETL", d: "i", desc: "Ingest CSV → clean with Pandas → load to PostgreSQL. Add data validation. Schedule with cron. Push to GitHub.", skills: ["ETL", "PostgreSQL", "Pandas", "Airflow basics", "Docker"], layer: "ETL pattern reused in every data engineering project" },
      { n: "Airflow DAG", d: "i", desc: "Convert your ETL into an Airflow DAG with task dependencies, logging, and retry logic. Run in Docker.", skills: ["Airflow", "DAGs", "Docker", "Python"], layer: "Orchestration pattern used throughout Phase 2+" },
      { n: "Data quality checker", d: "i", desc: "Validate incoming data: null checks, type checks, range checks, duplicate detection. pytest-based.", skills: ["pytest", "Data quality", "Python", "Pandas"], layer: "Quality gates essential for all production pipelines" },
      { n: "Dockerized multi-service app", d: "i", desc: "docker-compose with 3 services: Postgres + Airflow + your ETL script. Add volumes for persistence.", skills: ["Docker", "docker-compose", "PostgreSQL", "Networking"], layer: "Multi-service Docker pattern reused in Phase 3+" },
    ],
  },
  {
    m: 8,
    phase: "Phase 2",
    phaseColor: "#0f6e50",
    phaseFill: "#e3f5ee",
    projects: [
      { n: "Advanced SQL analytics lab", d: "i", desc: "20 queries on AdventureWorks or similar: window functions, CTEs, RANK, LAG, LEAD, rolling averages, pivots.", skills: ["Advanced SQL", "Window functions", "CTEs", "PostgreSQL"], layer: "SQL depth used in data warehousing and RAG retrieval" },
      { n: "PySpark pipeline", d: "i", desc: "Process a 1M+ row dataset with PySpark: filter, transform, aggregate, write to Parquet. Practice partitioning.", skills: ["PySpark", "Big data", "Parquet", "Python"], layer: "Distributed data processing for large-scale pipelines" },
      { n: "SQL performance optimizer", d: "i", desc: "Take 3 slow queries. EXPLAIN ANALYZE each. Add indexes. Document before/after execution time.", skills: ["SQL optimization", "Indexes", "EXPLAIN", "PostgreSQL"], layer: "Query performance matters for production data systems" },
      { n: "Secure ETL deployment", d: "h", desc: "Re-deploy Month 7 ETL on EC2 with env vars for DB creds (no hardcoded keys), IAM role, security group.", skills: ["AWS EC2", "IAM", "Secrets", "Docker", "Security"], layer: "Security-first deployment pattern for all future cloud work" },
    ],
  },
  {
    m: 9,
    phase: "Phase 2",
    phaseColor: "#0f6e50",
    phaseFill: "#e3f5ee",
    projects: [
      { n: "AWS S3 data lake", d: "h", desc: "Create S3 bucket, upload datasets, set IAM policy (least privilege), build Python interface to query and download.", skills: ["AWS S3", "IAM", "Python", "Boto3", "Security"], layer: "S3 used as data store in Phase 3 model storage" },
      { n: "Cloud ETL on EC2", d: "h", desc: "Run your Airflow ETL on EC2 inside Docker. RDS PostgreSQL as target. CloudWatch logs. No root access.", skills: ["AWS EC2", "RDS", "CloudWatch", "Docker", "IAM"], layer: "Cloud infrastructure competency for all future deployments" },
      { n: "VPC architecture setup", d: "h", desc: "VPC with public/private subnets. EC2 in private subnet behind NAT. Document the architecture with diagram.", skills: ["AWS VPC", "Networking", "Architecture", "Security groups"], layer: "VPC networking reused for all production deployments" },
      { n: "Data warehouse design", d: "i", desc: "Design star schema for e-commerce dataset. Build fact + dimension tables. Write 10 analytical queries.", skills: ["Data warehousing", "SQL", "Schema design", "PostgreSQL"], layer: "Warehouse design reused in Phase 4 RAG structured data" },
    ],
  },
  {
    m: 10,
    phase: "Phase 2",
    phaseColor: "#0f6e50",
    phaseFill: "#e3f5ee",
    projects: [
      { n: "Full data infrastructure project", d: "h", desc: "One integrated system: CSV ingest → Airflow pipeline → PostgreSQL → S3 archive → Dockerized, EC2 deployed, CloudWatch monitored.", skills: ["All Phase 2 skills", "ETL", "Docker", "AWS", "Airflow", "SQL"], layer: "Integration project — Phase 0+1+2 skills in one system" },
      { n: "Data pipeline test suite", d: "i", desc: "pytest suite for your ETL: test data transformations, null handling, schema validation, idempotency.", skills: ["pytest", "ETL testing", "Data quality", "Python"], layer: "Testing discipline for production-grade pipelines" },
      { n: "Cost analysis report", d: "i", desc: "Document your AWS usage costs. Estimate costs at 10×, 100× scale. Identify optimization opportunities.", skills: ["AWS", "Cloud cost", "Architecture", "Technical writing"], layer: "Cost awareness critical for production AI systems" },
      { n: "Phase 2 technical writeup", d: "i", desc: "Write a 1000-word technical article: 'How I built a data engineering pipeline on AWS'. Publish publicly.", skills: ["Technical writing", "Data engineering", "AWS", "Documentation"], layer: "Public writing — second phase writeup for portfolio" },
    ],
  },
  {
    m: 11,
    phase: "Phase 3",
    phaseColor: "#4c44bb",
    phaseFill: "#eeedfc",
    projects: [
      { n: "Neural network from scratch", d: "h", desc: "Build fully connected net using only NumPy. Forward pass, cross-entropy loss, backprop, gradient descent. No PyTorch.", skills: ["NumPy", "Backpropagation", "Math", "Python"], layer: "Understanding backprop prevents black-box thinking forever" },
      { n: "PyTorch MNIST + MLflow", d: "i", desc: "Train digit classifier in PyTorch. Log hyperparameters, metrics, and model artifact to MLflow. Achieve >98% accuracy.", skills: ["PyTorch", "MLflow", "Deep learning", "Docker"], layer: "PyTorch + MLflow is the production ML experiment stack" },
      { n: "Experiment comparison tracker", d: "i", desc: "Run 5 configurations of your MNIST model with different LR, batch size, architecture. Compare in MLflow UI.", skills: ["MLflow", "Hyperparameter tuning", "PyTorch"], layer: "Experiment tracking habit essential for ML engineering" },
      { n: "Model architecture docs", d: "b", desc: "Write a model card for your MNIST classifier: architecture, training data, performance, limitations, use cases.", skills: ["Technical writing", "Model cards", "Documentation"], layer: "Model cards are standard in production ML teams" },
    ],
  },
  {
    m: 12,
    phase: "Phase 3",
    phaseColor: "#4c44bb",
    phaseFill: "#eeedfc",
    projects: [
      { n: "CNN classifier + FastAPI", d: "h", desc: "Train CNN on CIFAR-10. FastAPI endpoint to accept image upload, return prediction + confidence. Dockerized.", skills: ["CNN", "PyTorch", "FastAPI", "Docker", "AWS"], layer: "First production-style ML API — pattern reused for all models" },
      { n: "Transfer learning fine-tune", d: "h", desc: "Fine-tune ResNet-18 on a custom 5-class dataset. MLflow tracking. Compare from-scratch vs transfer learning.", skills: ["Transfer learning", "PyTorch", "MLflow", "Technical writing"], layer: "Transfer learning is 80% of real-world CV work" },
      { n: "Streamlit model demo", d: "i", desc: "Wrap CNN in Streamlit UI. Image upload → prediction → confidence chart. Deploy to Streamlit Cloud (free).", skills: ["Streamlit", "FastAPI", "Docker", "Python"], layer: "Demos make your work visible — critical for portfolio" },
      { n: "pytest suite for CNN API", d: "i", desc: "Write pytest tests for your FastAPI CNN API: valid image, invalid file type, empty request, latency test.", skills: ["pytest", "FastAPI", "TestClient", "API testing"], layer: "Testing discipline — every API gets a test suite from now on" },
    ],
  },
  {
    m: 13,
    phase: "Phase 3",
    phaseColor: "#4c44bb",
    phaseFill: "#eeedfc",
    projects: [
      { n: "Sentiment analysis API", d: "h", desc: "Fine-tune DistilBERT on IMDB. FastAPI endpoint. pytest suite. Docker. Deployed to EC2. MLflow tracked.", skills: ["Transformers", "PyTorch", "FastAPI", "Docker", "AWS", "pytest"], layer: "Transformer fine-tuning pattern reused in Phase 4" },
      { n: "Architecture Decision Record", d: "i", desc: "Write a formal ADR for Month 12's CNN system. Document: context, decision, alternatives, consequences.", skills: ["ADR", "Technical writing", "Architecture", "Documentation"], layer: "ADR writing standard for senior engineers" },
      { n: "RNN text predictor", d: "h", desc: "Train LSTM to predict next token in text sequence. FastAPI endpoint. Visualize attention weights.", skills: ["RNN", "LSTM", "PyTorch", "FastAPI", "Visualization"], layer: "Sequential modeling intuition for transformer understanding" },
      { n: "Async API benchmark", d: "i", desc: "Convert FastAPI endpoint to async. Load test with Locust. Compare sync vs async throughput. Document results.", skills: ["Async Python", "FastAPI", "Locust", "Performance"], layer: "Async APIs handle 10× more concurrent requests" },
    ],
  },
  {
    m: 14,
    phase: "Phase 3",
    phaseColor: "#4c44bb",
    phaseFill: "#eeedfc",
    projects: [
      { n: "Hyperparameter optimization", d: "h", desc: "Use Optuna to optimize your sentiment model. Log all 50+ trials to MLflow. Find Pareto-optimal config.", skills: ["Optuna", "MLflow", "PyTorch", "Hyperparameter tuning"], layer: "Optuna is the production HPO standard" },
      { n: "DVC versioning system", d: "i", desc: "Use DVC to version dataset + model. Show rollback to previous version in one command. Push to S3 remote.", skills: ["DVC", "Git", "S3", "Model versioning"], layer: "Data + model versioning essential for reproducible ML" },
      { n: "GPU profiling report", d: "i", desc: "Profile your model training: GPU utilization, memory, throughput. Compare batch sizes. Document optimal config.", skills: ["PyTorch", "GPU", "Profiling", "Technical writing"], layer: "GPU optimization critical for Phase 7 AI infrastructure track" },
      { n: "Code quality overhaul", d: "b", desc: "Apply ruff + black + mypy type checking to all Phase 3 projects. Fix all errors. Add to CI via GitHub Actions.", skills: ["ruff", "black", "mypy", "GitHub Actions", "Code quality"], layer: "Code quality automation — CI/CD foundation for Phase 5" },
    ],
  },
  {
    m: 15,
    phase: "Phase 3",
    phaseColor: "#4c44bb",
    phaseFill: "#eeedfc",
    projects: [
      { n: "Production ML API", d: "h", desc: "FastAPI + Docker + EC2 + JWT auth + input validation + structured logging + rate limiting + health check endpoint.", skills: ["FastAPI", "Docker", "AWS", "JWT", "Security", "Logging"], layer: "Production API template used for all future deployments" },
      { n: "Prometheus + Grafana", d: "h", desc: "Add Prometheus metrics to ML API. Grafana dashboard: requests/sec, latency p50/p95, error rate, model confidence drift.", skills: ["Prometheus", "Grafana", "Docker", "Monitoring", "Alerting"], layer: "Monitoring stack extended in Phase 5 for all systems" },
      { n: "React model demo UI", d: "i", desc: "Basic React frontend that calls ML API. Shows prediction, confidence bar, recent history. Deploy to S3 static hosting.", skills: ["React", "FastAPI", "AWS S3", "Frontend", "JavaScript"], layer: "Frontend skills for demos and portfolio visibility" },
      { n: "Technical blog: ML API", d: "i", desc: "Write and publish: 'Building a production ML API with FastAPI and Docker'. Include architecture diagram.", skills: ["Technical writing", "FastAPI", "Docker", "Documentation"], layer: "Third public article — ML engineering audience" },
    ],
  },
  {
    m: 16,
    phase: "Phase 3",
    phaseColor: "#4c44bb",
    phaseFill: "#eeedfc",
    projects: [
      { n: "End-to-end ML system", d: "h", desc: "One system: SQL data → Pandas → PyTorch → FastAPI → Docker → EC2 → Prometheus monitoring. Tests + docs.", skills: ["All Phase 0–3 skills", "Integration", "System thinking"], layer: "Phase 3 capstone — proves cross-phase integration" },
      { n: "Full test suite audit", d: "i", desc: "pytest suite covering all Phase 3 APIs: unit, integration, API, load. Aim for 80%+ coverage.", skills: ["pytest", "Test coverage", "Integration testing", "API testing"], layer: "Testing culture — every future project inherits this standard" },
      { n: "Portfolio README overhaul", d: "b", desc: "Update every GitHub repo with a professional README: architecture diagram, setup, usage, demo link, tech stack.", skills: ["Git", "Documentation", "Markdown", "Portfolio"], layer: "Portfolio presentation quality matters for hiring" },
      { n: "Phase 3 retrospective", d: "i", desc: "Write a private + public retrospective: what worked, what failed, what you'd do differently, what's next.", skills: ["Reflection", "Technical writing", "Communication"], layer: "Reflection habit prevents repeating mistakes" },
    ],
  },
  {
    m: 17,
    phase: "Phase 4",
    phaseColor: "#b84e1a",
    phaseFill: "#fceee6",
    projects: [
      { n: "LLM API wrapper", d: "i", desc: "Python wrapper for OpenAI/Claude API: retry logic, token counting, cost tracking, streaming, rate limit handling.", skills: ["OpenAI API", "Python", "FastAPI", "Token management"], layer: "Reusable wrapper for all Phase 4 LLM projects" },
      { n: "Prompt engineering lab", d: "i", desc: "Test 10 prompt strategies on 5 tasks: zero-shot, few-shot, CoT, role-based, structured output. Document win rates.", skills: ["Prompt engineering", "LLMs", "Evaluation", "Technical writing"], layer: "Prompt quality directly affects RAG and agent performance" },
      { n: "Local LLM with Ollama", d: "h", desc: "Run Mistral-7B locally with Ollama. FastAPI wrapper. Docker. Compare output quality vs API model on 20 prompts.", skills: ["Ollama", "Local inference", "FastAPI", "Docker", "Comparison"], layer: "Local LLMs for cost-sensitive or private deployments" },
      { n: "LLM evaluation framework", d: "i", desc: "Automated test suite: 30 prompts, 3 criteria (accuracy, format, safety). Score 3 different models. Report results.", skills: ["LLMs", "Evaluation", "Python", "Technical writing", "pytest"], layer: "LLM evaluation discipline essential for production AI" },
    ],
  },
  {
    m: 18,
    phase: "Phase 4",
    phaseColor: "#b84e1a",
    phaseFill: "#fceee6",
    projects: [
      { n: "Token budget manager", d: "i", desc: "System that counts tokens before sending, warns when near context limit, truncates intelligently. Unit tested.", skills: ["Token management", "LLMs", "Python", "pytest"], layer: "Token management prevents expensive API errors at scale" },
      { n: "HuggingFace model explorer", d: "i", desc: "Download and test 3 open-source models (Mistral, Phi-3, Gemma). Same 20 prompts. Document quality tradeoffs.", skills: ["HuggingFace", "LLMs", "Evaluation", "Technical writing"], layer: "Model selection awareness for Phase 7 fine-tuning track" },
      { n: "Streaming chat UI", d: "i", desc: "FastAPI + React chat UI with streaming responses. Token counter display. Model selector dropdown.", skills: ["FastAPI", "React", "Streaming", "LLMs", "Docker"], layer: "Streaming UX is standard for all production chatbots" },
      { n: "LLM comparison writeup", d: "i", desc: "Publish: 'GPT-4 vs Claude vs Mistral for X task' — structured comparison with benchmarks. Public article.", skills: ["Technical writing", "LLMs", "Evaluation", "Portfolio"], layer: "Technical comparison articles build AI engineer authority" },
    ],
  },
  {
    m: 19,
    phase: "Phase 4",
    phaseColor: "#b84e1a",
    phaseFill: "#fceee6",
    projects: [
      { n: "Semantic search engine", d: "h", desc: "1000 documents → embed → store in Chroma → FastAPI search endpoint → React UI. Dockerized and EC2 deployed.", skills: ["Embeddings", "Chroma", "FastAPI", "React", "Docker", "SQL"], layer: "Semantic search is the foundation of all RAG systems" },
      { n: "Duplicate detector", d: "i", desc: "Find near-duplicate documents in a dataset using cosine similarity on embeddings. Report similarity scores.", skills: ["Embeddings", "Chroma", "Pandas", "Similarity search"], layer: "Embedding-based deduplication used in data pipeline quality" },
      { n: "AI recommendation system", d: "h", desc: "User history → embeddings → Chroma → recommend top-5 similar items. FastAPI + Streamlit UI.", skills: ["Embeddings", "Chroma", "FastAPI", "Streamlit", "SQL"], layer: "Recommendation pattern used in production AI products" },
      { n: "Embedding model comparison", d: "i", desc: "Compare text-embedding-3-small vs sentence-transformers on retrieval quality. Measure with 50 test queries.", skills: ["Embeddings", "Evaluation", "Python", "Technical writing"], layer: "Embedding model choice affects all RAG performance" },
    ],
  },
  {
    m: 20,
    phase: "Phase 4",
    phaseColor: "#b84e1a",
    phaseFill: "#fceee6",
    projects: [
      { n: "PDF chatbot (RAG v1)", d: "h", desc: "Upload PDF → chunk → embed → Chroma → retrieve → generate with source citations. FastAPI + Streamlit UI.", skills: ["RAG", "LangChain", "Chroma", "FastAPI", "Streamlit", "Docker"], layer: "Basic RAG pipeline — foundation for advanced RAG" },
      { n: "Chunking benchmark", d: "i", desc: "Compare fixed-size, sentence, recursive, semantic chunking on 20 test questions. Measure retrieval precision@5.", skills: ["Chunking", "RAG", "Evaluation", "Python", "Technical writing"], layer: "Chunking strategy affects RAG quality significantly" },
      { n: "RAG quality evaluator", d: "h", desc: "Use LLM-as-judge to score RAG answers: faithfulness, answer relevance, context precision. Automated test suite.", skills: ["RAG", "LLMs", "Evaluation", "Python", "pytest"], layer: "RAG evaluation essential before production deployment" },
      { n: "RAG architecture article", d: "i", desc: "Publish: 'How RAG works — from chunking to generation'. Include architecture diagrams and code examples.", skills: ["Technical writing", "RAG", "Architecture", "Documentation"], layer: "Fourth public article — RAG audience is large and engaged" },
    ],
  },
  {
    m: 21,
    phase: "Phase 4",
    phaseColor: "#b84e1a",
    phaseFill: "#fceee6",
    projects: [
      { n: "Advanced RAG system", d: "h", desc: "Hybrid search (BM25+vector) + cross-encoder reranking + context compression + streaming. Production-ready.", skills: ["Advanced RAG", "LangChain", "Qdrant", "FastAPI", "Docker", "Monitoring"], layer: "Production RAG — hybrid search improves recall by 20–40%" },
      { n: "Knowledge base AI", d: "h", desc: "50+ document knowledge base. Metadata filtering by doc type/date. Citations in responses. SQL for structured queries.", skills: ["RAG", "Qdrant", "SQL", "FastAPI", "Docker", "LangChain"], layer: "Real-world RAG use case — portfolio centerpiece" },
      { n: "RAG vs fine-tuning study", d: "i", desc: "Test same task with RAG vs fine-tuned model. Document when each is better. Decision framework.", skills: ["RAG", "Fine-tuning", "LLMs", "Technical writing", "Evaluation"], layer: "Decision framework used in every AI system design" },
      { n: "RAG system documentation", d: "i", desc: "Full technical docs for Knowledge Base AI: API spec (OpenAPI), deployment guide, security considerations.", skills: ["Technical writing", "API docs", "Architecture", "Security"], layer: "Documentation quality signals engineering maturity" },
    ],
  },
  {
    m: 22,
    phase: "Phase 4",
    phaseColor: "#b84e1a",
    phaseFill: "#fceee6",
    projects: [
      { n: "Tool-calling agent", d: "h", desc: "Agent with 4 tools: web search, SQL query, file read, calculator. LangGraph orchestration. Logged + tested.", skills: ["AI agents", "Tool calling", "LangGraph", "SQL", "LLMs", "pytest"], layer: "Tool calling is the core skill for all production agents" },
      { n: "ReAct reasoning agent", d: "h", desc: "ReAct from scratch (no framework shortcuts). Solve 10 multi-step reasoning tasks. Log thought/action/observation chains.", skills: ["ReAct", "Agents", "LLMs", "Python", "Evaluation"], layer: "Understanding ReAct prevents agent debugging blindness" },
      { n: "Agent memory system", d: "h", desc: "Short-term (ConversationBufferMemory) + long-term (vector recall from Chroma) + summary buffer. Full test suite.", skills: ["Agent memory", "Chroma", "LangChain", "LLMs", "pytest"], layer: "Memory architecture used in all serious production agents" },
      { n: "Agent evaluation suite", d: "i", desc: "Automated benchmark: 30 tasks, measure completion rate, step count, tool usage correctness, answer quality.", skills: ["Evaluation", "Agents", "LLMs", "Python", "Technical writing"], layer: "Agent evals are how you know if changes improved things" },
    ],
  },
  {
    m: 23,
    phase: "Phase 4",
    phaseColor: "#b84e1a",
    phaseFill: "#fceee6",
    projects: [
      { n: "Voice assistant", d: "h", desc: "Record audio → Whisper transcription → LLM response → TTS audio output. FastAPI. Docker. Deployed.", skills: ["Whisper", "TTS", "LLMs", "FastAPI", "Docker", "AWS"], layer: "Multimodal pipeline pattern for voice-enabled AI apps" },
      { n: "Multi-agent workflow", d: "h", desc: "3 agents: Researcher (web search) → Writer (drafts content) → Editor (reviews + scores). LangGraph graph.", skills: ["Multi-agent", "LangGraph", "LLMs", "Tool calling", "Python"], layer: "Multi-agent architecture for complex automation tasks" },
      { n: "Prompt injection defense lab", d: "i", desc: "Write 20 prompt injection attacks. Build a sanitization/detection layer. Show blocked vs passed. Documented.", skills: ["AI security", "Prompt injection", "LLMs", "Testing", "Security"], layer: "Security testing habit for every LLM application" },
      { n: "Multimodal chatbot", d: "h", desc: "Accepts text + image input. Vision API for image understanding. Text LLM for response. Streamlit UI.", skills: ["Vision APIs", "LLMs", "Streamlit", "FastAPI", "Docker"], layer: "Multimodal is the direction of all production AI systems" },
    ],
  },
  {
    m: 24,
    phase: "Phase 4",
    phaseColor: "#b84e1a",
    phaseFill: "#fceee6",
    projects: [
      { n: "Secure production AI app", d: "h", desc: "All in one: JWT auth + rate limiting + prompt injection defense + input sanitization + OWASP check + monitoring.", skills: ["AI security", "FastAPI", "Docker", "AWS", "Monitoring", "LLMs", "SQL"], layer: "Phase 4 security capstone — proves AI security competency" },
      { n: "AI red teaming report", d: "i", desc: "Structured adversarial test of your own AI app. Document 10 attack attempts, what worked, what didn't, fixes applied.", skills: ["AI red teaming", "Security", "LLMs", "Documentation"], layer: "Red teaming is a core AI safety engineering skill" },
      { n: "Phase 4 portfolio writeup", d: "i", desc: "Comprehensive GitHub README and blog post covering all Phase 4 projects. Architecture diagrams, demo links, lessons.", skills: ["Technical writing", "Portfolio", "Documentation", "Communication"], layer: "Phase 4 portfolio content is your strongest AI engineer signal" },
      { n: "Interview prep start", d: "i", desc: "Start Neetcode 75. Complete first 15 problems. Set up daily 30-min DSA habit. Track on LeetCode profile.", skills: ["DSA", "LeetCode", "Python", "Problem solving"], layer: "Interview prep starts now — needs 6+ months of consistent practice" },
    ],
  },
  {
    m: 25,
    phase: "Phase 5",
    phaseColor: "#1355a0",
    phaseFill: "#e5effc",
    projects: [
      { n: "Kubernetes deployment", d: "h", desc: "Deploy Phase 4 AI app to Kubernetes. Pods, deployment, ClusterIP + LoadBalancer service, configmap, secrets.", skills: ["Kubernetes", "Docker", "AWS EKS", "YAML", "Networking"], layer: "K8s is the production orchestration standard for AI systems" },
      { n: "Terraform infrastructure", d: "h", desc: "IaC for full stack: VPC, EC2, RDS, S3, IAM roles, EKS cluster, security groups. All in Terraform.", skills: ["Terraform", "IaC", "AWS", "Security", "Git"], layer: "IaC ensures reproducible, auditable infrastructure" },
      { n: "System design case study", d: "i", desc: "Design architecture for your AI app at 10k concurrent users. Document choices, tradeoffs, bottlenecks, costs.", skills: ["System design", "Architecture", "Distributed systems", "Technical writing"], layer: "System design thinking applied to real-world scaling" },
      { n: "Kubernetes docs + runbook", d: "i", desc: "Document your K8s setup: architecture diagram, kubectl cheatsheet, troubleshooting runbook for 5 failure scenarios.", skills: ["Technical writing", "Kubernetes", "Architecture", "Documentation"], layer: "Runbooks show operational maturity — important for senior roles" },
    ],
  },
  {
    m: 26,
    phase: "Phase 5",
    phaseColor: "#1355a0",
    phaseFill: "#e5effc",
    projects: [
      { n: "Full CI/CD pipeline", d: "h", desc: "GitHub Actions: lint (ruff) → test (pytest) → build Docker → push to ECR → deploy to EKS. On every push to main.", skills: ["GitHub Actions", "CI/CD", "Docker", "ECR", "EKS", "pytest"], layer: "CI/CD is the foundation of professional software delivery" },
      { n: "Automated test suite (80%+)", d: "h", desc: "Unit + integration + API + contract tests for your AI API. Coverage report in CI. Fail pipeline if below 80%.", skills: ["pytest", "Test coverage", "Integration testing", "CI/CD"], layer: "Test coverage as a pipeline gate — professional standard" },
      { n: "Load testing with Locust", d: "i", desc: "Load test your AI API to find breaking points. Test at 10, 100, 500 concurrent users. Document results.", skills: ["Locust", "Load testing", "Performance", "AWS"], layer: "Load testing reveals scaling limits before users do" },
      { n: "Deployment pipeline docs", d: "i", desc: "Document CI/CD pipeline: flowchart, every step explained, failure scenarios and how to recover.", skills: ["Technical writing", "CI/CD", "Documentation", "Architecture"], layer: "Pipeline documentation essential for team environments" },
    ],
  },
  {
    m: 27,
    phase: "Phase 5",
    phaseColor: "#1355a0",
    phaseFill: "#e5effc",
    projects: [
      { n: "Full monitoring stack", d: "h", desc: "Prometheus + Grafana on Kubernetes. Dashboards: requests, latency p50/p95/p99, error rate, LLM token usage, pod CPU/memory.", skills: ["Prometheus", "Grafana", "Kubernetes", "Alerting", "LLMs"], layer: "Monitoring stack used for all production systems" },
      { n: "HPA auto-scaling setup", d: "h", desc: "Kubernetes HPA on CPU and custom Prometheus metric. Load test to trigger scaling. Verify pods spin up.", skills: ["Kubernetes HPA", "Auto-scaling", "Prometheus", "Locust"], layer: "Auto-scaling is how production AI handles traffic spikes" },
      { n: "SLO/SLI definition", d: "i", desc: "Define SLOs for your AI API (availability, latency, error rate). Measure current SLIs. Alert when SLO is breached.", skills: ["SLOs", "SLIs", "Prometheus", "Alertmanager", "Documentation"], layer: "SLOs are the contractual obligations of production systems" },
      { n: "Capacity planning report", d: "i", desc: "Estimate infra cost at 100/1k/10k/100k users. Identify scaling inflection points. Optimization recommendations.", skills: ["System design", "AWS pricing", "Capacity planning", "Technical writing"], layer: "Cost-aware engineering is valued at senior level" },
    ],
  },
  {
    m: 28,
    phase: "Phase 5",
    phaseColor: "#1355a0",
    phaseFill: "#e5effc",
    projects: [
      { n: "Full production infrastructure", d: "h", desc: "Everything live: Terraform + EKS + CI/CD + Prometheus + Grafana + HPA + AI app + RDS + S3. All integrated.", skills: ["All Phase 5 skills", "Kubernetes", "Terraform", "CI/CD", "Monitoring"], layer: "Phase 5 capstone — full production-grade infrastructure" },
      { n: "Disaster recovery test", d: "i", desc: "Simulate 3 failures: pod crash, node failure, DB connection loss. Verify recovery. Document RTO and RPO.", skills: ["Kubernetes", "Reliability", "AWS", "Documentation", "Chaos engineering"], layer: "DR testing proves reliability beyond monitoring metrics" },
      { n: "Full architecture diagram", d: "i", desc: "One diagram showing every component from EC2/K8s to LLM API to monitoring. Explain costs and tradeoffs.", skills: ["Architecture", "Technical writing", "System design", "Diagrams"], layer: "Architecture portfolios differentiate senior engineers" },
      { n: "Phase 5 article", d: "i", desc: "Publish: 'How I built production Kubernetes infrastructure for an AI system'. Include Terraform and GitHub Actions.", skills: ["Technical writing", "Kubernetes", "CI/CD", "Portfolio"], layer: "Fifth public article — DevOps + AI crossover audience" },
    ],
  },
  {
    m: 29,
    phase: "Phase 6",
    phaseColor: "#902020",
    phaseFill: "#fceaea",
    projects: [
      { n: "OWASP API security audit", d: "h", desc: "Audit all Phase 3–4 FastAPI endpoints against OWASP Top 10. Document every finding with severity + remediation.", skills: ["OWASP", "API security", "FastAPI", "Pentesting", "Documentation"], layer: "Security audit pattern used professionally" },
      { n: "Linux hardening", d: "i", desc: "Apply CIS Benchmark Level 1 hardening to EC2 instance. Disable unnecessary services. Verify with Lynis scanner.", skills: ["Linux", "CIS Benchmark", "AWS", "Lynis", "Documentation"], layer: "Hardened servers are the baseline of production security" },
      { n: "JWT + RBAC implementation", d: "h", desc: "Full auth system: JWT with refresh tokens, role-based access control (admin/user/readonly) on your AI API.", skills: ["JWT", "RBAC", "FastAPI", "Security", "pytest"], layer: "Auth system pattern reused across all production services" },
      { n: "PortSwigger labs (5 completed)", d: "i", desc: "Complete 5 labs on portswigger.net/web-security: SQL injection, XSS, CSRF, IDOR, access control. Document each.", skills: ["Pentesting", "Web security", "OWASP", "PortSwigger"], layer: "Hands-on attack practice — security theory without hands-on is useless" },
    ],
  },
  {
    m: 30,
    phase: "Phase 6",
    phaseColor: "#902020",
    phaseFill: "#fceaea",
    projects: [
      { n: "STRIDE threat model", d: "i", desc: "Apply STRIDE framework to your AI system. Identify all attack surfaces, threats, existing mitigations, gaps.", skills: ["Threat modeling", "STRIDE", "Security", "Documentation"], layer: "Threat models are the security foundation of system design" },
      { n: "OWASP practical lab", d: "h", desc: "Install Juice Shop or DVWA locally. Perform and document 5 attacks: SQLi, XSS, broken auth, IDOR, SSRF.", skills: ["Pentesting", "OWASP", "Web security", "Tools"], layer: "Offensive security knowledge makes better defensive engineers" },
      { n: "Secrets management overhaul", d: "h", desc: "Replace all env-var secrets with AWS Secrets Manager or HashiCorp Vault. Update CI/CD to fetch at runtime.", skills: ["Secrets management", "AWS Secrets Manager", "Vault", "Terraform", "CI/CD"], layer: "Production secrets management — no more .env files in repos" },
      { n: "Security baseline docs", d: "i", desc: "Document your security baseline: what's hardened, what isn't, known risks, remediation timeline.", skills: ["Security documentation", "Risk assessment", "Communication"], layer: "Security documentation is required for compliance + client trust" },
    ],
  },
  {
    m: 31,
    phase: "Phase 6",
    phaseColor: "#902020",
    phaseFill: "#fceaea",
    projects: [
      { n: "AWS Security Hub audit", d: "h", desc: "Enable Security Hub + GuardDuty. Review all findings. Fix critical/high findings. Document what was found.", skills: ["AWS Security Hub", "GuardDuty", "Cloud security", "IAM", "Documentation"], layer: "Cloud security tooling used at every professional AWS deployment" },
      { n: "Security monitoring dashboard", d: "h", desc: "Grafana dashboards: failed auth attempts, unusual IP patterns, error spikes, rate limit hits, anomaly detection.", skills: ["Grafana", "Prometheus", "Security", "Alerting", "Kubernetes"], layer: "Security monitoring extends Phase 5 observability stack" },
      { n: "Container security scan", d: "i", desc: "Scan all Docker images with Trivy or Grype. Fix critical CVEs. Add image scanning to CI/CD pipeline.", skills: ["Container security", "Docker", "CI/CD", "Trivy", "Security"], layer: "Container security gaps are a top cloud attack vector" },
      { n: "Incident response runbook", d: "i", desc: "Step-by-step playbooks for 3 scenarios: data breach, DDoS attack, compromised IAM credentials.", skills: ["Incident response", "Security", "Documentation", "Communication"], layer: "IR runbooks are required for any professional security posture" },
    ],
  },
  {
    m: 32,
    phase: "Phase 6",
    phaseColor: "#902020",
    phaseFill: "#fceaea",
    projects: [
      { n: "Full pentest report", d: "h", desc: "Structured pentest of your AI application: scope, methodology, 8+ findings with CVSS scores, evidence, remediation.", skills: ["Pentesting", "OWASP", "Security", "Documentation", "AI security"], layer: "Pentest report is the gold standard security portfolio artifact" },
      { n: "Hardened AI deployment v2", d: "h", desc: "Redeploy AI app with all security fixes: hardened Linux, OWASP fixes, secrets manager, RBAC, container scanning.", skills: ["All security skills", "Docker", "Kubernetes", "AWS", "FastAPI"], layer: "Hardened deployment demonstrates full security stack integration" },
      { n: "Stakeholder security brief", d: "i", desc: "Write a 2-page non-technical security summary for a hypothetical CTO. Current state, risks, improvements made.", skills: ["Communication", "Technical writing", "Security", "Leadership"], layer: "Non-technical communication is required at senior level" },
      { n: "Security blog post", d: "i", desc: "Publish: 'How I secured my AI application against OWASP LLM Top 10'. Practical, with code examples.", skills: ["Technical writing", "AI security", "Portfolio", "Communication"], layer: "Sixth public article — AI security niche has high demand" },
    ],
  },
  {
    m: 33,
    phase: "Phase 7",
    phaseColor: "#4a7a10",
    phaseFill: "#eaf3de",
    projects: [
      { n: "Flagship project kickoff", d: "h", desc: "Define scope, architecture, and milestones for your flagship project. Write ADR. Push week 1 working code to GitHub.", skills: ["All phases", "Architecture", "Planning", "Git", "Technical writing"], layer: "Flagship must touch all 8 phases in one integrated system" },
      { n: "Open source contribution #1", d: "h", desc: "Find an AI/data engineering OSS project. Submit a meaningful PR (feature, bug fix, or docs). Not a typo fix.", skills: ["Git", "Open source", "Communication", "Specialization"], layer: "OSS contributions are proof of engineering quality at scale" },
      { n: "Neetcode 75 progress", d: "i", desc: "Complete Neetcode 75 problems 16–40. Focus on trees, graphs, dynamic programming fundamentals.", skills: ["DSA", "LeetCode", "Python", "Problem solving"], layer: "Interview prep — 6 months consistent practice for readiness" },
      { n: "Blog series post 1", d: "i", desc: "Publish: 'Architecture of my flagship AI project'. Deep dive into the system design and every layer of the stack.", skills: ["Technical writing", "Architecture", "Communication", "Portfolio"], layer: "Blog series builds authority in your specialization niche" },
    ],
  },
  {
    m: 34,
    phase: "Phase 7",
    phaseColor: "#4a7a10",
    phaseFill: "#eaf3de",
    projects: [
      { n: "Flagship project core build", d: "h", desc: "Build the full core: data pipeline + ML model + LLM layer + FastAPI + Docker + cloud deployed + Prometheus.", skills: ["All Phase 0–7 skills", "Integration", "Engineering"], layer: "This project is your proof of the entire roadmap" },
      { n: "Freelance or consulting project", d: "h", desc: "Deliver a small paid or pro bono AI project for a real client or organization. Document the engagement.", skills: ["Real-world delivery", "Communication", "Client work", "Specialization"], layer: "Real client work signals employability beyond side projects" },
      { n: "Blog series post 2", d: "i", desc: "Publish: technical deep dive into the hardest decision in your flagship project. Why that choice, alternatives rejected.", skills: ["Technical writing", "Deep dive", "Communication"], layer: "Post 2 shows intellectual depth — attracts senior audience" },
      { n: "Neetcode 75 progress", d: "i", desc: "Complete problems 41–60. Focus on heaps, backtracking, graphs advanced.", skills: ["DSA", "LeetCode", "Python"], layer: "Continuing interview prep consistency" },
    ],
  },
  {
    m: 35,
    phase: "Phase 7",
    phaseColor: "#4a7a10",
    phaseFill: "#eaf3de",
    projects: [
      { n: "Flagship project production", d: "h", desc: "Full production: Kubernetes + CI/CD + monitoring + security + all tests passing + complete documentation. Live.", skills: ["All phases", "Kubernetes", "CI/CD", "Security", "Monitoring"], layer: "Production flagship = complete proof of engineering capability" },
      { n: "Portfolio website", d: "i", desc: "Personal site: projects, skills, blog, GitHub link, contact. Deployed to Vercel or GitHub Pages. Professional design.", skills: ["React", "HTML/CSS", "Vercel", "Portfolio", "Personal brand"], layer: "Portfolio site is your professional storefront" },
      { n: "Blog series post 3", d: "i", desc: "Publish: 'Lessons learned building a full-stack AI system'. Honest — what failed, what surprised you, what you'd change.", skills: ["Reflection", "Technical writing", "Honesty", "Communication"], layer: "Post 3 builds trust — honest lessons resonate more than polished success" },
      { n: "Neetcode 75 completion", d: "i", desc: "Complete Neetcode 75 (problems 61–75). Full review pass on weak areas. Mock interview practice.", skills: ["DSA", "LeetCode", "Mock interviews", "Python"], layer: "Neetcode 75 completion signals technical interview readiness" },
    ],
  },
  {
    m: 36,
    phase: "Phase 7",
    phaseColor: "#4a7a10",
    phaseFill: "#eaf3de",
    projects: [
      { n: "Flagship project final", d: "h", desc: "Final polish: refactor weak points, improve docs, add demo video (3 min), publish detailed case study on GitHub.", skills: ["All phases", "Refactoring", "Documentation", "Video", "Portfolio"], layer: "Best work public = strongest signal to any technical employer" },
      { n: "Public demo day", d: "i", desc: "LinkedIn post, GitHub showcase, Discord communities, Reddit. Share flagship project. Respond to every comment.", skills: ["Communication", "Marketing", "Community", "Networking"], layer: "Visibility is earned — great work in private helps no one" },
      { n: "Resume + LinkedIn final", d: "b", desc: "Update everything with real skills. Project descriptions focus on impact and systems, not tools. ATS-optimized.", skills: ["Communication", "Portfolio", "Personal brand"], layer: "Job application materials reflect 36 months of real work" },
      { n: "12-month forward plan", d: "b", desc: "Write a private + public plan: specialization depth goal, target companies, salary range, skills still to develop.", skills: ["Planning", "Self-assessment", "Goal setting"], layer: "The map is never done — next chapter starts immediately" },
    ],
  },
];

export const refs: RefSection[] = [
  {
    phase: "Phase 0 — Python + Systems",
    items: [
      { n: "CS50P (Harvard)", url: "https://cs50.harvard.edu/python", type: "Course", desc: "Harvard's free Python course. Best structured intro. Covers all fundamentals with real projects." },
      { n: "Automate the Boring Stuff", url: "https://automatetheboringstuff.com", type: "Book (free)", desc: "Free online book. Best practical Python introduction. Shows real-world automation use cases." },
      { n: "Pro Git Book", url: "https://git-scm.com/book", type: "Book (free)", desc: "The definitive free Git reference. Read chapters 1–3 deeply, rest as reference." },
      { n: "GitHub Skills", url: "https://skills.github.com", type: "Interactive", desc: "Free interactive GitHub courses. Covers branches, PRs, Actions, Codespaces." },
      { n: "Linux Journey", url: "https://linuxjourney.com", type: "Course (free)", desc: "Best free Linux learning path. Covers command line, permissions, networking, scripting." },
      { n: "SQLZoo", url: "https://sqlzoo.net", type: "Interactive (free)", desc: "Best free interactive SQL practice. Covers all SQL from basics to window functions." },
      { n: "Use The Index, Luke", url: "https://use-the-index-luke.com", type: "Book (free)", desc: "Free deep dive into SQL performance and indexes. Read in Phase 2, bookmark now." },
      { n: "Corey Schafer Python (YouTube)", url: "https://youtube.com/@coreyms", type: "Video (free)", desc: "Best Python tutorial channel. OOP, decorators, generators, virtual environments series." },
    ],
  },
  {
    phase: "Phase 1 — Data Science",
    items: [
      { n: "Kaggle Learn", url: "https://kaggle.com/learn", type: "Course (free)", desc: "Free micro-courses on Pandas, ML, SQL, feature engineering. Best hands-on intro." },
      { n: "StatQuest with Josh Starmer", url: "https://youtube.com/@statquest", type: "Video (free)", desc: "Best YouTube channel for statistics and ML intuition. Watch entire statistics + ML series." },
      { n: "Fast.ai Practical ML", url: "https://course.fast.ai", type: "Course (free)", desc: "World-class free ML course. Top-down approach. Real projects from day one." },
      { n: "Andrew Ng ML Specialization", url: "https://coursera.org/specializations/machine-learning-introduction", type: "Course (audit free)", desc: "Audit for free. Best mathematical foundation for linear/logistic regression and neural nets." },
      { n: "Scikit-learn User Guide", url: "https://scikit-learn.org/stable/user_guide.html", type: "Docs (free)", desc: "Official docs are excellent. Read each algorithm's section when you use it." },
      { n: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course", type: "Course (free)", desc: "Free Google ML course with TensorFlow. Use for concept reinforcement, not as primary." },
      { n: "Python for Data Analysis", url: "https://wesmckinney.com/book", type: "Book (free online)", desc: "Official Pandas book by the creator. Free online edition. Best Pandas deep reference." },
    ],
  },
  {
    phase: "Phase 2 — Data Engineering + Cloud",
    items: [
      { n: "DataTalks.Club DE Zoomcamp", url: "https://github.com/DataTalksClub/data-engineering-zoomcamp", type: "Course (free)", desc: "Best free data engineering course. Covers Docker, Postgres, Airflow, Spark, GCP. GitHub repo." },
      { n: "Apache Airflow Docs", url: "https://airflow.apache.org/docs", type: "Docs (free)", desc: "Official Airflow documentation. Read the core concepts section before writing DAGs." },
      { n: "Docker Get Started", url: "https://docs.docker.com/get-started", type: "Docs (free)", desc: "Official Docker tutorial. Complete all 9 parts. Covers basics to multi-container apps." },
      { n: "Play with Docker", url: "https://labs.play-with-docker.com", type: "Interactive (free)", desc: "Free browser-based Docker environment. No installation needed. Practice commands live." },
      { n: "AWS Free Tier", url: "https://aws.amazon.com/free", type: "Platform (free)", desc: "12 months free tier. EC2 t2.micro, S3 5GB, RDS free tier. Essential for hands-on practice." },
      { n: "AWS Skill Builder", url: "https://skillbuilder.aws", type: "Course (free)", desc: "Hundreds of free AWS courses. Cloud Practitioner path is excellent for foundations." },
      { n: "Cloud Resume Challenge", url: "https://cloudresumechallenge.dev", type: "Project (free)", desc: "Free guided project: build a resume site on AWS with all cloud services. Great portfolio piece." },
      { n: "TechWorld with Nana (YouTube)", url: "https://youtube.com/@TechWorldwithNana", type: "Video (free)", desc: "Best Docker, Kubernetes, and DevOps tutorial channel. Watch Docker and Kubernetes series." },
    ],
  },
  {
    phase: "Phase 3 — ML Engineering",
    items: [
      { n: "Andrej Karpathy — Neural Nets Zero to Hero", url: "https://youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", type: "Video (free)", desc: "The best free deep learning series. Builds neural nets from scratch. Essential viewing." },
      { n: "Dive into Deep Learning (d2l.ai)", url: "https://d2l.ai", type: "Book (free)", desc: "Best free deep learning textbook. Interactive, code-first, covers everything from basics to transformers." },
      { n: "PyTorch Official Tutorials", url: "https://pytorch.org/tutorials", type: "Docs (free)", desc: "Official PyTorch tutorials are excellent. Complete 'Learn the Basics' and '60-min Blitz' first." },
      { n: "Fast.ai Deep Learning Part 1", url: "https://course.fast.ai", type: "Course (free)", desc: "Best practical deep learning course. Covers CNNs, transfer learning, NLP, deployment." },
      { n: "Made With ML", url: "https://madewithml.com", type: "Course (free)", desc: "Best free MLOps course. Covers the full ML engineering lifecycle with real production practices." },
      { n: "MLflow Documentation", url: "https://mlflow.org/docs/latest/index.html", type: "Docs (free)", desc: "Official MLflow docs. Read quickstart + tracking + model registry sections." },
      { n: "FastAPI Documentation", url: "https://fastapi.tiangolo.com", type: "Docs (free)", desc: "Best API framework documentation anywhere. Read the full tutorial sequentially." },
      { n: "HuggingFace NLP Course", url: "https://huggingface.co/learn/nlp-course", type: "Course (free)", desc: "Best free NLP and transformer course. Covers fine-tuning, tokenizers, datasets, deployment." },
    ],
  },
  {
    phase: "Phase 4 — AI Engineering",
    items: [
      { n: "Prompt Engineering Guide", url: "https://promptingguide.ai", type: "Guide (free)", desc: "Comprehensive free guide covering all prompt engineering techniques with examples." },
      { n: "OpenAI Cookbook", url: "https://github.com/openai/openai-cookbook", type: "Repo (free)", desc: "Official OpenAI examples and guides. Cover RAG, function calling, streaming, fine-tuning." },
      { n: "LangChain Documentation", url: "https://python.langchain.com/docs", type: "Docs (free)", desc: "Official LangChain docs. Start with LCEL (LangChain Expression Language) for modern usage." },
      { n: "LangGraph Documentation", url: "https://langchain-ai.github.io/langgraph", type: "Docs (free)", desc: "Official LangGraph docs for building agent workflows. Best framework for complex agents." },
      { n: "Chroma Documentation", url: "https://docs.trychroma.com", type: "Docs (free)", desc: "Chroma vector database docs. Simple, fast for development. Read quickstart fully." },
      { n: "Qdrant Documentation", url: "https://qdrant.tech/documentation", type: "Docs (free)", desc: "Qdrant production vector DB docs. Read Getting Started and Concepts sections." },
      { n: "Andrej Karpathy — Let's Build GPT", url: "https://youtu.be/kCc8FmEb1nY", type: "Video (free)", desc: "Build GPT from scratch. Best video for transformer internals. 2 hours, extremely dense." },
      { n: "OWASP LLM Top 10", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications", type: "Guide (free)", desc: "Official OWASP security framework for LLM applications. Required reading for AI security." },
    ],
  },
  {
    phase: "Phase 5 — DevOps",
    items: [
      { n: "Kubernetes Official Docs", url: "https://kubernetes.io/docs", type: "Docs (free)", desc: "Official K8s docs. Complete the 'Learn Kubernetes Basics' interactive tutorial first." },
      { n: "TechWorld with Nana K8s (YouTube)", url: "https://youtube.com/@TechWorldwithNana", type: "Video (free)", desc: "Best free Kubernetes course on YouTube. Clear explanations, hands-on examples." },
      { n: "HashiCorp Learn (Terraform)", url: "https://developer.hashicorp.com/terraform/tutorials", type: "Tutorial (free)", desc: "Official Terraform tutorials. Complete AWS path: covers providers, state, modules, workspaces." },
      { n: "GitHub Actions Docs", url: "https://docs.github.com/en/actions", type: "Docs (free)", desc: "Official GitHub Actions documentation. Read Quickstart + Understanding Workflows." },
      { n: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer", type: "Repo (free, 260k stars)", desc: "Best free system design resource. Covers all distributed systems concepts with diagrams." },
      { n: "Prometheus Docs", url: "https://prometheus.io/docs", type: "Docs (free)", desc: "Official Prometheus docs. Read Getting Started and Data Model sections first." },
      { n: "Grafana Docs", url: "https://grafana.com/docs/grafana/latest", type: "Docs (free)", desc: "Official Grafana docs. Covers dashboards, panels, alerts, data sources." },
    ],
  },
  {
    phase: "Phase 6 — Security",
    items: [
      { n: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", type: "Course (free)", desc: "THE best free web security learning resource. Covers all OWASP topics with labs. Exceptional quality." },
      { n: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten", type: "Guide (free)", desc: "Official OWASP Top 10. Read every item with examples. The security bible for web APIs." },
      { n: "TryHackMe", url: "https://tryhackme.com", type: "Platform (free tier)", desc: "Free tier has many rooms. Complete 'Pre-Security' and 'Web Fundamentals' paths for free." },
      { n: "AWS Security Docs", url: "https://docs.aws.amazon.com/security", type: "Docs (free)", desc: "Official AWS security documentation. IAM best practices, GuardDuty, Security Hub guides." },
      { n: "HashiCorp Vault Docs", url: "https://developer.hashicorp.com/vault/docs", type: "Docs (free)", desc: "Official Vault docs for secrets management. Read Getting Started and Secrets Engines." },
      { n: "Linux Hardening Guide (CIS)", url: "https://www.cisecurity.org/cis-benchmarks", type: "Guide (free)", desc: "Free CIS Benchmarks for Linux and AWS. The industry standard hardening reference." },
    ],
  },
  {
    phase: "Phase 7 — Specialization + Interview",
    items: [
      { n: "Neetcode.io (DSA)", url: "https://neetcode.io", type: "Platform (free)", desc: "Best free curated LeetCode list. Neetcode 150 covers everything needed for AI/ML engineer interviews." },
      { n: "Tech Interview Handbook", url: "https://techinterviewhandbook.org", type: "Guide (free)", desc: "Free comprehensive tech interview guide. Covers coding, system design, behavioral questions." },
      { n: "ByteByteGo (YouTube)", url: "https://youtube.com/@ByteByteGo", type: "Video (free)", desc: "Best YouTube channel for system design interview prep. Short, visual, accurate." },
      { n: "CS224n — NLP with Deep Learning", url: "https://youtube.com/playlist?list=PLoROMvodv4rMFqRtEuo6SGjY4XbRIVx76", type: "Course (free)", desc: "Stanford's free NLP course on YouTube. Best deep dive into transformers and LLMs." },
      { n: "Fast.ai — Advanced Deep Learning", url: "https://course.fast.ai/Lessons/part2.html", type: "Course (free)", desc: "Fast.ai Part 2: build diffusion models from scratch. For AI infrastructure track." },
      { n: "HuggingFace Fine-tuning Docs", url: "https://huggingface.co/docs/transformers/training", type: "Docs (free)", desc: "Official HuggingFace fine-tuning guide. Covers LoRA, PEFT, QLoRA with examples." },
    ],
  },
];

export const fieldPrecision: FieldPrecisionItem[] = [
  {
    title: "Python",
    time: "Master throughout",
    sections: {
      deep: ["Functions, closures, decorators", "OOP — classes, inheritance, dataclasses", "Error handling patterns", "Type hints everywhere", "List comprehensions, generators, itertools", "Virtual environments + packaging", "async/await for concurrent APIs", "pytest — fixtures, mocking, parametrize", "Context managers (with statement)", "File I/O and pathlib"],
      integrate: ["Multiprocessing basics", "subprocess module", "argparse for CLIs", "logging module", "dataclasses vs Pydantic"],
      skip: ["Metaclasses (never needed in practice)", "C extension writing", "Custom import hooks", "Deep concurrency patterns (asyncio internals)", "Complex design patterns (over-engineering)"],
    },
    why: "Python is your primary language. Go deep on everything you use daily. Skip language internals that never surface in data/AI engineering work.",
  },
  {
    title: "SQL",
    time: "Deep in Phase 0–2, maintain throughout",
    sections: {
      deep: ["All JOIN types (inner, left, right, full, cross, self)", "GROUP BY + HAVING", "Window functions — ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, NTILE", "Aggregate window functions — SUM/AVG/COUNT OVER", "CTEs — simple and recursive", "Subqueries — correlated and non-correlated", "Indexes — B-tree, what they are, when to add", "EXPLAIN ANALYZE — read execution plans", "Schema design — normalization, foreign keys, constraints", "Transactions — BEGIN, COMMIT, ROLLBACK, isolation levels"],
      integrate: ["Partitioning large tables", "Materialized views", "Replication concepts", "Full-text search basics"],
      skip: ["Stored procedures (rarely needed in modern data stacks)", "Triggers (antipattern in most data engineering)", "Database administration internals", "Advanced query planner tuning", "OLAP cube modeling"],
    },
    why: "SQL is a compounding skill. Everything from data engineering to RAG retrieval to production APIs touches SQL. Master the analytical layer; skip the DBA layer.",
  },
  {
    title: "Statistics",
    time: "Deep in Phase 1, maintain for ML evaluation",
    sections: {
      deep: ["Descriptive stats — mean, median, std, IQR, skewness", "Probability distributions — normal, binomial, Poisson, exponential", "Hypothesis testing — t-test, chi-square, Mann-Whitney, ANOVA", "p-values, confidence intervals, effect size (don't just use p<0.05)", "Correlation vs causation — Simpson's paradox examples", "A/B testing — sample size calculation, power analysis", "Feature selection — mutual information, correlation with target"],
      integrate: ["Bayesian inference basics — prior, likelihood, posterior intuition", "Time series concepts — stationarity, autocorrelation", "Bootstrap sampling"],
      skip: ["Advanced Bayesian methods (MCMC, Stan) — unless data science specialization", "Complex time series (ARIMA, Prophet) — unless specializing", "Measure theory / formal probability theory", "Advanced multivariate statistics"],
    },
    why: "Statistical reasoning prevents you from fooling yourself with model results. You need the applied layer, not the academic layer.",
  },
  {
    title: "Classical Machine Learning",
    time: "Deep in Phase 1, maintained as comparison baseline",
    sections: {
      deep: ["Linear regression — cost function, gradient descent, regularization", "Logistic regression — sigmoid, decision boundary, log loss", "Decision trees — information gain, Gini impurity, overfitting", "Random Forest — bagging, feature importance, out-of-bag error", "XGBoost — boosting, learning rate, tree depth, early stopping", "Cross-validation — k-fold, stratified, time-series aware", "Feature engineering — encoding, scaling, creation, selection", "Imbalanced data — SMOTE, class weights, threshold tuning", "Evaluation — precision/recall tradeoff, F1 macro/micro, ROC-AUC"],
      integrate: ["Gradient boosting variants (LightGBM, CatBoost — know they exist)", "Ensemble stacking", "SHAP values for interpretability"],
      skip: ["SVMs (niche, rarely production for tabular)", "k-NN (doesn't scale, rarely used in practice)", "Naive Bayes (useful only for specific text tasks)", "Gaussian processes (academic)", "Ensemble of ensembles (complexity without payoff)"],
    },
    why: "Classical ML is 60% of real production ML. Deep knowledge here prevents 'deep learning for everything' antipattern.",
  },
  {
    title: "Deep Learning / PyTorch",
    time: "Deep in Phase 3, used through Phase 4+",
    sections: {
      deep: ["Forward pass, loss computation, backpropagation intuition", "Activation functions — ReLU, GELU, sigmoid, when to use which", "Batch normalization — why it works, where to put it", "Dropout — rate, when to add, test vs train mode", "Learning rate scheduling — cosine annealing, ReduceLROnPlateau", "CNNs — convolutions, pooling, receptive field, feature maps", "Attention mechanism — query, key, value, scaled dot-product", "Transformer architecture — encoder, decoder, positional encoding", "PyTorch nn.Module, DataLoader, training loop pattern", "GPU usage — .to(device), torch.cuda, memory management"],
      integrate: ["Diffusion model concepts", "Graph neural networks (overview)", "Mixture of experts (overview)", "Quantization concepts (INT8, FP16)"],
      skip: ["Custom CUDA kernels (GPU optimization track only)", "Research-level architectures (Mamba, RWKV)", "Advanced optimizers beyond Adam/AdamW", "Pure TensorFlow (PyTorch dominates industry)", "Writing your own autograd"],
    },
    why: "PyTorch is the industry standard. Deep knowledge of the core training loop prevents debugging blindness. TensorFlow is declining in AI research and engineering.",
  },
  {
    title: "Data Engineering",
    time: "Deep in Phase 2, maintained throughout",
    sections: {
      deep: ["ETL vs ELT — when each applies", "Airflow — DAGs, operators, sensors, XComs, task instances", "Data quality — validation, schema enforcement, idempotency", "Parquet — columnar storage, compression, partitioning", "PySpark — DataFrame API, transformations, actions, partitioning", "Data warehouse modeling — star/snowflake schema, fact/dim tables", "PostgreSQL — indexing, VACUUM, ANALYZE, pg_stat_statements"],
      integrate: ["dbt for transformation layer", "Great Expectations for data quality", "Delta Lake / Iceberg concepts"],
      skip: ["Hadoop HDFS (replaced by cloud storage)", "Apache Hive (replaced by Spark/DuckDB)", "Complex data vault modeling (enterprise niche)", "Apache Kafka (until Phase 7 streaming track)", "Flink (until Phase 7 streaming track)"],
    },
    why: "Data engineering is the plumbing. Master the stack that moves data reliably. Skip legacy tools and streaming until you need it.",
  },
  {
    title: "Cloud (AWS)",
    time: "Deep in Phase 2, used throughout",
    sections: {
      deep: ["EC2 — instance types, security groups, key pairs, EBS", "S3 — buckets, policies, versioning, lifecycle rules, presigned URLs", "IAM — users, roles, policies, least privilege, assume-role", "VPC — subnets (public/private), route tables, NAT gateway, security groups", "RDS — managed PostgreSQL, connections, backups, snapshots", "EKS — managed Kubernetes, node groups, kubeconfig", "ECR — container registry, push/pull images from CI/CD", "Lambda — basic event-driven functions", "CloudWatch — logs, metrics, alarms"],
      integrate: ["GCP basics (enough to transfer knowledge)", "Azure basics (enough to transfer knowledge)", "CloudFront (CDN)", "SQS/SNS (messaging)", "Cognito (managed auth)"],
      skip: ["Direct Connect / Transit Gateway (enterprise networking)", "All advanced enterprise services until needed", "Detailed billing and cost allocation internals", "All 200+ AWS services — learn as needed"],
    },
    why: "AWS is the market leader. Deep on the 10 services you'll use in 90% of projects. The rest is transferable after mastery.",
  },
  {
    title: "Docker + Kubernetes",
    time: "Docker deep in Phase 2, Kubernetes deep in Phase 5",
    sections: {
      deep: ["Docker — Dockerfile best practices, multi-stage builds, .dockerignore", "docker-compose — multi-service local dev, dependencies, health checks", "Container networking — bridge, host, overlay concepts", "K8s — pods, deployments, services, ingress, configmaps, secrets", "K8s — namespaces, resource limits/requests, probes (liveness/readiness)", "K8s — HPA, node affinity, taints/tolerations", "kubectl — essential commands, context management", "Helm — charts, values.yaml, templating"],
      integrate: ["Docker BuildKit advanced features", "K8s operators (overview)", "Service mesh concepts (Istio overview)", "K8s RBAC"],
      skip: ["Docker Swarm (replaced by Kubernetes)", "Building your own container runtime", "K8s cluster administration internals (use managed EKS)", "Custom admission controllers", "Advanced network policies (Cilium/Calico deep dive)"],
    },
    why: "Docker + K8s is the deployment standard for AI systems. Deep on the developer/operator layer; skip the cluster administration layer.",
  },
  {
    title: "LLMs + Prompt Engineering",
    time: "Deep throughout Phase 4",
    sections: {
      deep: ["Tokenization — BPE, vocabulary, tokens vs words", "Context window management — chunking long inputs", "Temperature, top-p, top-k — what they control, when to tune", "System prompts — how to structure for consistent behavior", "Few-shot prompting — example selection, format", "Chain-of-thought — when it helps, when it doesn't", "Structured output — JSON mode, function schemas", "Tool/function calling — schema definition, result handling", "Prompt injection — attack vectors and defenses", "Token counting + cost estimation before API calls"],
      integrate: ["Fine-tuning concepts — LoRA, QLoRA, PEFT (understand, not implement in Phase 4)", "Constitutional AI / RLHF concepts", "Mixture of prompts / prompt routing"],
      skip: ["Training LLMs from scratch (research lab only)", "Writing custom attention implementations", "Advanced RLHF pipeline implementation", "Prompt compression algorithms internals"],
    },
    why: "Prompt engineering is directly converted to product quality. Tool calling and structured output are the most important production skills.",
  },
  {
    title: "RAG Systems",
    time: "Deep throughout Phase 4D",
    sections: {
      deep: ["Chunking strategies — fixed, sentence, recursive character, semantic", "Embedding models — text-embedding-3-small, sentence-transformers/all-MiniLM", "Vector similarity — cosine, dot product, L2 — when to use which", "Hybrid search — BM25 keyword + vector fusion (RRF)", "Cross-encoder reranking — why it improves quality", "Context compression — LLMLingua, contextual compression", "Metadata filtering — filter by doc type, date, source before retrieval", "RAG evaluation — RAGAS framework: faithfulness, answer relevance, context precision", "Streaming responses — token-by-token for good UX"],
      integrate: ["Graph RAG (overview)", "Self-RAG, CRAG (corrective RAG) — concepts", "Knowledge graph integration", "Multimodal RAG (images + text)"],
      skip: ["Every vector database (pick Chroma for dev, Qdrant for prod — learn others by comparison)", "Multiple RAG frameworks (LangChain is sufficient)", "Speculative RAG, agentic RAG (Phase 7 advanced)"],
    },
    why: "RAG is the dominant AI engineering pattern. Deep on the production pipeline; skip exotic variants until Phase 7.",
  },
  {
    title: "AI Agents",
    time: "Deep in Phase 4E",
    sections: {
      deep: ["Tool calling — schema definition, result parsing, error handling", "ReAct pattern — thought/action/observation loop", "Memory: ConversationBufferMemory (short-term)", "Memory: Vector store retrieval (long-term)", "Memory: Summary buffer (context compression)", "LangGraph — nodes, edges, state, conditional routing", "Tool orchestration — parallel vs sequential tool calls", "Agent evaluation — task completion rate, step efficiency", "Error handling in agents — retry, fallback, human-in-loop"],
      integrate: ["Multi-agent frameworks (AutoGen, CrewAI — overview)", "Agent fine-tuning for tool use", "Code interpreter agents"],
      skip: ["Fully autonomous multi-week agents (unreliable, not production-ready)", "AutoGPT-style systems (interesting research, not production)", "Custom agent training from scratch", "Complex planning algorithms (Monte Carlo Tree Search)"],
    },
    why: "Agents are powerful but unstable at scale. Deep on the reliable core patterns (tool calling, memory, LangGraph). Skip the experimental frontier.",
  },
  {
    title: "Security",
    time: "Basics in Phase 2, deep in Phase 6",
    sections: {
      deep: ["OWASP Top 10 — all 10, how to test, how to fix", "SQL injection — parameterized queries, ORM protection", "XSS — output encoding, CSP headers", "Authentication — JWT, OAuth2, session management, MFA", "IDOR — access control checks on every resource", "SSRF — validate and whitelist outbound requests", "Secrets management — never in code, env vars, Vault/Secrets Manager", "IAM least privilege — role per service, no wildcard permissions", "Container security — non-root user, minimal base image, image scanning", "OWASP LLM Top 10 — prompt injection, training data poisoning, insecure output"],
      integrate: ["STRIDE threat modeling", "AWS GuardDuty + Security Hub", "Penetration testing methodology (basic)", "TLS certificate management"],
      skip: ["Exploit development (offensive security research)", "Malware analysis", "Advanced reverse engineering", "Nation-state attack techniques", "Bug bounty hunter level deep dives (Phase 7 AI security track only)"],
    },
    why: "Security is not a phase — it is a practice. Deep on the application security layer that affects every system you build.",
  },
  {
    title: "System Design",
    time: "Deep in Phase 5",
    sections: {
      deep: ["Horizontal vs vertical scaling — when each applies", "Load balancing — round robin, least connections, consistent hashing", "Caching strategies — CDN, application cache, database cache, cache invalidation", "Database choices — SQL vs NoSQL tradeoffs, when to use each", "Message queues — async processing, decoupling services, at-least-once vs exactly-once", "Rate limiting — token bucket, sliding window — implementation patterns", "API design — REST principles, pagination, versioning, idempotency", "CAP theorem — consistency vs availability tradeoffs in distributed systems", "Replication and sharding — read replicas, horizontal partitioning"],
      integrate: ["Consensus algorithms (Raft, Paxos — intuition only)", "Distributed transaction patterns", "CQRS and event sourcing"],
      skip: ["Formal distributed systems proofs", "Implementing your own consensus algorithm", "Deep Paxos/Raft implementation", "Advanced lock-free data structures"],
    },
    why: "System design thinking is what separates senior from junior engineers. Deep on the trade-off reasoning; skip formal theory.",
  },
  {
    title: "Testing",
    time: "Introduced Phase 0, mandatory from Phase 3",
    sections: {
      deep: ["pytest — fixtures, parametrize, monkeypatch, conftest.py", "Unit tests — test one function, one behavior, mock external calls", "Integration tests — test multiple components together", "API tests — FastAPI TestClient, status codes, response schemas", "Contract tests — verify API contract doesn't break", "Test coverage — 80%+ as a CI gate, not just a metric", "Mocking — unittest.mock, pytest-mock, mock LLM calls", "Test-driven mindset — write tests for edge cases, not just happy paths"],
      integrate: ["Property-based testing (Hypothesis)", "Mutation testing", "Load testing (Locust for APIs)", "End-to-end testing (Playwright for frontends)"],
      skip: ["Testing frameworks other than pytest (unnecessary fragmentation)", "100% coverage mandate (diminishing returns above 80%)", "Testing implementation details (test behavior, not internals)"],
    },
    why: "Testing is the difference between code that runs and code that works. Mandatory from Phase 3 onward on every production system.",
  },
];

export const defaultStack = [
  { label: "Language", value: "Python 3.11+" },
  { label: "Version Control", value: "Git + GitHub" },
  { label: "SQL Engine", value: "PostgreSQL" },
  { label: "Cloud", value: "AWS (primary)" },
  { label: "ML Framework", value: "PyTorch only" },
  { label: "API Framework", value: "FastAPI (primary)" },
  { label: "Container", value: "Docker" },
  { label: "Orchestration", value: "Kubernetes (late Phase 5)" },
  { label: "LLM API", value: "OpenAI / Claude" },
  { label: "Vector DB", value: "Chroma (dev) / Qdrant (prod)" },
  { label: "RAG Framework", value: "LangChain" },
  { label: "CI/CD", value: "GitHub Actions" },
  { label: "Monitoring", value: "Prometheus + Grafana" },
  { label: "IaC", value: "Terraform" },
  { label: "Testing", value: "pytest" },
  { label: "Code Quality", value: "ruff + black" },
];

export const executionCards = [
  { title: "Proof of execution", body: "No phase counts unless it produces shipped artifacts: repos, deployments, demos, or written postmortems. Theory alone is invisible." },
  { title: "WIP limit", body: "One primary build at a time. A second project is allowed only if the first is usable. Multitasking is fragmented incompetence with better branding." },
  { title: "Scope filter", body: "Deepen only structurally reused tools. Everything else gets learned to integration level only. Stop romanticizing mastery of disposable tools." },
  { title: "Ship cadence", body: "Each phase needs a checkpoint artifact at midpoint and a deployable deliverable by end. Learning without shipment is expensive journaling." },
];

export const filterCards = [
  { title: "Master deeply", body: "Python, Git, SQL, AWS, PyTorch, FastAPI, Docker, Kubernetes, one vector DB, LangChain, GitHub Actions, Prometheus. These are load-bearing." },
  { title: "Learn to integrate", body: "Secondary LLMs, alternate cloud providers, alternate vector DBs, alternate ML frameworks, extra libraries. Know enough to use them, not to teach them." },
  { title: "Do not deep-dive", body: "Anything not reused across multiple phases is shallow competency only. Depth is reserved for compounding assets." },
  { title: "Stop rule", body: "If a tool is good enough to ship, stop reading docs and move to implementation. Refining the plan is avoidance with cleaner syntax." },
];

export const weeklyRhythm = [
  { day: "Mon–Thu", focus: "Learn + build", rule: "New material only if it directly supports the current project." },
  { day: "Fri", focus: "Integration + documentation", rule: "Write the README, clean the code, and record what broke." },
  { day: "Sat", focus: "Checkpoint artifact", rule: "Ship a visible demo, notebook, deployment, or benchmark." },
  { day: "Sun", focus: "Review + reset", rule: "Refactor, plan next week, and do not start a second primary project." },
];

export const milestones = [
  { phase: "Phase 0", checkpoint: "2 Python CLI tools + GitHub repo hygiene + SQL notebooks", exit: "Code is usable, pushed, and documented" },
  { phase: "Phase 1", checkpoint: "1 end-to-end DS project: cleaning, EDA, modeling, evaluation", exit: "Notebook + writeup + reproducible run" },
  { phase: "Phase 2", checkpoint: "1 ETL pipeline, 1 Dockerized service, 1 cloud deployment", exit: "Data moves reliably through a deployed path" },
  { phase: "Phase 3", checkpoint: "1 FastAPI ML service: Docker + cloud + auth + tests + docs", exit: "Production API live with monitoring" },
  { phase: "Phase 4", checkpoint: "1 RAG app with hybrid search + streaming + monitoring", exit: "Production AI app + agent + red team report" },
  { phase: "Phase 5", checkpoint: "Full CI/CD pipeline: lint→test→build→deploy", exit: "Kubernetes + Terraform + Prometheus live" },
  { phase: "Phase 6", checkpoint: "Full pentest report on your own AI system", exit: "All OWASP findings documented and fixed" },
  { phase: "Phase 7", checkpoint: "Flagship project: all 8 phases in one system", exit: "Portfolio live + blog series + Neetcode 75 done" },
];

export const rules = [
  "Code daily — even 30 minutes",
  "Push to GitHub weekly — progress is visible",
  "No tutorial-only learning — every concept needs a project",
  "No skipping foundations — Phase N debt appears in Phase N+2",
  "No certificates without projects — certificates without shipped code are decoration",
  "Ship systems, not just notebooks — deployed > local",
  "Document everything you build — undocumented code is technical debt",
  "Every new project reuses older skills — the layering rule",
  "Treat the roadmap as directional, not contractual — adapt to reality",
  "Stop refining the roadmap — execution is the only metric that matters now",
];

export const realities = [
  "Expect burnout periods — they are normal, not failure. Rest is part of the process.",
  "Expect plateaus where nothing feels like progress — this is when consolidation happens.",
  "Expect phases to take 2× longer than planned — realistic, not pessimistic.",
  "Expect entire months where output quality drops — keep going, consistency beats perfection.",
  "36 months is aggressive. High consistency makes it possible. 42–48 months is still elite.",
  "Cognitive fragmentation is the real enemy — the layered project rule is the cure.",
  "Endlessly refining the roadmap is sophisticated procrastination — stop and build.",
  "Phase 4 is where most people quietly give up — the depth feels overwhelming. Push through.",
  "Your biggest competitor is not other learners — it is your past self's bad habits.",
  "The market does not reward knowledge. It rewards shipped, working, documented systems.",
];

export const analysisGood = [
  "Execution Control Layer is senior-engineer thinking applied to learning — rare",
  "WIP limit prevents the multi-tab, multi-course trap that kills most learners",
  "Ruthless filtering rules: master / integrate / skip taxonomy is exactly correct",
  "Milestone checkpoints with exit proof — you cannot fake phase completion",
  "Reinforce sections per phase directly address cognitive fragmentation",
  "Reality box is honest about burnout, plateaus, and timeline compression",
  "Ship cadence rule — learning without shipment is expensive journaling",
  "Scope filter: only deepen structurally reused tools — avoids tool collector syndrome",
];

export const analysisMiss = [
  "The resource library is useful, but a clearer reading order would make it easier to use",
  "The monthly projects are strong, but a few more done-criteria would sharpen them",
  "No field-level precision — what to skip within each topic is absent",
  "Phase 4 timeline mismatch: 5 months listed vs 6–8 noted (fixed to 8)",
  "The framework stance is strong, but a softer wording would be more precise",
  "Jenkins should be framed as optional, not as a hard reject",
  "Testing is present now, but it still deserves stronger emphasis as a non-negotiable habit",
  "These are already added; the roadmap could still show exactly when each becomes mandatory",
  "Interview prep is present, but earlier fundamentals would reduce the remaining gap",
  "The default stack is declared, but it should more clearly separate deep tools from integration-only tools",
  "A weekly rhythm template would make execution easier to sustain",
  "Flask should be treated as maintenance knowledge, not as part of the primary stack",
];
