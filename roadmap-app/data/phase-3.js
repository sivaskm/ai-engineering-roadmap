window.registerRoadmapPhase({
  "id": "phase-3",
  "code": "03",
  "title": "Third track: AI Platform Engineer / MLOps / AI Infrastructure",
  "shortTitle": "Third: Platform / MLOps",
  "importance": 4,
  "goal": "Learn to operate the Phase 1 system, not just ship it. This is a fallback and salary-expansion path.",
  "evidence": "Kubernetes/containers 41%; CI/CD 40%; Docker 27%; cloud/IaC 44% AWS/17% Terraform; serving/inference 89% of 57 AI-infra JDs; GPU/accelerator orchestration 74%; orchestration/pipelines 74%; platform development 75%; observability 49%; LLMOps/evals 39%.",
  "chapters": [
    {
      "id": "ch-3-1",
      "code": "3.1",
      "title": "Containers, CI/CD, and infrastructure as code",
      "importance": 4,
      "summary": "Make the service reproducible and deployable through Docker, CI/CD, and Terraform.",
      "evidence": "Kubernetes/containers 41%; CI/CD 40%; Docker 27%; Terraform 17% in MLOps postings.",
      "courseSequence": "Docker course first for containers. MLOps Zoomcamp second for deployment/CI/CD/best practices. Both; skip Swarm and provider setup you do not use.",
      "courses": [
        {
          "order": 1,
          "name": "KodeKloud: Docker Training Course for the Absolute Beginner",
          "url": "https://kodekloud.com/courses/docker-training-course-for-the-absolute-beginner",
          "provider": "KodeKloud",
          "cost": "Free lessons; paid labs optional",
          "study": [
            "Images",
            "Containers",
            "Volumes",
            "Environment variables",
            "Dockerfiles",
            "Compose",
            "Registries"
          ],
          "skip": [
            "Swarm",
            "Kubernetes bonus",
            "Advanced networking",
            "Enterprise registry topics"
          ]
        },
        {
          "order": 2,
          "name": "MLOps Zoomcamp",
          "url": "https://github.com/DataTalksClub/mlops-zoomcamp",
          "provider": "DataTalksClub",
          "cost": "Free; self-paced",
          "study": [
            "Intro",
            "Deployment",
            "CI/CD-related lessons",
            "Best practices",
            "Final project"
          ],
          "skip": [
            "Deep experiment-tracking setup if already using MLflow",
            "Cloud setup for a provider you are not targeting",
            "Live cohort certificate"
          ]
        }
      ],
      "gapFillers": [
        {
          "name": "Docker blog",
          "url": "https://www.docker.com/blog/",
          "study": "One beginner-to-intermediate post on multi-stage builds or Compose if missing",
          "skip": "AI-agent/product news"
        },
        {
          "name": "HashiCorp blog",
          "url": "https://www.hashicorp.com/en/blog",
          "study": "Terraform basics articles if the course does not cover IaC",
          "skip": "Enterprise platform content"
        }
      ],
      "topics": [
        {
          "id": "3-1-t1",
          "name": "Docker images, containers, Compose",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Understand image vs container and the layered filesystem",
            "Write multi-stage Dockerfiles with minimal base images",
            "Manage build context, layer caching, and instruction ordering",
            "Run containers: ports, env vars, volumes, restart policies",
            "Compose multi-service apps with networks and dependencies",
            "Debug containers: logs, exec, inspect, and health checks",
            "Handle secrets, resource limits, and non-root users",
            "Compare containers to VMs and choose the right abstraction"
          ]
        },
        {
          "id": "3-1-t2",
          "name": "CI/CD pipelines",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Define pipeline stages: lint, test, build, push, deploy",
            "Trigger pipelines on push, pull request, and tag events",
            "Cache dependencies and parallelize jobs for speed",
            "Run tests in isolated, ephemeral environments",
            "Automate image build, tagging, and registry push",
            "Implement deployment strategies: rolling, canary, blue-green",
            "Add gates: approvals, environments, and secret management",
            "Measure pipeline reliability and recover from failures"
          ]
        },
        {
          "id": "3-1-t3",
          "name": "Infrastructure as code / Terraform basics",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Declare infrastructure as versioned, reviewable code",
            "Understand the Terraform plan, apply, and destroy lifecycle",
            "Use providers, resources, variables, and outputs",
            "Manage state files and remote or backend state locking",
            "Parameterize environments with workspaces and modules",
            "Keep secrets out of state and source control",
            "Automate Terraform runs inside CI/CD pipelines",
            "Apply least-privilege IAM and detect configuration drift"
          ]
        },
        {
          "id": "3-1-t4",
          "name": "Container registry and image hygiene",
          "score": 3,
          "decision": "Do after 5s",
          "subtopics": [
            "Choose registry options and authenticate securely",
            "Tag images with semantic versions and immutable digests",
            "Scan images for CVEs and enforce policy gates",
            "Slim images: multi-stage builds, minimal bases, layer reuse",
            "Sign images and verify provenance with SBOMs",
            "Implement retention and garbage-collection policies",
            "Audit registry access and enforce least-privilege pulls"
          ]
        },
        {
          "id": "3-1-t5",
          "name": "Reproducible environment configuration",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Pin exact dependency versions with lockfiles",
            "Externalize config via environment variables and secret managers",
            "Separate build-time args from runtime environment",
            "Reproduce dev, staging, and prod parity with Compose profiles",
            "Manage dotfiles, .env files, and config drift across teams",
            "Use devcontainers or standardized tool images",
            "Test reproducibility by rebuilding from a clean state",
            "Version configuration and roll back safely"
          ]
        },
        {
          "id": "3-1-t6",
          "name": "Swarm and deep container networking",
          "score": 1,
          "decision": "Skip",
          "subtopics": [
            "Understand bridge, host, overlay, and macvlan networks",
            "Inspect DNS and service discovery between containers",
            "Map port publishing, iptables, and network namespaces",
            "Deploy a Docker Swarm stack with services and replicas",
            "Configure overlay networks and load balancing",
            "Troubleshoot connectivity with netcat, dig, and tcpdump"
          ]
        }
      ],
      "build": [
        {
          "id": "3-1-b1",
          "text": "Create a Dockerfile and Compose setup for the Phase 1 service"
        },
        {
          "id": "3-1-b2",
          "text": "Add a CI pipeline"
        },
        {
          "id": "3-1-b3",
          "text": "Add Terraform for infrastructure"
        },
        {
          "id": "3-1-b4",
          "text": "Document reproducible environment configuration"
        }
      ],
      "gateItems": [],
      "skip": [
        "Kubernetes before Docker and CI/CD.",
        "Learning every CI/CD tool.",
        "Swarm and deep container networking."
      ],
      "interviewQuestions": [
        {
          "q": "What is the difference between a container and a VM, and when would you choose one over the other?",
          "topic": "3-1-t1",
          "source": "Standard DevOps interview"
        },
        {
          "q": "How do you keep a Docker image small and secure? Walk me through multi-stage builds and base image selection.",
          "topic": "3-1-t1",
          "source": "Docker interview"
        },
        {
          "q": "A container starts and immediately exits. How do you debug it?",
          "topic": "3-1-t1",
          "source": "Docker debugging"
        },
        {
          "q": "Design a CI/CD pipeline for an ML model service: from code push to production, what stages and gates do you include?",
          "topic": "3-1-t2",
          "source": "MLOps interview"
        },
        {
          "q": "How do you make a CI pipeline fast and deterministic? Talk about caching, parallelization, and isolation.",
          "topic": "3-1-t2",
          "source": "Platform engineer interview"
        },
        {
          "q": "How do you implement canary or blue-green deployment in CI/CD, and how do you roll back?",
          "topic": "3-1-t2",
          "source": "DevOps interview"
        },
        {
          "q": "What is Terraform state, and why must it be stored remotely and locked?",
          "topic": "3-1-t3",
          "source": "HashiCorp-style interview"
        },
        {
          "q": "Explain terraform plan versus apply. What does plan tell you before it touches real infrastructure?",
          "topic": "3-1-t3",
          "source": "IaC interview"
        },
        {
          "q": "How do you avoid committing secrets to Terraform or a Docker image, and how do you inject them at runtime?",
          "topic": "3-1-t3",
          "source": "Security-focused interview"
        },
        {
          "q": "Your image scan reports a critical CVE in a base image. What is your remediation workflow?",
          "topic": "3-1-t4",
          "source": "Registry / security interview"
        },
        {
          "q": "What image tagging and retention strategy would you use to avoid 'latest' chaos and ballooning registry costs?",
          "topic": "3-1-t4",
          "source": "Registry hygiene interview"
        },
        {
          "q": "How do you guarantee that the environment your CI built is exactly what runs in production? Walk through reproducibility.",
          "topic": "3-1-t5",
          "source": "Reproducibility interview"
        },
        {
          "q": "Why pin versions and use lockfiles in a containerized Python app, and how do build args differ from runtime env vars?",
          "topic": "3-1-t5",
          "source": "Environment config interview"
        },
        {
          "q": "Explain how containers on the same Docker network resolve each other by name, and when overlay networks matter.",
          "topic": "3-1-t6",
          "source": "Docker networking interview"
        }
      ]
    },
    {
      "id": "ch-3-2",
      "code": "3.2",
      "title": "Kubernetes and model serving",
      "importance": 4,
      "summary": "Run the service on Kubernetes and understand model serving, autoscaling, registry, and rollout.",
      "evidence": "Kubernetes/containers 41%; serving/inference 89% of AI-infra JDs; batching, KV cache, quantization, and GPU scheduling are high-value differentiators.",
      "courseSequence": "Kubernetes course first for cluster fundamentals. MLOps Zoomcamp second for deployment/registry/rollback. Both; skip CKA and deep networking.",
      "courses": [
        {
          "order": 1,
          "name": "KodeKloud: Kubernetes for the Absolute Beginners - Hands-on Tutorial",
          "url": "https://kodekloud.com/courses/kubernetes-for-the-absolute-beginners-hands-on-tutorial",
          "provider": "KodeKloud",
          "cost": "Free lessons; paid labs optional",
          "study": [
            "Pods",
            "YAML",
            "ReplicaSets",
            "Deployments",
            "Services",
            "Config maps",
            "Secrets",
            "Ingress",
            "Autoscaling",
            "GKE/EKS/AKS overview"
          ],
          "skip": [
            "CKA exam prep",
            "kubeadm deep dive",
            "Advanced networking"
          ]
        },
        {
          "order": 2,
          "name": "MLOps Zoomcamp",
          "url": "https://github.com/DataTalksClub/mlops-zoomcamp",
          "provider": "DataTalksClub",
          "cost": "Free; self-paced",
          "study": [
            "Model deployment",
            "Model registry/versioning",
            "Rollout/rollback lessons"
          ],
          "skip": [
            "Tracking modules you already know",
            "Cloud setup you are not using"
          ]
        }
      ],
      "gapFillers": [
        {
          "name": "vLLM blog",
          "url": "https://vllm.ai/blog",
          "study": "Serving, batching, KV cache, throughput if target roles mention inference serving",
          "skip": "Research release notes"
        },
        {
          "name": "Anyscale blog",
          "url": "https://www.anyscale.com/blog",
          "study": "Ray Serve scaling/serving patterns if you need an alternative serving model",
          "skip": "Unrelated platform posts"
        },
        {
          "name": "MLflow blog",
          "url": "https://mlflow.org/blog/",
          "study": "Model registry/versioning/tracing posts if missing",
          "skip": "Release notes"
        },
        {
          "name": "Kubernetes blog",
          "url": "https://kubernetes.io/blog/",
          "study": "Autoscaling/deployment posts for missing topics",
          "skip": "Community news"
        }
      ],
      "topics": [
        {
          "id": "3-2-t1",
          "name": "Kubernetes pods, deployments, services, ingress",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Pods as smallest deployable unit and multi-container patterns (sidecar, init, ambassador)",
            "Deployments, ReplicaSets, and declarative rollout/rollback semantics",
            "Services and ClusterIP / NodePort / LoadBalancer / headless types",
            "Ingress controllers, IngressClass, path and host routing, TLS termination",
            "ConfigMaps, Secrets, resource requests and limits, pod lifecycle",
            "Readiness, liveness, and startup probes plus graceful termination (preStop, terminationGracePeriod)",
            "Namespaces, RBAC, NetworkPolicies, and multi-tenancy isolation",
            "Debugging: kubectl logs/describe/events, port-forward, exec troubleshooting"
          ]
        },
        {
          "id": "3-2-t2",
          "name": "Model serving and inference engineering",
          "score": 5,
          "decision": "Do first for platform/infra",
          "subtopics": [
            "Serving patterns: online real-time, batch, streaming, and embedded inference",
            "Model servers: Triton, vLLM, TGI, TensorFlow Serving, KServe",
            "Request lifecycle: pre-processing, inference, post-processing, serialization",
            "REST vs gRPC vs streaming interfaces and latency budgeting",
            "GPU memory management and PagedAttention-style KV allocation",
            "Concurrency, throughput vs latency trade-offs, SLO-driven serving",
            "Cold start, model warm-up, and preloaded vs lazy-loaded weights",
            "Serving frameworks for LLMs, diffusion, and traditional ML"
          ]
        },
        {
          "id": "3-2-t3",
          "name": "Model registry and versioning",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Model registry roles: storage, metadata, lineage, provenance, governance",
            "Versioning strategies: semantic versions, aliases, tags, and stages",
            "Tools: MLflow Model Registry, W&B Model Registry, Vertex AI Model Registry",
            "Artifact storage backends and immutable model snapshots",
            "Model cards, evaluation metadata, and approval workflows",
            "Promotion stages: staging to canary to production"
          ]
        },
        {
          "id": "3-2-t4",
          "name": "Batching, KV cache, quantization",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Static vs dynamic batching and the latency-vs-throughput trade-off",
            "Continuous (inflight) batching and request scheduling",
            "KV cache mechanics, memory footprint, and PagedAttention",
            "Prefix caching and prompt sharing to cut prefill cost",
            "Quantization: INT8/FP8/FP4, GPTQ, AWQ, weight-only vs activation",
            "KV cache quantization and its accuracy impact",
            "Speculative decoding and token-level serving optimizations"
          ]
        },
        {
          "id": "3-2-t5",
          "name": "GPU/accelerator scheduling",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Node-level GPU allocation and the device plugin model",
            "MIG partitioning, time-slicing, and fractional GPU sharing",
            "Taints, tolerations, node selectors, and dedicated GPU node pools",
            "Topology awareness, NUMA, NVLink, and multi-GPU placement",
            "Cluster autoscaler vs Karpenter for GPU node scaling",
            "GPU health, faults, preemption, and eviction behavior",
            "Extended resources and nvidia.com/gpu requests"
          ]
        },
        {
          "id": "3-2-t6",
          "name": "Autoscaling and rollout/rollback",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "HPA on CPU/memory/custom metrics and KEDA event-driven scaling",
            "Scale-to-zero for GPU inference and cold-start latency budget",
            "VPA and right-sizing for serving workloads",
            "Rolling updates and maxUnavailable/maxSurge tuning",
            "Blue-green and canary deployment strategies for models",
            "Rollback safety, revision history, and traffic shifting (Argo Rollouts)",
            "Readiness-gated rollout and health-based auto-abort"
          ]
        },
        {
          "id": "3-2-t7",
          "name": "Multi-region serving",
          "score": 3,
          "decision": "Do if target role asks",
          "subtopics": [
            "Active-active vs active-passive multi-region topologies",
            "Global load balancing, GeoDNS, and latency-based routing",
            "Data residency, sovereignty, and compliance placement",
            "Model replication and weight distribution across regions",
            "Cross-region consistency, failover, and RPO/RTO targets"
          ]
        },
        {
          "id": "3-2-t8",
          "name": "CKA exam and deep cluster administration",
          "score": 2,
          "decision": "Optional",
          "subtopics": [
            "CKA exam scope, cluster architecture, and kubectl fluency",
            "etcd backup/restore and control plane maintenance",
            "Kubeadm cluster upgrades and version skew policy",
            "Network and CNI troubleshooting (Calico/Cilium)",
            "Storage classes, PV/PVC, and CSI drivers",
            "RBAC, certificate management, and cluster security hardening",
            "Scheduling internals, kube-scheduler scoring, and custom schedulers"
          ]
        }
      ],
      "build": [
        {
          "id": "3-2-b1",
          "text": "Deploy the service to Kubernetes or managed containers"
        },
        {
          "id": "3-2-b2",
          "text": "Add autoscaling"
        },
        {
          "id": "3-2-b3",
          "text": "Add model/prompt registry and versioning"
        },
        {
          "id": "3-2-b4",
          "text": "Test rollout and rollback"
        }
      ],
      "gateItems": [],
      "skip": [
        "Kubernetes before Docker and CI/CD.",
        "Building a GPU cluster at home.",
        "Learning every serving framework."
      ],
      "interviewQuestions": [
        {
          "q": "Walk me through the full lifecycle of a Kubernetes Deployment update, from kubectl apply to new pods receiving traffic. What happens if a new pod never becomes Ready?",
          "topic": "3-2-t1",
          "source": "Meta"
        },
        {
          "q": "Design a serving system for a 70B LLM that must hold p95 latency under 2 seconds at 100 QPS. Which serving framework, batching strategy, and GPU topology would you choose and why?",
          "topic": "3-2-t2",
          "source": "Anthropic"
        },
        {
          "q": "Explain the difference between a Service of type ClusterIP, NodePort, and LoadBalancer, and how Ingress fits in. When would you choose a headless Service?",
          "topic": "3-2-t1",
          "source": "Google"
        },
        {
          "q": "You deploy a new model version and latency spikes. How do you decide among continuous batching, larger batch size, and quantization to fix it, and what are the trade-offs?",
          "topic": "3-2-t4",
          "source": "OpenAI"
        },
        {
          "q": "How do you ensure a production model is reproducible from training run to deployed weights across teams and environments? Describe your registry and versioning strategy.",
          "topic": "3-2-t3",
          "source": "Databricks"
        },
        {
          "q": "Your GPU node pool will not schedule new pods even though GPUs show free. Walk me through your debugging process and the scheduling concepts involved.",
          "topic": "3-2-t5",
          "source": "NVIDIA"
        },
        {
          "q": "Design a canary rollout for a model behind a gateway with automatic rollback on p99 latency regression. Which primitives and metrics would you use?",
          "topic": "3-2-t6",
          "source": "Netflix"
        },
        {
          "q": "Compare MIG, time-slicing, and vGPU for sharing GPUs across inference workloads. When is each appropriate?",
          "topic": "3-2-t5",
          "source": "AWS"
        },
        {
          "q": "Explain how the KV cache works in transformer inference and why it dominates memory at long context. How does PagedAttention change serving economics?",
          "topic": "3-2-t4",
          "source": "Anthropic"
        },
        {
          "q": "Your service is deployed in two regions and one fails during peak traffic. Describe your failover strategy, including how you keep latency and consistency acceptable.",
          "topic": "3-2-t7",
          "source": "Stripe"
        },
        {
          "q": "A pod keeps crash-looping only after running for 40 minutes. What probes and lifecycle signals would you use to diagnose and prevent this?",
          "topic": "3-2-t1",
          "source": "DoorDash"
        },
        {
          "q": "Compare Triton Inference Server, vLLM, and TGI for LLM serving. What are the key architectural differences and when does each win?",
          "topic": "3-2-t2",
          "source": "Scale AI"
        },
        {
          "q": "How would you upgrade a Kubernetes cluster from 1.28 to 1.30 with zero downtime for a stateful inference workload, and what is your etcd backup strategy?",
          "topic": "3-2-t8",
          "source": "CKA exam"
        }
      ]
    },
    {
      "id": "ch-3-3",
      "code": "3.3",
      "title": "Observability, reliability, and cost",
      "importance": 4,
      "summary": "Operate the system with metrics, traces, eval gates, reliability controls, and cost visibility.",
      "evidence": "Observability 49%; LLMOps/evals 39%; GPU FinOps and SRE reliability are named differentiators for platform and infrastructure roles.",
      "courseSequence": "MLOps Zoomcamp first for classic monitoring/reliability/testing. Microsoft Learn GenAIOps second for LLM tracing, evaluation gates, monitoring, and cost. Both required for platform roles.",
      "courses": [
        {
          "order": 1,
          "name": "MLOps Zoomcamp",
          "url": "https://github.com/DataTalksClub/mlops-zoomcamp",
          "provider": "DataTalksClub",
          "cost": "Free; self-paced",
          "study": [
            "Monitoring",
            "Best practices",
            "Testing",
            "CI/CD",
            "Final project"
          ],
          "skip": [
            "Modules already completed in 3.1/3.2"
          ]
        },
        {
          "order": 2,
          "name": "Microsoft Learn: Operationalize generative AI applications",
          "url": "https://learn.microsoft.com/en-us/training/paths/operationalize-gen-ai-apps/",
          "provider": "Microsoft Learn",
          "cost": "Free",
          "study": [
            "GenAIOps planning",
            "Prompt versioning",
            "Evaluation/optimization",
            "Automated evaluations and GitHub Actions",
            "Monitoring latency/tokens/cost",
            "Tracing with OpenTelemetry"
          ],
          "skip": [
            "Azure-specific setup you cannot run; use the patterns even if your cloud differs"
          ]
        }
      ],
      "gapFillers": [
        {
          "name": "Made With ML",
          "url": "https://madewithml.com/",
          "study": "Testing/deployment/production lessons if MLOps Zoomcamp moves too quickly",
          "skip": "Basic ML theory"
        },
        {
          "name": "Grafana blog",
          "url": "https://grafana.com/blog/",
          "study": "Metrics, dashboards, alerting, OTel posts",
          "skip": "Product announcements"
        },
        {
          "name": "Apache Airflow blog",
          "url": "https://airflow.apache.org/blog/",
          "study": "Pipeline orchestration patterns if needed",
          "skip": "Release notes"
        },
        {
          "name": "MLflow blog",
          "url": "https://mlflow.org/blog/",
          "study": "Tracking/registry/tracing posts if missing",
          "skip": "Unrelated posts"
        },
        {
          "name": "Microsoft Learn: Operationalize machine learning models",
          "url": "https://learn.microsoft.com/en-us/training/paths/build-first-machine-operations-workflow/",
          "study": "Deploy/monitor/rollback modules if you need classic ML MLOps",
          "skip": "If GenAIOps covers your target"
        }
      ],
      "topics": [
        {
          "id": "3-3-t1",
          "name": "Metrics, logs, traces, alerting",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Three pillars and their use cases: metrics, logs, distributed traces",
            "RED vs USE methods and the golden signals (latency, traffic, errors, saturation)",
            "Prometheus architecture, metric types, and PromQL fundamentals",
            "Structured logging, log aggregation, and correlation IDs",
            "Distributed tracing with OpenTelemetry spans and context propagation",
            "Alerting on symptoms not causes; SLO burn-rate alerts",
            "Dashboards, alert routing, and on-call runbooks (Grafana)"
          ]
        },
        {
          "id": "3-3-t2",
          "name": "Eval gates in CI",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Offline vs online evaluation and dataset contamination concerns",
            "Golden datasets, unit evals, and regression test suites for LLMs",
            "Metrics: accuracy, BLEU/ROUGE, embedding similarity, LLM-as-judge",
            "Gating thresholds, statistical significance, and noise control",
            "CI integration: eval jobs on every PR and model change",
            "Storing eval results, artifact lineage, and audit trails",
            "Continuous evaluation in staging and via shadow traffic"
          ]
        },
        {
          "id": "3-3-t3",
          "name": "LLM tracing and token/cost monitoring",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Trace structure: spans for each LLM call, prompt, completion, latency",
            "Tools: LangSmith, Langfuse, Phoenix, Weights & Biases",
            "Token counting, input/output pricing, and per-request cost attribution",
            "Prompt/response capture, versioning, and drift detection",
            "Latency breakdown: TTFT, tokens/sec, and inter-token latency",
            "Monitoring quality: hallucination, refusal, and output regressions",
            "Budgeting, rate limits, and cost anomaly detection"
          ]
        },
        {
          "id": "3-3-t4",
          "name": "Cost/GPU FinOps and capacity",
          "score": 5,
          "decision": "Do first for platform roles",
          "subtopics": [
            "GPU cost models: on-demand, reserved, spot, and committed use",
            "Utilization metrics: GPU utilization vs memory utilization vs MFU",
            "Idle resource detection, rightsizing, and autoscaling policies",
            "Chargeback, showback, and cost allocation by team and model",
            "Spot instance management and preemption handling",
            "Capacity planning: demand forecasting and headroom",
            "Multi-cloud/hybrid arbitrage and workload placement"
          ]
        },
        {
          "id": "3-3-t5",
          "name": "SLOs, p95/p99, incident response, postmortems",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "SLOs, SLIs, SLAs, and error budgets defined",
            "Percentiles: p50/p95/p99 vs mean and why tails matter",
            "Choosing SLIs and setting realistic SLO targets",
            "Burn rate alerts and error budget policy",
            "Incident response: severity, roles, comms, blameless culture",
            "Postmortems: timeline, root cause, action items, follow-up"
          ]
        },
        {
          "id": "3-3-t6",
          "name": "Data/eval pipelines (Airflow)",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Workflow orchestration: DAGs, tasks, dependencies, scheduling",
            "Airflow architecture: scheduler, workers, metadata DB, executors",
            "Data pipelines for feature engineering and dataset refresh",
            "Eval pipelines: nightly and on-demand evaluation runs",
            "Retries, backfill, idempotency, and data lineage",
            "Airflow operators, sensors, XComs, and dynamic DAGs",
            "Alternatives: Prefect, Dagster, and event-driven orchestration"
          ]
        },
        {
          "id": "3-3-t7",
          "name": "Reliability: timeouts, queues, backpressure",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Timeout patterns: per-call, retry budget, and deadline propagation",
            "Retries with exponential backoff, jitter, and idempotency keys",
            "Circuit breakers, bulkheads, and failure isolation",
            "Queues and async processing; at-least-once vs at-most-once",
            "Backpressure: rate limiting, load shedding, and admission control",
            "Bounded queues, thread pools, and graceful degradation",
            "Dead letter queues and poison message handling"
          ]
        },
        {
          "id": "3-3-t8",
          "name": "Load testing, failure injection, rollback",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Load testing tools: k6, Locust, JMeter, and generative load",
            "Traffic shaping: ramp-up, soak, spike, and capacity tests",
            "Chaos engineering: fault injection, pod/zone kills, latency injection",
            "Dependency failure injection and graceful degradation validation",
            "Performance regression budgets in CI",
            "Rollback decision criteria and automated rollback triggers",
            "Game days and disaster recovery drills"
          ]
        },
        {
          "id": "3-3-t9",
          "name": "Advanced GPU cluster tuning",
          "score": 2,
          "decision": "Optional",
          "subtopics": [
            "GPU cluster architecture: InfiniBand/RoCE and leaf-spine topology",
            "NCCL tuning, ring vs tree algorithms, and all-reduce optimization",
            "CUDA streams, kernel fusion, and memory bandwidth optimization",
            "GPU Direct RDMA and storage-to-GPU data paths",
            "Multi-node training scaling and gradient synchronization",
            "Cluster-level performance profiling and bottleneck analysis"
          ]
        }
      ],
      "build": [
        {
          "id": "3-3-b1",
          "text": "Load test with a documented bottleneck"
        },
        {
          "id": "3-3-b2",
          "text": "Failure injection or rollback tested"
        },
        {
          "id": "3-3-b3",
          "text": "Dashboard showing quality, latency, cost, and error rate"
        },
        {
          "id": "3-3-b4",
          "text": "Runbook written"
        },
        {
          "id": "3-3-b5",
          "text": "Postmortem for one simulated incident"
        },
        {
          "id": "3-3-b6",
          "text": "Cost-per-request and capacity estimate"
        }
      ],
      "gateItems": [
        {
          "id": "3-3-g1",
          "text": "Load test completed with a documented bottleneck"
        },
        {
          "id": "3-3-g2",
          "text": "Failure injection or rollback tested"
        },
        {
          "id": "3-3-g3",
          "text": "Dashboard shows quality, latency, cost, and error rate"
        },
        {
          "id": "3-3-g4",
          "text": "Runbook and postmortem written"
        },
        {
          "id": "3-3-g5",
          "text": "Explain why a managed service is or is not enough"
        }
      ],
      "skip": [
        "Kubernetes before Docker and CI/CD.",
        "Building a GPU cluster at home.",
        "Learning every serving framework.",
        "Platform work without a real workload to operate."
      ],
      "interviewQuestions": [
        {
          "q": "How do you decide what to alert on? Walk me through turning a p95 latency SLO into an actionable alerting policy.",
          "topic": "3-3-t5",
          "source": "Google SRE"
        },
        {
          "q": "A user reports slow responses, but dashboards show average latency is fine. What is likely happening and how do you find it?",
          "topic": "3-3-t1",
          "source": "Datadog"
        },
        {
          "q": "Design an eval gate that blocks a model deploy in CI. What metrics, datasets, and thresholds avoid both regressions and false alarms?",
          "topic": "3-3-t2",
          "source": "OpenAI"
        },
        {
          "q": "Your LLM app's cost doubled this month but usage stayed flat. How do you trace and attribute the cost increase?",
          "topic": "3-3-t3",
          "source": "LangChain"
        },
        {
          "q": "How do you trace a single user request through a multi-step LLM agent system, and what do you capture to debug latency and quality?",
          "topic": "3-3-t3",
          "source": "Anthropic"
        },
        {
          "q": "GPUs show 90% utilization but your serving is over-provisioned. Explain the gap and how you would measure real efficiency.",
          "topic": "3-3-t4",
          "source": "NVIDIA"
        },
        {
          "q": "Design an Airflow pipeline that retrains and evaluates a model nightly and promotes it only if it beats the current champion. What failure modes do you handle?",
          "topic": "3-3-t6",
          "source": "Airbnb"
        },
        {
          "q": "Explain retries, timeouts, and circuit breakers and how they interact. Why can naive retries make an incident worse?",
          "topic": "3-3-t7",
          "source": "Netflix"
        },
        {
          "q": "How would you load test a new inference endpoint before launch? Describe the test types and what thresholds would trigger a no-go.",
          "topic": "3-3-t8",
          "source": "Amazon"
        },
        {
          "q": "Describe how you would run a chaos experiment against a production inference service without causing a real outage. What do you measure?",
          "topic": "3-3-t8",
          "source": "Gremlin"
        },
        {
          "q": "What is the difference between an SLO and an SLA? Give an example where meeting your SLA still means you are failing your users.",
          "topic": "3-3-t5",
          "source": "Google SRE"
        },
        {
          "q": "How does continuous batching affect your latency metrics, and which percentile would you watch for token generation vs first token?",
          "topic": "3-3-t1",
          "source": "Together AI"
        },
        {
          "q": "You need to cut GPU spend 30% without degrading p99 latency. What levers do you pull and in what order?",
          "topic": "3-3-t4",
          "source": "Scale AI"
        },
        {
          "q": "What does MFU mean, and how would you diagnose a training cluster running at 20% MFU?",
          "topic": "3-3-t9",
          "source": "NVIDIA"
        }
      ]
    }
  ]
});
