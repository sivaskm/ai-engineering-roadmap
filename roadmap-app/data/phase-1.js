window.registerRoadmapPhase({
  "id": "phase-1",
  "code": "01",
  "title": "Primary track: production AI / LLM engineer",
  "shortTitle": "Primary: AI / LLM",
  "importance": 5,
  "goal": "Become a credible Senior AI Engineer / LLM Engineer, not just someone who has used LLM APIs.",
  "evidence": "Python 59–73% of postings; LLM/GenAI integration 63–100%; evaluation 37–56%; agents 36–58%; RAG 25–45%; cloud 24–34%; CI/CD 27%; observability/tracing 26%; MCP 20% and rising; SQL/data pipelines 20–21%; TypeScript 15%; fine-tuning 16–26%.",
  "chapters": [
    {
      "id": "ch-1-1",
      "code": "1.1",
      "title": "Production API and backend hardening",
      "importance": 5,
      "summary": "Turn one existing LLM/RAG feature into a real service: typed, tested, observable, and containerized.",
      "evidence": "Python, FastAPI, REST APIs, testing, and Docker are baseline expectations for production AI engineers.",
      "blogUrl": "../chapter-1.1/index.html",
      "courseSequence": "Main 1 first for FastAPI/API. Main 2 second for Docker. Do both. Do not start Docker until the API service runs locally and has tests.",
      "courses": [
        {
          "order": 1,
          "name": "Real Python: FastAPI learning path",
          "url": "https://realpython.com/learning-paths/fastapi/",
          "provider": "Real Python",
          "cost": "Free",
          "study": [
            "Typed endpoints",
            "Pydantic/request validation",
            "Dependency injection",
            "Project structure",
            "Endpoint testing",
            "Error handling"
          ],
          "skip": [
            "Reference-manual reading",
            "Deployment topics that belong in Chapter 1.6"
          ]
        },
        {
          "order": 2,
          "name": "KodeKloud: Docker Training Course for the Absolute Beginner",
          "url": "https://kodekloud.com/courses/docker-training-course-for-the-absolute-beginner",
          "provider": "KodeKloud",
          "cost": "Free lessons; paid labs optional",
          "study": [
            "Images and containers",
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
        }
      ],
      "gapFillers": [
        {
          "name": "Real Python: Python's asyncio: A Hands-On Walkthrough",
          "url": "https://realpython.com/async-io-python/",
          "study": "async/await, concurrency, timeouts, queues",
          "skip": "Event-loop internals"
        },
        {
          "name": "Real Python: pytest Tutorial",
          "url": "https://realpython.com/pytest-python-testing/",
          "study": "Fixtures, mocking, parametrization, test organization",
          "skip": "Plugin ecosystem"
        },
        {
          "name": "TestDriven.io: FastAPI tutorials",
          "url": "https://testdriven.io/blog/topics/fastapi/",
          "study": "TDD, project layout, integration tests",
          "skip": "Duplicate intro tutorials"
        }
      ],
      "topics": [
        {
          "id": "1-1-t1",
          "name": "Python + FastAPI typed endpoints",
          "score": 5,
          "decision": "Do first",
          "blogUrl": "../chapter-1.1/01-fastapi-typed-endpoints.html",
          "notebookUrl": "../chapter-1.1/colabs/01_fastapi_pydantic_foundations.ipynb",
          "subtopics": [
            "Understand type hints, generics, and TypedDict patterns",
            "Build a CRUD FastAPI app with path, query, and body params",
            "Use dependency injection and lifespan for shared resources",
            "Define typed request and response models on every endpoint",
            "Generate and validate OpenAPI schema for the API",
            "Structure routers, services, and config for growth",
            "Benchmark sync versus async endpoints under load"
          ]
        },
        {
          "id": "1-1-t2",
          "name": "Pydantic / request-response validation",
          "score": 5,
          "decision": "Do first",
          "blogUrl": "../chapter-1.1/02-pydantic-validation.html",
          "notebookUrl": "../chapter-1.1/colabs/01_fastapi_pydantic_foundations.ipynb",
          "subtopics": [
            "Master Pydantic v2 models, fields, and validators",
            "Validate nested models, unions, and discriminated unions",
            "Return consistent error payloads on validation failure",
            "Write custom validators for LLM prompts and payloads",
            "Apply constraints: ranges, patterns, lengths, defaults",
            "Understand v1 to v2 migration and performance changes",
            "Control serialization modes and field exclusion"
          ]
        },
        {
          "id": "1-1-t3",
          "name": "Unit and integration tests",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.1/03-unit-integration-tests.html",
          "notebookUrl": "../chapter-1.1/colabs/02_testing_fastapi_and_llm_mocks.ipynb",
          "subtopics": [
            "Write pytest unit tests for services and validators",
            "Mock LLM and vector calls with respx or monkeypatch",
            "Test endpoints with FastAPI TestClient and fixtures",
            "Cover async code and failure paths, not just happy path",
            "Set coverage targets and CI test gates",
            "Write integration tests with testcontainers or in-memory stores",
            "Parametrize edge cases and boundary values"
          ]
        },
        {
          "id": "1-1-t4",
          "name": "Async, streaming, timeouts",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.1/04-async-streaming-timeouts.html",
          "notebookUrl": "../chapter-1.1/colabs/03_async_streaming_retries_ratelimit.ipynb",
          "subtopics": [
            "Understand coroutines, tasks, and the event loop",
            "Stream LLM tokens via SSE or chunked responses",
            "Set client and server timeouts at every hop",
            "Handle backpressure and slow consumers",
            "Use httpx and asyncpg for non-blocking I/O",
            "Benchmark sync versus async throughput",
            "Propagate cancellation when a client disconnects"
          ]
        },
        {
          "id": "1-1-t5",
          "name": "Error handling, retries, rate limiting",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.1/05-errors-retries-ratelimits.html",
          "notebookUrl": "../chapter-1.1/colabs/03_async_streaming_retries_ratelimit.ipynb",
          "subtopics": [
            "Design a typed exception hierarchy and global handlers",
            "Map provider errors to stable HTTP responses",
            "Implement exponential backoff with jitter and retries",
            "Add rate limiting with slowapi or a token bucket",
            "Handle upstream 429 and 5xx gracefully",
            "Log retries and circuit-breaker state transitions",
            "Return safe, actionable errors without leaking internals"
          ]
        },
        {
          "id": "1-1-t6",
          "name": "API keys and secrets handling",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.1/06-api-keys-secrets.html",
          "notebookUrl": "../chapter-1.1/colabs/04_secrets_logging_and_docker_configs.ipynb",
          "subtopics": [
            "Separate secrets from code using env vars and .env",
            "Use a secrets manager (AWS/GCP/Vault) in production",
            "Rotate keys and never log or echo secrets",
            "Scope keys by environment and least privilege",
            "Compare API keys, OAuth, and service-account auth",
            "Audit secret access and detect leakage"
          ]
        },
        {
          "id": "1-1-t7",
          "name": "Structured logs with request IDs",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.1/07-structured-logs-request-ids.html",
          "notebookUrl": "../chapter-1.1/colabs/04_secrets_logging_and_docker_configs.ipynb",
          "subtopics": [
            "Understand structured logging and log levels",
            "Add correlation and request-ID middleware",
            "Emit JSON logs with trace, latency, and context fields",
            "Integrate OpenTelemetry or a structured log sink",
            "Avoid logging PII, prompts, and secrets",
            "Correlate logs across async tasks and retries",
            "Define sampling and retention for high volume"
          ]
        },
        {
          "id": "1-1-t8",
          "name": "Docker images, Compose, containers",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.1/08-docker-compose-containers.html",
          "notebookUrl": "../chapter-1.1/colabs/04_secrets_logging_and_docker_configs.ipynb",
          "subtopics": [
            "Write a multi-stage Dockerfile for FastAPI",
            "Pin base images and run as non-root",
            "Compose app plus database and vector store",
            "Optimize layer caching and image size",
            "Pass secrets and env safely into containers",
            "Add healthchecks and graceful shutdown",
            "Rebuild and restart safely with zero-downtime"
          ]
        },
        {
          "id": "1-1-t9",
          "name": "Deep asyncio / event-loop internals",
          "score": 2,
          "decision": "Optional",
          "blogUrl": "../chapter-1.1/09-deep-asyncio-internals.html",
          "notebookUrl": "../chapter-1.1/colabs/05_asyncio_internals_and_k8s_optional.ipynb",
          "subtopics": [
            "Understand event loop, tasks, and awaitables",
            "Recognize blocking calls that stall the loop",
            "Use gather, create_task, and to_thread correctly",
            "Debug starvation, deadlocks, and cancellation",
            "Explain GIL impact on CPU-bound LLM work",
            "Profile loop latency with asyncio debug mode"
          ]
        },
        {
          "id": "1-1-t10",
          "name": "Microservices and Kubernetes at this stage",
          "score": 1,
          "decision": "Skip for now",
          "blogUrl": "../chapter-1.1/10-microservices-kubernetes-optional.html",
          "notebookUrl": "../chapter-1.1/colabs/05_asyncio_internals_and_k8s_optional.ipynb",
          "subtopics": [
            "Recognize when a modular monolith is the right call",
            "Learn pods, services, deployments, and ingress basics",
            "Deploy FastAPI to Kubernetes with manifests",
            "Add readiness and liveness probes plus limits",
            "Understand when a service mesh is actually needed",
            "Articulate monolith-versus-microservices trade-offs"
          ]
        }
      ],
      "build": [
        {
          "id": "1-1-b1",
          "text": "Typed request and response schemas"
        },
        {
          "id": "1-1-b2",
          "text": "Streaming and non-streaming endpoints"
        },
        {
          "id": "1-1-b3",
          "text": "Retries, timeouts, rate limiting, and error handling"
        },
        {
          "id": "1-1-b4",
          "text": "API key management and secrets handling"
        },
        {
          "id": "1-1-b5",
          "text": "Unit tests and at least one integration test"
        },
        {
          "id": "1-1-b6",
          "text": "Structured logs with request IDs"
        }
      ],
      "gateItems": [],
      "skip": [
        "Building a new backend framework from scratch.",
        "Microservice splitting before you have a working monolith.",
        "Kubernetes before the service is clean in Docker."
      ],
      "interviewQuestions": [
        {
          "q": "In FastAPI, what is the practical difference between sync and async route handlers, and when does a sync def handler block the event loop?",
          "topic": "1-1-t1",
          "source": "common FAANG screen"
        },
        {
          "q": "How would you structure a growing FastAPI app — routers, dependencies, config, and typed response models — to stay maintainable?",
          "topic": "1-1-t1",
          "source": "take-home"
        },
        {
          "q": "How does Pydantic v2 improve validation performance over v1, and can you write a custom validator for a constrained request model?",
          "topic": "1-1-t2",
          "source": "Meta"
        },
        {
          "q": "Design a POST endpoint that streams LLM tokens to the client. How do you handle timeouts, backpressure, and client disconnects?",
          "topic": "1-1-t4",
          "source": "startup"
        },
        {
          "q": "How would you test a FastAPI service that calls an external LLM API? Show both mocking and integration-test strategies.",
          "topic": "1-1-t3",
          "source": "take-home"
        },
        {
          "q": "Your LLM provider intermittently returns 429 and 5xx. Design a retry and rate-limiting strategy with exponential backoff and jitter.",
          "topic": "1-1-t5",
          "source": "Amazon"
        },
        {
          "q": "Design the error-handling layer for a public LLM API: exception hierarchy, HTTP status mapping, and client-safe error bodies.",
          "topic": "1-1-t5",
          "source": "system design"
        },
        {
          "q": "Where do you store API keys and secrets, and how do you keep them out of logs, images, and client code?",
          "topic": "1-1-t6",
          "source": "Microsoft"
        },
        {
          "q": "How do you propagate a request ID and correlate structured JSON logs across an async FastAPI request?",
          "topic": "1-1-t7",
          "source": "startup"
        },
        {
          "q": "Write a production Dockerfile for a Python FastAPI service. What makes it small, secure, and fast to rebuild?",
          "topic": "1-1-t8",
          "source": "common FAANG screen"
        },
        {
          "q": "An async endpoint hangs only under load. Which blocking calls would you hunt for, and how would you pinpoint the culprit?",
          "topic": "1-1-t9",
          "source": "startup"
        },
        {
          "q": "When would you argue against splitting a FastAPI monolith into microservices? Give the concrete trade-offs.",
          "topic": "1-1-t10",
          "source": "system design"
        }
      ]
    },
    {
      "id": "ch-1-2",
      "code": "1.2",
      "title": "LLM application fundamentals",
      "importance": 5,
      "summary": "Learn the production patterns around LLM APIs: structured outputs, tools, budgets, fallbacks, and model selection.",
      "evidence": "LLM/GenAI integration appears in 63–100% of AI engineer postings; prompt engineering is common but fading as a standalone title; tool calling and structured outputs are baseline.",
      "blogUrl": "../chapter-1.2/index.html",
      "courseSequence": "Main 1 first for structured LLM app patterns. Main 2 second for current API/agent/evals modules. Do not complete all of OpenAI Academy.",
      "courses": [
        {
          "order": 1,
          "name": "DeepLearning.AI: Building Systems with the ChatGPT API",
          "url": "https://www.deeplearning.ai/courses/chatgpt-building-system",
          "provider": "DeepLearning.AI",
          "cost": "Free during beta; PRO optional",
          "study": [
            "Prompt/context structure",
            "Classification",
            "Moderation",
            "Chain-of-thought",
            "Evaluation",
            "Tool use",
            "Chaining"
          ],
          "skip": [
            "Intro prompt-writing lessons",
            "Basic chatbot setup"
          ]
        },
        {
          "order": 2,
          "name": "OpenAI Academy",
          "url": "https://academy.openai.com/",
          "provider": "OpenAI",
          "cost": "Free",
          "study": [
            "Current Build with AI modules",
            "API usage",
            "Structured outputs",
            "Tool calling",
            "Evals",
            "Agent basics"
          ],
          "skip": [
            "ChatGPT basics",
            "Productivity prompting",
            "Business adoption",
            "Product tours"
          ]
        }
      ],
      "gapFillers": [
        {
          "name": "Claude Academy",
          "url": "https://academy.claude.com/",
          "study": "Claude API, prompt/context engineering, tool use, agent patterns if using Claude",
          "skip": "General AI-fluency and product-basics lessons"
        },
        {
          "name": "OpenAI Cookbook",
          "url": "https://developers.openai.com/cookbook",
          "study": "Structured outputs, tool calling, batching, caching, cost/latency patterns",
          "skip": "Unrelated vision, audio, image, and fine-tuning recipes"
        },
        {
          "name": "Anthropic: Building effective agents",
          "url": "https://www.anthropic.com/research/building-effective-agents",
          "study": "Workflow vs agent, routing patterns",
          "skip": "Nothing; short read"
        }
      ],
      "topics": [
        {
          "id": "1-2-t1",
          "name": "LLM API/SDK integration",
          "score": 5,
          "decision": "Do first",
          "blogUrl": "../chapter-1.2/01-llm-api-integration.html",
          "notebookUrl": "../chapter-1.2/colabs/01_llm_api_prompts_structured.ipynb",
          "subtopics": [
            "OpenAI / Anthropic / Google chat-completions API shapes and error model",
            "Streaming responses via SSE and server-sent event parsing",
            "Authentication, rate limits, retries with exponential backoff and jitter",
            "Structured SDK client vs raw HTTP; connection pooling and timeouts",
            "Async and batch endpoints plus parallel request orchestration",
            "Model routing, version pinning, and canary rollouts",
            "Observability: request IDs, latency, and token logging",
            "Graceful degradation and queueing under provider outages"
          ]
        },
        {
          "id": "1-2-t2",
          "name": "Tool calling and function schemas",
          "score": 5,
          "decision": "Do first",
          "blogUrl": "../chapter-1.2/04-tool-calling.html",
          "notebookUrl": "../chapter-1.2/colabs/02_tool_calling_and_evals.ipynb",
          "subtopics": [
            "Tool/function calling request format and JSON Schema definitions",
            "Designing granular, side-effect-safe tool signatures",
            "Parsing tool-call arguments, validation, and error feedback loops",
            "Multi-tool selection, parallel calls, and tool-choice forcing",
            "Executing tools and marshalling results back into the conversation",
            "Handling malformed arguments with retry and re-prompt strategies",
            "ReAct / agentic loops with max-iteration and cost safeguards",
            "Tool sandboxing, timeouts, and permissioning"
          ]
        },
        {
          "id": "1-2-t3",
          "name": "Prompt/context engineering",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.2/02-prompt-context-engineering.html",
          "notebookUrl": "../chapter-1.2/colabs/01_llm_api_prompts_structured.ipynb",
          "subtopics": [
            "System vs user vs assistant message roles and precedence",
            "Few-shot exemplars and in-context learning",
            "Instruction clarity, delimiters, and output-format specification",
            "Context window management and truncation strategies",
            "Prompt injection and jailbreak defenses",
            "Prompt versioning, A/B testing, and regression evals",
            "Chain-of-thought and reasoning scaffold patterns",
            "Token-aware prompt composition and template libraries"
          ]
        },
        {
          "id": "1-2-t4",
          "name": "Structured outputs and JSON schema validation",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.2/03-structured-outputs.html",
          "notebookUrl": "../chapter-1.2/colabs/01_llm_api_prompts_structured.ipynb",
          "subtopics": [
            "JSON mode, response_format, and strict structured-output APIs",
            "Authoring robust JSON Schemas and constraining enums",
            "Pydantic/typed model generation from schemas",
            "Post-hoc validation, repair, and retry loops",
            "Handling arrays, nesting, and reference/recursion limits",
            "Streaming partial-JSON decoding and incremental parsing",
            "Common failures: truncation, trailing commas, schema drift",
            "Eval against golden schemas and field-level accuracy"
          ]
        },
        {
          "id": "1-2-t5",
          "name": "Token, latency and cost budgets",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.2/05-token-latency-cost.html",
          "notebookUrl": "../chapter-1.2/colabs/03_tokens_latency_cost_caching_fallback.ipynb",
          "subtopics": [
            "Token counting, tokenizers, and BPE/byte-level encoding",
            "Input vs output token pricing and total-cost estimation",
            "Time-to-first-token vs tokens/sec and latency budgets",
            "Reducing tokens via compaction, summarization, and precision",
            "Caching economics and cache-hit billing",
            "Setting per-request and per-user spend limits",
            "Monitoring token usage drift and cost anomalies"
          ]
        },
        {
          "id": "1-2-t6",
          "name": "Caching, batching, fallback models",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.2/06-caching-batching-fallback.html",
          "notebookUrl": "../chapter-1.2/colabs/03_tokens_latency_cost_caching_fallback.ipynb",
          "subtopics": [
            "Semantic vs exact/prefix caching and invalidation",
            "Batch/async endpoints for high-throughput offline jobs",
            "Request batching and concurrency tuning",
            "Fallback model chains and routing on error or quality",
            "Model families with price/latency tiers for smart routing",
            "Idempotency, deduplication, and cache-key design",
            "Evaluating cached-response staleness and safety"
          ]
        },
        {
          "id": "1-2-t7",
          "name": "RAG vs fine-tuning vs deterministic logic",
          "score": 4,
          "decision": "Do after 5s",
          "blogUrl": "../chapter-1.2/07-rag-vs-fine-tuning-vs-deterministic.html",
          "notebookUrl": "../chapter-1.2/colabs/04_rag_vs_finetuning_vs_deterministic.ipynb",
          "subtopics": [
            "Retrieve vs fine-tune vs hardcode decision framework",
            "Cost, latency, and data trade-offs of each approach",
            "Combining RAG with fine-tuned embeddings and rerankers",
            "Deterministic pre/post-processing and guardrails",
            "Knowledge cutoff, freshness, and update cadence",
            "Hybrid architectures: retrieval plus task-specific fine-tuning",
            "When a rules engine or classifier beats an LLM"
          ]
        },
        {
          "id": "1-2-t8",
          "name": "Multimodal features",
          "score": 2,
          "decision": "Optional",
          "blogUrl": "../chapter-1.2/08-multimodal-optional.html",
          "notebookUrl": "../chapter-1.2/colabs/05_multimodal_and_frameworks_optional.ipynb",
          "subtopics": [
            "Vision input: image encoding, token cost, and model support",
            "Structured data extraction from images and documents",
            "Audio transcription and speech-to-text integration",
            "Multimodal output: image and audio generation APIs",
            "Cost and latency of multimodal tokens",
            "OCR plus LLM pipelines for scanned documents"
          ]
        },
        {
          "id": "1-2-t9",
          "name": "Framework-specific shortcuts",
          "score": 2,
          "decision": "Optional",
          "blogUrl": "../chapter-1.2/09-frameworks-optional.html",
          "notebookUrl": "../chapter-1.2/colabs/05_multimodal_and_frameworks_optional.ipynb",
          "subtopics": [
            "LangChain abstractions: chains, agents, and retrievers",
            "LlamaIndex: indexes, query engines, and node parsers",
            "Instructor / Outlines for structured outputs",
            "LiteLLM for unified multi-provider routing",
            "When to use a framework vs plain SDK calls",
            "Framework pitfalls: hidden prompts, token bloat, version churn"
          ]
        }
      ],
      "build": [
        {
          "id": "1-2-b1",
          "text": "Add structured outputs"
        },
        {
          "id": "1-2-b2",
          "text": "Add tool/function calling"
        },
        {
          "id": "1-2-b3",
          "text": "Add cost and latency measurements"
        },
        {
          "id": "1-2-b4",
          "text": "Add a fallback path when the primary model fails"
        }
      ],
      "gateItems": [],
      "skip": [
        "“Prompt engineering” as a standalone career target.",
        "Memorizing prompt tricks without evaluation.",
        "Fine-tuning before you have a retrieval and evaluation baseline."
      ],
      "interviewQuestions": [
        {
          "q": "Walk me through how you'd design a robust LLM API integration layer that handles rate limits, retries, and provider outages.",
          "topic": "1-2-t1",
          "source": "Meta"
        },
        {
          "q": "How do you design function/tool schemas so a model calls them reliably, and how do you handle invalid arguments?",
          "topic": "1-2-t2",
          "source": "OpenAI"
        },
        {
          "q": "Explain how tool calling works under the hood and how you'd force the model to call a specific tool.",
          "topic": "1-2-t2",
          "source": "Anthropic"
        },
        {
          "q": "How do you guarantee the model returns valid JSON matching a schema, and what do you do when it doesn't?",
          "topic": "1-2-t4",
          "source": "OpenAI"
        },
        {
          "q": "How would you estimate and then reduce token costs and latency for a high-volume feature?",
          "topic": "1-2-t5",
          "source": "Amazon"
        },
        {
          "q": "Design a prompt with few-shot examples for a classification task, and explain how you'd A/B test it.",
          "topic": "1-2-t3",
          "source": "Google"
        },
        {
          "q": "How do you defend against prompt injection in a production agent that calls external tools?",
          "topic": "1-2-t3",
          "source": "startup"
        },
        {
          "q": "When would you use a semantic cache, and how do you avoid serving stale or unsafe cached responses?",
          "topic": "1-2-t6",
          "source": "common LLM system-design round"
        },
        {
          "q": "Given a concrete task, how do you decide between RAG, fine-tuning, and plain deterministic code?",
          "topic": "1-2-t7",
          "source": "Meta"
        },
        {
          "q": "How do you implement streaming with partial JSON decoding and keep perceived latency low?",
          "topic": "1-2-t4",
          "source": "startup"
        },
        {
          "q": "How do you route requests across multiple models by cost, latency, and quality?",
          "topic": "1-2-t6",
          "source": "common LLM system-design round"
        },
        {
          "q": "What are the trade-offs of LangChain/LlamaIndex versus writing raw SDK calls yourself?",
          "topic": "1-2-t9",
          "source": "startup"
        }
      ]
    },
    {
      "id": "ch-1-3",
      "code": "1.3",
      "title": "Retrieval-augmented generation, done properly",
      "importance": 5,
      "summary": "Go beyond tutorial RAG: hybrid retrieval, reranking, citations, filters, failure analysis, and measurable retrieval quality.",
      "evidence": "RAG appears in roughly 25–45% of AI engineer postings; vector databases 7–18%; retrieval evaluation is a key differentiator.",
      "courseSequence": "Main 1 first for advanced retrieval and evaluation. Main 2 second only for RAG lifecycle/basic gaps. Do not complete all 21 Microsoft lessons.",
      "courses": [
        {
          "order": 1,
          "name": "DeepLearning.AI: Building and Evaluating Advanced RAG",
          "url": "https://www.deeplearning.ai/courses/building-evaluating-advanced-rag",
          "provider": "DeepLearning.AI",
          "cost": "Free during beta; PRO optional",
          "study": [
            "Advanced RAG pipeline",
            "RAG triad metrics",
            "Sentence-window retrieval",
            "Auto-merging retrieval",
            "Evaluation and experiment tracking"
          ],
          "skip": [
            "Framework setup for a library you are not using",
            "Basic prompt intro"
          ]
        },
        {
          "order": 2,
          "name": "Microsoft Generative AI for Beginners",
          "url": "https://github.com/microsoft/generative-ai-for-beginners",
          "provider": "Microsoft",
          "cost": "Free",
          "study": [
            "RAG lessons",
            "Vector database lesson",
            "RAG application lifecycle lessons"
          ],
          "skip": [
            "Setup",
            "Basic LLM lessons",
            "Vision/audio",
            "Unrelated app lessons"
          ]
        }
      ],
      "gapFillers": [
        {
          "name": "Pinecone Learn",
          "url": "https://www.pinecone.io/learn/",
          "study": "Vector search, embeddings, metadata filters, hybrid search",
          "skip": "Vendor comparisons"
        },
        {
          "name": "LlamaIndex blog",
          "url": "https://www.llamaindex.ai/blog",
          "study": "Ingestion, indexing, retrieval if using LlamaIndex",
          "skip": "Framework posts not matching your stack"
        },
        {
          "name": "Qdrant blog",
          "url": "https://qdrant.tech/blog/",
          "study": "Filtering, payload design, hybrid retrieval if using Qdrant",
          "skip": "Product announcements"
        },
        {
          "name": "OpenAI Cookbook",
          "url": "https://developers.openai.com/cookbook",
          "study": "RAG recipes and evaluation examples",
          "skip": "Unrelated recipes"
        }
      ],
      "topics": [
        {
          "id": "1-3-t1",
          "name": "RAG architecture and pipeline",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Indexing vs retrieval vs generation stages and their contracts",
            "Ingestion pipeline: parse, clean, chunk, embed, store",
            "Query-time flow: rewrite, retrieve, rerank, generate",
            "Choosing naive vs advanced RAG patterns",
            "Query transformation: HyDE, multi-query, decomposition",
            "Orchestrating retrieval plus generation with citations",
            "End-to-end latency and reliability budgets",
            "RAG eval metrics: faithfulness, relevance, recall"
          ]
        },
        {
          "id": "1-3-t2",
          "name": "Embeddings, hybrid search, vector DB",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Embedding model selection and dimension trade-offs",
            "Dense vs sparse (BM25) vs hybrid retrieval fusion",
            "Vector similarity: cosine, dot product, normalization",
            "ANN indexes: HNSW, IVF-PQ and recall/latency tuning",
            "Choosing a vector DB: pgvector, Qdrant, Weaviate, Pinecone",
            "Metadata and filter pushdown alongside vector search",
            "Reindexing and embedding version management"
          ]
        },
        {
          "id": "1-3-t3",
          "name": "Citation and source attribution",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Grounding generated answers in retrieved chunks",
            "Citation formatting, inline references, and provenance",
            "Attributed vs unattributed generation and answer refusal",
            "Verifying claims against sources via attribution eval",
            "Handling partial evidence and unsupported statements",
            "Citation UX: linking, hover previews, source ranking"
          ]
        },
        {
          "id": "1-3-t4",
          "name": "Chunking and document structure",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Fixed-size vs recursive vs semantic chunking",
            "Chunk overlap, boundaries, and splitting strategies",
            "Preserving headings, tables, lists, and code structure",
            "Parent-document and small-to-big retrieval patterns",
            "Per-document-type parsers: PDF, HTML, Markdown, tables",
            "Chunk size vs embedding quality trade-offs"
          ]
        },
        {
          "id": "1-3-t5",
          "name": "Reranking and context compression",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Cross-encoder vs bi-encoder reranking",
            "Reranker selection: Cohere, bge, cross-encoders",
            "Top-k selection and score calibration",
            "Context compression and LLM summarization of retrieved docs",
            "Long-context packing and prompt-window budgeting",
            "Fusion of multiple retrievers before reranking"
          ]
        },
        {
          "id": "1-3-t6",
          "name": "Metadata filters and permissions",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Storing document metadata: source, date, author, ACLs",
            "Filtering by tenant/user/permission at query time",
            "Combining vector and SQL/metadata filters correctly",
            "PII and sensitive data redaction before indexing",
            "Access-control enforcement and data-leakage prevention",
            "Filter pushdown vs post-filtering trade-offs"
          ]
        },
        {
          "id": "1-3-t7",
          "name": "Stale/conflicting data handling",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Detecting stale documents and freshness scoring",
            "Timestamp-aware retrieval and recency boosting",
            "Resolving conflicting sources and versions",
            "Update/delete strategies and reindexing workflows",
            "Handling corrections, retractions, and rollbacks",
            "Entity resolution across overlapping sources"
          ]
        },
        {
          "id": "1-3-t8",
          "name": "Retrieval failure analysis",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Diagnosing missed retrievals and irrelevant hits",
            "Building golden query sets and recall benchmarks",
            "Tracing failures across embeddings, chunking, and rerank",
            "Failure modes: low recall, wrong context, hallucination",
            "Iterating on query rewriting and index tuning",
            "A/B testing retrieval changes with eval harnesses"
          ]
        },
        {
          "id": "1-3-t9",
          "name": "Vector DB internals / benchmarking",
          "score": 2,
          "decision": "Optional",
          "subtopics": [
            "HNSW graph construction and search internals",
            "IVF, PQ, and quantization trade-offs",
            "Index build times, memory, and disk footprint",
            "Benchmarking recall vs QPS vs latency (ANN-Benchmarks)",
            "Tuning ef_search, ef_construction, and M parameters",
            "Product quantization accuracy degradation"
          ]
        },
        {
          "id": "1-3-t10",
          "name": "Building your own embedding model",
          "score": 1,
          "decision": "Skip",
          "subtopics": [
            "Contrastive learning and training objectives (InfoNCE)",
            "Hard-negative mining strategies",
            "Fine-tuning a base encoder (e.g., BERT) for retrieval",
            "Training data: pairs, positives, and negatives",
            "Evaluation with MTEB and retrieval benchmarks",
            "Distillation from larger embedding models"
          ]
        }
      ],
      "build": [
        {
          "id": "1-3-b1",
          "text": "Hybrid retrieval and reranking"
        },
        {
          "id": "1-3-b2",
          "text": "Inline citations"
        },
        {
          "id": "1-3-b3",
          "text": "A small golden question set"
        },
        {
          "id": "1-3-b4",
          "text": "Metrics: retrieval hit rate, groundedness, refusal behavior, latency, cost"
        },
        {
          "id": "1-3-b5",
          "text": "A clear failure report showing where retrieval failed and how you fixed it"
        }
      ],
      "gateItems": [],
      "skip": [
        "Tutorial RAG that only says “chat with your PDF.”",
        "Vector database comparison shopping.",
        "Building your own embedding model."
      ],
      "interviewQuestions": [
        {
          "q": "Design an end-to-end RAG system for a large document corpus. What are the main components and where do you optimize first?",
          "topic": "1-3-t1",
          "source": "Meta"
        },
        {
          "q": "How do you choose between dense, sparse, and hybrid retrieval? Explain your embedding and vector DB choices.",
          "topic": "1-3-t2",
          "source": "Google"
        },
        {
          "q": "How do you ground LLM answers in retrieved sources and produce trustworthy citations?",
          "topic": "1-3-t3",
          "source": "Anthropic"
        },
        {
          "q": "How do you decide on a chunking strategy, and how does it affect retrieval quality?",
          "topic": "1-3-t4",
          "source": "Amazon"
        },
        {
          "q": "When would you add a reranker, and how do you balance its latency cost against retrieval gains?",
          "topic": "1-3-t5",
          "source": "common RAG system-design round"
        },
        {
          "q": "How do you enforce per-user document permissions so the LLM never leaks data across tenants?",
          "topic": "1-3-t6",
          "source": "startup"
        },
        {
          "q": "How do you handle stale documents and conflicting information across sources?",
          "topic": "1-3-t7",
          "source": "Google"
        },
        {
          "q": "A user reports the model gave a wrong answer even though the document is indexed. How do you debug it?",
          "topic": "1-3-t8",
          "source": "Meta"
        },
        {
          "q": "How do you evaluate a RAG pipeline and choose between faithfulness, answer relevance, and retrieval recall?",
          "topic": "1-3-t1",
          "source": "Anthropic"
        },
        {
          "q": "Explain how HNSW achieves fast approximate search and how you'd benchmark recall vs QPS.",
          "topic": "1-3-t9",
          "source": "Google"
        },
        {
          "q": "How would you build or fine-tune your own embedding model for a specialized domain?",
          "topic": "1-3-t10",
          "source": "startup"
        },
        {
          "q": "How do you trace a bad retrieval to embedding, chunking, or reranking and fix it?",
          "topic": "1-3-t8",
          "source": "Meta"
        }
      ]
    },
    {
      "id": "ch-1-4",
      "code": "1.4",
      "title": "Evaluation and observability",
      "importance": 5,
      "summary": "This is the highest-leverage differentiator in the job-post data. Build evaluation as a discipline, not a single accuracy number.",
      "evidence": "Evaluation appears in 37–56% of AI engineer postings depending on coding method. Error analysis, judge calibration, traces, and regression gates are core senior signals.",
      "courseSequence": "One main course only. Use gap-fillers for missing metrics, tracing, and LLM-as-judge calibration.",
      "courses": [
        {
          "order": 1,
          "name": "DeepLearning.AI: Evaluating and Debugging Generative AI",
          "url": "https://www.deeplearning.ai/courses/evaluating-debugging-generative-ai",
          "provider": "DeepLearning.AI",
          "cost": "Free during beta; PRO optional",
          "study": [
            "Evaluation datasets",
            "Tracing",
            "Debugging",
            "Regression checks",
            "Experiment tracking",
            "LLM evaluation"
          ],
          "skip": [
            "Platform-specific UI walkthroughs for a tool you are not using"
          ]
        }
      ],
      "gapFillers": [
        {
          "name": "LangChain blog",
          "url": "https://blog.langchain.dev/",
          "study": "Evaluation and tracing posts if using LangChain/LangSmith",
          "skip": "Framework release posts"
        },
        {
          "name": "Arize blog",
          "url": "https://arize.com/blog/",
          "study": "Online monitoring, drift, LLM observability",
          "skip": "Unrelated ML monitoring content"
        },
        {
          "name": "Confident AI blog",
          "url": "https://www.confident-ai.com/blog",
          "study": "LLM-as-judge, rubric design, regression testing",
          "skip": "Vendor comparisons"
        },
        {
          "name": "DeepLearning.AI: Red Teaming LLM Applications",
          "url": "https://www.deeplearning.ai/courses/red-teaming-llm-applications",
          "study": "Failure and guardrail-testing sections",
          "skip": "Advanced automation; course is concept-heavy with no code examples"
        }
      ],
      "topics": [
        {
          "id": "1-4-t1",
          "name": "Error analysis and evaluation design",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Define evaluation goals before choosing the model",
            "Classify errors: correctness, relevance, hallucination, refusal",
            "Build failure taxonomies from real production logs",
            "Align evals to product and user success metrics",
            "Separate offline eval scores from online outcomes",
            "Sample and stratify data for reliable evaluation",
            "Prioritize fixes by error impact and frequency"
          ]
        },
        {
          "id": "1-4-t2",
          "name": "Golden datasets and edge-case suites",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Curate golden datasets from representative real traffic",
            "Build edge-case suites for ambiguity, contradiction, low-resource inputs",
            "Version, deduplicate, and manage eval datasets",
            "Prevent leakage between training and eval data",
            "Maintain evolving regression suites as product changes",
            "Apply label quality controls and annotator agreement",
            "Track dataset provenance and coverage gaps"
          ]
        },
        {
          "id": "1-4-t3",
          "name": "Evaluation regression gates in CI",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Run evals as a blocking step in CI",
            "Set thresholds per metric and per task",
            "Use fast smoke evals versus full nightly suites",
            "Cache and fix seeds for deterministic scoring",
            "Alert on score drops with root-cause triage",
            "Promote candidates only after passing gates",
            "Remediate eval drift and flaky tests"
          ]
        },
        {
          "id": "1-4-t4",
          "name": "Retrieval vs generation metrics",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Measure retrieval with recall, precision, MRR, nDCG",
            "Measure generation with faithfulness, relevance, coherence",
            "Distinguish retrieval failure from generation failure",
            "Compute context precision and context recall",
            "Score groundedness against retrieved context",
            "Apply component-level and end-to-end RAG metrics",
            "Optimize the component responsible for observed failures"
          ]
        },
        {
          "id": "1-4-t5",
          "name": "LLM-as-judge and judge calibration",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Design judge prompts and rubrics with examples",
            "Measure judge agreement against human labels",
            "Detect judge bias: position, verbosity, self-preference",
            "Calibrate judges on held-out annotated sets",
            "Combine multiple judges via majority or consensus",
            "Guard against judge contamination and overfitting",
            "Decide when LLM-judge suffices versus human review"
          ]
        },
        {
          "id": "1-4-t6",
          "name": "Human review and SME review",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Design review protocols and annotation guidelines",
            "Select samples efficiently for human review bandwidth",
            "Measure inter-rater reliability with Cohen's kappa",
            "Structure SME review for domain-specific accuracy",
            "Reconcile disagreements and ambiguous edge cases",
            "Convert human feedback into eval improvements",
            "Route highest-risk outputs to human review"
          ]
        },
        {
          "id": "1-4-t7",
          "name": "Trace inspection for multi-step flows",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Instrument each step with spans and metadata",
            "Trace retrieval, tool calls, and the final answer",
            "Replay traces to reproduce failures deterministically",
            "Identify error propagation across multi-step flows",
            "Visualize latency and token usage per step",
            "Pinpoint the step responsible for bad outcomes",
            "Reuse traces for debugging and regression tests"
          ]
        },
        {
          "id": "1-4-t8",
          "name": "Online monitoring: quality, latency, cost",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Monitor production quality signals and drift",
            "Track p50, p95, p99 latency and throughput",
            "Track token usage and cost per request",
            "Set alerts on metric regression and anomalies",
            "Correlate online outcomes with offline evals",
            "Monitor refusal rates and safety signals",
            "Build dashboards for on-call and weekly review"
          ]
        },
        {
          "id": "1-4-t9",
          "name": "Statistical significance and confidence intervals",
          "score": 3,
          "decision": "Do if targeting senior roles",
          "subtopics": [
            "Use confidence intervals for eval comparisons",
            "Apply bootstrap sampling for robust metric estimates",
            "Detect meaningful differences versus noise",
            "Understand sample size requirements",
            "Use paired tests for A/B eval comparisons",
            "Avoid p-hacking across many metrics",
            "Report variance and uncertainty in eval results"
          ]
        },
        {
          "id": "1-4-t10",
          "name": "One single “accuracy” number",
          "score": 1,
          "decision": "Skip",
          "subtopics": [
            "Explain why a single accuracy number hides failure modes",
            "Show how aggregated scores mask per-class errors",
            "Decompose accuracy into task-specific metric families",
            "Recognize when one number misleads stakeholders",
            "Advocate for multi-metric dashboards",
            "Match metrics to user-facing product goals"
          ]
        }
      ],
      "build": [
        {
          "id": "1-4-b1",
          "text": "A baseline score before changes"
        },
        {
          "id": "1-4-b2",
          "text": "A regression test that fails when quality drops"
        },
        {
          "id": "1-4-b3",
          "text": "A dashboard or report with quality, latency, and cost"
        },
        {
          "id": "1-4-b4",
          "text": "At least five documented failure cases and fixes"
        }
      ],
      "gateItems": [],
      "skip": [
        "Chasing a single “accuracy” number.",
        "Adding an eval framework without a real test set.",
        "Using an LLM judge without calibrating it against human labels."
      ],
      "interviewQuestions": [
        {
          "q": "How do you design an evaluation for a new LLM feature from scratch? Walk me through your process.",
          "topic": "1-4-t1",
          "source": "Meta"
        },
        {
          "q": "Overall accuracy improved but users report worse answers. How do you diagnose the mismatch?",
          "topic": "1-4-t1",
          "source": "Startup"
        },
        {
          "q": "How do you build and maintain a golden dataset that stays trustworthy as the product evolves?",
          "topic": "1-4-t2",
          "source": "Anthropic"
        },
        {
          "q": "How do you prevent train/eval leakage and keep edge cases covered in your eval suites?",
          "topic": "1-4-t2",
          "source": "OpenAI"
        },
        {
          "q": "Design an eval regression gate for CI. What thresholds, speeds, and rollout rules would you choose?",
          "topic": "1-4-t3",
          "source": "Google"
        },
        {
          "q": "How do you measure retrieval quality versus generation quality separately in a RAG system?",
          "topic": "1-4-t4",
          "source": "Meta"
        },
        {
          "q": "What metrics help you decide whether a bad answer came from retrieval or from generation?",
          "topic": "1-4-t4",
          "source": "Startup"
        },
        {
          "q": "How do you calibrate an LLM judge so its scores agree with human raters?",
          "topic": "1-4-t5",
          "source": "Anthropic"
        },
        {
          "q": "Your LLM judge's scores drifted over time. How do you detect and correct judge bias?",
          "topic": "1-4-t5",
          "source": "OpenAI"
        },
        {
          "q": "When does LLM-as-judge suffice, and when do you need human or SME review instead?",
          "topic": "1-4-t6",
          "source": "Meta"
        },
        {
          "q": "A multi-step agent produced a wrong answer. How do you use traces to pinpoint the failing step?",
          "topic": "1-4-t7",
          "source": "Anthropic"
        },
        {
          "q": "What do you monitor in production for an LLM product, and what alerts would you configure?",
          "topic": "1-4-t8",
          "source": "Google"
        },
        {
          "q": "How do you determine whether a small eval improvement is statistically significant?",
          "topic": "1-4-t9",
          "source": "OpenAI"
        },
        {
          "q": "Your PM asks for one accuracy number for the model. How do you respond and what do you propose instead?",
          "topic": "1-4-t10",
          "source": "Startup"
        }
      ]
    },
    {
      "id": "ch-1-5",
      "code": "1.5",
      "title": "Agents, workflows, and guardrails",
      "importance": 5,
      "summary": "Learn when to use a workflow vs an agent, how to design tools, and how to evaluate and govern multi-step systems.",
      "evidence": "Agents appear in 36–58% of AI engineer postings; MCP is 20% and rising; guardrails 18%; agent evaluation, step limits, and sandboxing are emerging senior requirements.",
      "courseSequence": "Main 1 first for the agent loop, tools, evaluation, and project. Main 2 second for state/graph/human-in-loop. Both required. Skip deployment extras and the Essay Writer project if not relevant.",
      "courses": [
        {
          "order": 1,
          "name": "Hugging Face Agents Course",
          "url": "https://huggingface.co/learn/agents-course",
          "provider": "Hugging Face",
          "cost": "Free",
          "study": [
            "Units 0–4: agent fundamentals",
            "Frameworks overview",
            "Tool use",
            "Use cases",
            "Evaluation",
            "Observability",
            "Final assignment"
          ],
          "skip": [
            "Framework-specific deep dives that do not match your stack",
            "Generic LLM basics"
          ]
        },
        {
          "order": 2,
          "name": "DeepLearning.AI: AI Agents in LangGraph",
          "url": "https://www.deeplearning.ai/courses/ai-agents-in-langgraph",
          "provider": "DeepLearning.AI",
          "cost": "Free during beta; PRO optional",
          "study": [
            "Agent from scratch",
            "LangGraph components",
            "Agentic search tools",
            "Persistence/streaming",
            "Human-in-the-loop",
            "Routing/state"
          ],
          "skip": [
            "Deployment extras if not using LangGraph in production",
            "Optional Essay Writer project if time-constrained"
          ]
        }
      ],
      "gapFillers": [
        {
          "name": "Anthropic: Building effective agents",
          "url": "https://www.anthropic.com/research/building-effective-agents",
          "study": "Workflow vs agent, orchestrator patterns, guardrails",
          "skip": "Nothing; short read"
        },
        {
          "name": "OpenAI: A practical guide to building agents",
          "url": "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf",
          "study": "Tool design, guardrails, agent evaluation",
          "skip": "Basic product examples; model examples are dated"
        },
        {
          "name": "Microsoft AI Agents for Beginners",
          "url": "https://github.com/microsoft/ai-agents-for-beginners",
          "study": "Agentic RAG, tool use, multi-agent, MCP/agent protocols, production/security lessons only if missing",
          "skip": "Setup and Azure-specific labs if not using Azure"
        },
        {
          "name": "LangChain Academy",
          "url": "https://academy.langchain.com/",
          "study": "Introduction to LangGraph only if you need more practice",
          "skip": "Deployment/platform extras"
        }
      ],
      "topics": [
        {
          "id": "1-5-t1",
          "name": "Agent fundamentals and workflow vs agent",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Define the agent loop: perceive, plan, act, observe",
            "Contrast a fixed workflow with an autonomous agent",
            "Understand ReAct and tool-calling patterns",
            "Decide workflow versus agent by reliability needs",
            "Understand planning, reflection, and self-correction",
            "Recognize when autonomy adds risk instead of value"
          ]
        },
        {
          "id": "1-5-t2",
          "name": "Tool design, schemas, retries, idempotency",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Design clear tool schemas and descriptions",
            "Define preconditions, inputs, and return shapes",
            "Handle retries with backoff and jitter",
            "Make tools idempotent for safe retries",
            "Return structured errors the agent can act on",
            "Limit tool side effects and blast radius",
            "Test tools independently before agent integration"
          ]
        },
        {
          "id": "1-5-t3",
          "name": "Guardrails, permissions, prompt injection boundaries",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Define permission scopes for each tool",
            "Enforce least privilege and approval thresholds",
            "Detect and neutralize prompt injection",
            "Separate data from instructions in prompts",
            "Sandbox untrusted content and tool outputs",
            "Log risky actions for audit and review",
            "Apply input and output filtering plus moderation"
          ]
        },
        {
          "id": "1-5-t4",
          "name": "Agent evaluation and trajectory evaluation",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Evaluate the final answer and intermediate trajectory",
            "Score step quality, tool choice, and recovery",
            "Build trajectory-level regression suites",
            "Measure task completion and success rate",
            "Combine LLM-judge and reference-based scoring",
            "Track error recovery and stuck-loop rates",
            "Simulate environments for reproducible agent evals"
          ]
        },
        {
          "id": "1-5-t5",
          "name": "State, memory, human approval points",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Manage short-term and long-term memory",
            "Persist conversation and task state safely",
            "Decide what to remember versus re-derive",
            "Insert human approval at irreversible steps",
            "Design approval UX with clear context",
            "Handle interruptions and resumption safely"
          ]
        },
        {
          "id": "1-5-t6",
          "name": "Routing, planner/executor, multi-step workflows",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Route requests to specialized handlers or models",
            "Separate planning from execution steps",
            "Decompose tasks into ordered sub-steps",
            "Orchestrate dependent and parallel steps",
            "Validate intermediate results before continuing",
            "Compose reusable workflow components"
          ]
        },
        {
          "id": "1-5-t7",
          "name": "MCP, sub-agents, agent skills",
          "score": 4,
          "decision": "Do after 5s; fast-rising requirement",
          "subtopics": [
            "Understand MCP: tools, resources, and prompts",
            "Register and discover MCP servers securely",
            "Delegate to sub-agents with narrow scope",
            "Package capabilities as reusable agent skills",
            "Manage context and handoffs between agents",
            "Version and test skills and MCP connectors"
          ]
        },
        {
          "id": "1-5-t8",
          "name": "Step limits, handoff, sandboxing",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Enforce step and token budgets",
            "Detect and break infinite loops",
            "Hand off cleanly between agents and humans",
            "Run untrusted code in sandboxes",
            "Isolate file system and network access",
            "Timeout and kill runaway processes",
            "Degrade gracefully on limit exhaustion"
          ]
        },
        {
          "id": "1-5-t9",
          "name": "Multi-agent orchestration",
          "score": 3,
          "decision": "Do after single-agent works",
          "subtopics": [
            "Compare orchestration patterns and topologies",
            "Coordinate shared state and message passing",
            "Prevent circular handoffs and deadlock",
            "Assign roles and responsibilities clearly",
            "Monitor emergent behavior across agents",
            "Decide when multi-agent beats a single agent"
          ]
        },
        {
          "id": "1-5-t10",
          "name": "Cost and latency limits",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Budget tokens and model calls per task",
            "Choose model size by task difficulty",
            "Cache and reuse expensive computations",
            "Parallelize independent steps to cut latency",
            "Set cost caps and latency budgets",
            "Trade off quality versus cost deliberately"
          ]
        },
        {
          "id": "1-5-t11",
          "name": "Autonomous demos with no guardrails",
          "score": 1,
          "decision": "Skip",
          "subtopics": [
            "Explain why demo autonomy fails in production",
            "Show risks of missing guardrails and limits",
            "Identify failure modes hidden in happy-path demos",
            "Argue for permissions, budgets, and monitoring",
            "Convert demos into production-grade systems"
          ]
        }
      ],
      "build": [
        {
          "id": "1-5-b1",
          "text": "Three real tools, one of which writes or changes state"
        },
        {
          "id": "1-5-b2",
          "text": "Explicit approval for dangerous actions"
        },
        {
          "id": "1-5-b3",
          "text": "Retry and failure handling"
        },
        {
          "id": "1-5-b4",
          "text": "An evaluation set covering tool selection and task success"
        },
        {
          "id": "1-5-b5",
          "text": "Logs and traces that explain every step"
        },
        {
          "id": "1-5-b6",
          "text": "A documented list of what the agent must never do"
        }
      ],
      "gateItems": [],
      "skip": [
        "“Autonomous agent” demos with no guardrails.",
        "Multi-agent orchestration before a single agent works.",
        "Agent frameworks that hide tool calls and state from you."
      ],
      "interviewQuestions": [
        {
          "q": "When would you build an autonomous agent versus a fixed workflow? What drives the choice?",
          "topic": "1-5-t1",
          "source": "OpenAI"
        },
        {
          "q": "Walk me through the core loop of a tool-calling agent and where it usually breaks down.",
          "topic": "1-5-t1",
          "source": "Anthropic"
        },
        {
          "q": "How do you design tool schemas and idempotency so an agent can safely retry and recover?",
          "topic": "1-5-t2",
          "source": "OpenAI"
        },
        {
          "q": "How do you defend an agent against prompt injection in tool outputs and retrieved content?",
          "topic": "1-5-t3",
          "source": "Anthropic"
        },
        {
          "q": "Design a permission model and guardrails for an agent that can act on user data.",
          "topic": "1-5-t3",
          "source": "Google"
        },
        {
          "q": "How do you evaluate an agent beyond its final answer? What does trajectory evaluation look like?",
          "topic": "1-5-t4",
          "source": "OpenAI"
        },
        {
          "q": "An agent gets the right answer for the wrong reason. How would your eval catch that?",
          "topic": "1-5-t4",
          "source": "Anthropic"
        },
        {
          "q": "Where would you insert human approval points in an agent, and how do you design that UX?",
          "topic": "1-5-t5",
          "source": "Startup"
        },
        {
          "q": "How do you design routing and planner/executor patterns for a multi-step workflow?",
          "topic": "1-5-t6",
          "source": "Google"
        },
        {
          "q": "What is MCP, and how do you decide between sub-agents, skills, and MCP tools?",
          "topic": "1-5-t7",
          "source": "Anthropic"
        },
        {
          "q": "How do you prevent infinite loops, runaway costs, and unsafe code execution in an agent?",
          "topic": "1-5-t8",
          "source": "OpenAI"
        },
        {
          "q": "When does multi-agent orchestration actually beat a single agent, and what are the failure modes?",
          "topic": "1-5-t9",
          "source": "Startup"
        },
        {
          "q": "How do you put cost and latency budgets on an agent that can make unbounded tool calls?",
          "topic": "1-5-t10",
          "source": "Google"
        },
        {
          "q": "A demo agent works great live but fails in production. What's missing, and how do you harden it?",
          "topic": "1-5-t11",
          "source": "Startup"
        }
      ]
    },
    {
      "id": "ch-1-6",
      "code": "1.6",
      "title": "Deployment, security, and reliability",
      "importance": 5,
      "summary": "Deploy to one cloud, secure the service, and prove you can operate it safely.",
      "evidence": "Cloud 24–34%; CI/CD 27%; observability/tracing 26%; security, IAM/RBAC, and audit trails are high-value requirements for enterprise and customer-facing roles.",
      "courseSequence": "Main 1 first for deployment and cloud security basics. Main 2 second for security concepts. Both required. Choose one cloud path only.",
      "courses": [
        {
          "order": 1,
          "name": "Choose one cloud AI learning path",
          "url": "https://learn.microsoft.com/en-us/training/paths/develop-generative-ai-apps/",
          "provider": "Microsoft Learn / AWS Skill Builder / Google Skills",
          "cost": "Free content; labs may need cloud credits",
          "options": [
            {
              "name": "Microsoft Learn: Develop generative AI apps in Azure",
              "url": "https://learn.microsoft.com/en-us/training/paths/develop-generative-ai-apps/"
            },
            {
              "name": "AWS Skill Builder: Generative AI Learning Plan for Developers",
              "url": "https://skillbuilder.aws/learning-plan/5C9XQBTXBB/generative-ai-learning-plan-for-developers-includes-labs/EGATKJP13J"
            },
            {
              "name": "Google Skills: Advanced Generative AI for Developers",
              "url": "https://www.skills.google/paths/183"
            }
          ],
          "study": [
            "Deployment",
            "Managed model APIs",
            "RAG",
            "Tools/MCP",
            "Environment configuration",
            "Secrets",
            "Access control",
            "Monitoring",
            "Cost basics"
          ],
          "skip": [
            "Cloud fundamentals",
            "Every other cloud",
            "Certification exam cramming"
          ]
        },
        {
          "order": 2,
          "name": "DeepLearning.AI: Red Teaming LLM Applications",
          "url": "https://www.deeplearning.ai/courses/red-teaming-llm-applications",
          "provider": "DeepLearning.AI",
          "cost": "Free during beta; PRO optional",
          "study": [
            "LLM vulnerabilities",
            "Prompt injection",
            "Jailbreaks",
            "Data leakage",
            "Guardrail testing",
            "Full red-team assessment"
          ],
          "skip": [
            "Advanced automation unless target JDs ask",
            "Do not expect hands-on code examples"
          ]
        }
      ],
      "gapFillers": [
        {
          "name": "OWASP Top 10 for LLM Applications",
          "url": "https://genai.owasp.org/llm-top-10/",
          "study": "Prompt injection, insecure output handling, sensitive information disclosure, supply chain, excessive agency, vector/embedding weaknesses",
          "skip": "Non-LLM items"
        },
        {
          "name": "Microsoft Generative AI for Beginners",
          "url": "https://github.com/microsoft/generative-ai-for-beginners",
          "study": "Responsible-AI and safety lessons if the cloud path misses them",
          "skip": "All other lessons"
        },
        {
          "name": "AWS Machine Learning Blog / Azure Blog / Google Cloud Blog",
          "url": "https://aws.amazon.com/blogs/machine-learning/",
          "study": "One post on secrets, logging, or cost if missing",
          "skip": "Unrelated launches"
        },
        {
          "name": "Claude Academy",
          "url": "https://academy.claude.com/",
          "study": "Deployment/safety modules relevant to Claude if using Claude",
          "skip": "General AI-fluency content"
        }
      ],
      "topics": [
        {
          "id": "1-6-t1",
          "name": "Cloud deployment and managed model APIs",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Managed model APIs compared: OpenAI, Anthropic, Google Vertex, Azure OpenAI, Bedrock",
            "Provisioned throughput, capacity reservations, and on-demand scaling models",
            "Serving open-weight models with vLLM, TGI, TensorRT-LLM, and SGLang",
            "GPU sizing, autoscaling, cold starts, and checkpoint management",
            "Containerization and Kubernetes serving patterns: sidecars, HPA, probes",
            "Region selection, availability zones, and multi-region failover",
            "Latency, token, and error-budget observability for model endpoints",
            "Canary and blue/green rollout for model and prompt changes"
          ]
        },
        {
          "id": "1-6-t2",
          "name": "Secrets and API-key management",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Never hardcode keys: env vars, config stores, and CI/CD leak vectors",
            "Secret managers compared: AWS Secrets Manager, GCP Secret Manager, HashiCorp Vault",
            "Key rotation, expiry, and immediate revocation workflows",
            "Scoped keys, least privilege, and per-service/per-tenant key isolation",
            "Leaked-key detection: secret scanning, canary tokens, GitGuardian",
            "Runtime injection via Kubernetes secrets and workload identity",
            "Key usage auditing and anomaly-based alerting"
          ]
        },
        {
          "id": "1-6-t3",
          "name": "IAM, RBAC, SSO/OIDC, audit trails",
          "score": 4,
          "decision": "Do after 5s; 5 for FDE/architect",
          "subtopics": [
            "Identity vs authentication vs authorization fundamentals",
            "RBAC and ABAC models for LLM services and agent tools",
            "OIDC and OAuth2 flows: authorization code, client credentials, PKCE",
            "SSO integration: SAML vs OIDC, IdP federation, JIT provisioning",
            "Service-to-service identity via workload identity and short-lived tokens",
            "Immutable audit trails: tamper evidence, retention, and compliance",
            "Fine-grained tool/action permissions for agent invocations"
          ]
        },
        {
          "id": "1-6-t4",
          "name": "PII handling, log redaction, retention",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Data classification: PII, PHI, PCI, and sensitive categories",
            "Minimization and pseudonymization before sending data to an LLM",
            "Log redaction patterns: regex, NER-based, allowlists, canary markers",
            "Structured logging that avoids raw prompts and completions",
            "Retention policies and automated deletion via TTL and lifecycle rules",
            "Compliance mapping: GDPR, CCPA, HIPAA, and SOC 2",
            "Consent handling, data subject access, and right to erasure"
          ]
        },
        {
          "id": "1-6-t5",
          "name": "Prompt injection and indirect injection",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Distinguishing prompt injection, jailbreak, and prompt leaking",
            "Direct injection: overriding system instructions in user input",
            "Indirect injection via retrieved docs, web pages, email, and tool output",
            "Defense-in-depth: input/output validation, canaries, delimiters",
            "Privilege separation and least-privilege tool access for agents",
            "Spotlighting, prompt hardening, and structural output enforcement",
            "Detecting and evaluating injections through red-teaming",
            "Human-in-the-loop approval for high-risk agent actions"
          ]
        },
        {
          "id": "1-6-t6",
          "name": "Rate limiting, quotas, abuse controls",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Token and request rate limits: per-user, per-IP, per-key",
            "Token bucket, sliding window, and leaky bucket algorithms",
            "Quota tiers and metering for multi-tenant platforms",
            "Abuse detection: anomaly detection, bursts, and fraud signals",
            "Abuse controls: challenge, block, shadow-ban, adaptive throttling",
            "Input/output content moderation and safety filters",
            "Backpressure and 429 handling with exponential backoff"
          ]
        },
        {
          "id": "1-6-t7",
          "name": "Cost controls, model fallback, routing",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Cost drivers: prompt vs completion tokens, caching, tool calls",
            "Prompt caching and context caching to cut cost and latency",
            "Model routing: task-based tiering and cheap-first cascades",
            "Semantic router and confidence-based escalation to stronger models",
            "Fallback chains across providers for resilience",
            "Budget caps, per-request spend limits, and cost alerts",
            "Tracking cost per feature and customer for unit economics"
          ]
        },
        {
          "id": "1-6-t8",
          "name": "Rollback and incident response",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Model versioning, immutable artifacts, and explicit pinning",
            "Canary, shadow, and staged rollouts for model changes",
            "Rollback strategies: traffic shift, config flags, model revert",
            "Golden datasets, eval gates, and automated regression checks",
            "Incident response runbooks and on-call ownership",
            "Post-incident reviews and blameless retrospectives",
            "Circuit breakers, kill switches, and feature flags"
          ]
        },
        {
          "id": "1-6-t9",
          "name": "Data residency and tenant isolation",
          "score": 3,
          "decision": "Do if enterprise/regulated roles",
          "subtopics": [
            "Data residency requirements and region pinning",
            "Multi-tenant isolation: logical vs physical separation",
            "Row-level security and tenant-scoped encryption keys",
            "Cross-tenant leakage prevention and isolation testing",
            "Dedicated vs shared infrastructure and noisy-neighbor control",
            "Encryption at rest, in transit, and key management (BYOK/HYOK)"
          ]
        },
        {
          "id": "1-6-t10",
          "name": "Air-gapped/sovereign deployment",
          "score": 2,
          "decision": "Optional; public sector/regulated",
          "subtopics": [
            "Offline model serving with local artifact and registry mirrors",
            "Self-hosted inference: vLLM/TGI on isolated clusters",
            "On-prem and sovereign-cloud constraints (GDPR, government mandates)",
            "Keeping data in-boundary via egress controls and DLP",
            "Patching and updating without internet (air-gap update channels)",
            "Compliance attestation: FedRAMP and country-specific certifications"
          ]
        },
        {
          "id": "1-6-t11",
          "name": "Multi-cloud architecture at this stage",
          "score": 1,
          "decision": "Skip",
          "subtopics": [
            "When multi-cloud is justified vs premature complexity",
            "Portability via abstraction layers and standard interfaces",
            "Provider-neutral routing and cross-cloud failover",
            "Data gravity, egress costs, and region affinity decisions",
            "Managed API portability through OpenAI-compatible endpoints",
            "Observability and policy consistency across clouds"
          ]
        }
      ],
      "build": [
        {
          "id": "1-6-b1",
          "text": "Containerized service running in one cloud"
        },
        {
          "id": "1-6-b2",
          "text": "Environment-based configuration and health checks"
        },
        {
          "id": "1-6-b3",
          "text": "Health checks, structured logs, and basic alerts"
        },
        {
          "id": "1-6-b4",
          "text": "A written threat model and cost estimate"
        },
        {
          "id": "1-6-b5",
          "text": "A rollback plan"
        },
        {
          "id": "1-6-b6",
          "text": "A simple IAM/RBAC and audit-log plan"
        }
      ],
      "gateItems": [],
      "skip": [
        "Multi-cloud architecture at this stage.",
        "Kubernetes if a managed container service is enough.",
        "Security as a final checklist after launch."
      ],
      "interviewQuestions": [
        {
          "q": "You serve a fine-tuned open-weight model at 10k RPS with bursty traffic. Walk me through your deployment and autoscaling strategy, including how you handle cold starts.",
          "topic": "1-6-t1",
          "source": "AWS / OpenAI-infra interview"
        },
        {
          "q": "How do you manage and rotate API keys so a key leaked in a CI log cannot cause a data breach? What controls do you add around detection and revocation?",
          "topic": "1-6-t2",
          "source": "Google Cloud SRE interview"
        },
        {
          "q": "Design RBAC for an internal LLM platform where agents can read company documents but only certain users may trigger external actions like sending email.",
          "topic": "1-6-t3",
          "source": "Microsoft / enterprise startup"
        },
        {
          "q": "Your product logs LLM prompts for debugging, and a customer finds PII in those logs. How do you redesign logging and redaction, and what retention do you set?",
          "topic": "1-6-t4",
          "source": "Stripe / fintech LLM interview"
        },
        {
          "q": "Explain the difference between a direct prompt injection and an indirect one arriving through retrieved documents, and give concrete mitigations for each.",
          "topic": "1-6-t5",
          "source": "Anthropic safety interview"
        },
        {
          "q": "Design rate limiting and abuse controls for a public LLM API that has free and paid tiers. How do you stop abuse without hurting good customers?",
          "topic": "1-6-t6",
          "source": "OpenAI API platform interview"
        },
        {
          "q": "How would you cut 40% of your LLM inference spend without materially hurting quality? Discuss routing, caching, and model tiering.",
          "topic": "1-6-t7",
          "source": "Meta / scale-up interview"
        },
        {
          "q": "A new model version silently degrades on a key evaluation. Describe your rollout, detection, and rollback process from start to finish.",
          "topic": "1-6-t8",
          "source": "Google / Databricks interview"
        },
        {
          "q": "Two enterprise tenants demand data residency in different regions and strict isolation from each other. How do you architect the multi-tenant serving layer?",
          "topic": "1-6-t9",
          "source": "AWS Bedrock / Snowflake interview"
        },
        {
          "q": "A government client requires a fully air-gapped deployment. What changes in your serving stack, patching, and model delivery pipeline?",
          "topic": "1-6-t10",
          "source": "Palantir / sovereign-cloud interview"
        },
        {
          "q": "At what point is multi-cloud worth the cost for an LLM product? What abstractions keep it from becoming a maintenance nightmare?",
          "topic": "1-6-t11",
          "source": "Netflix / startup architect interview"
        },
        {
          "q": "An agent with a browser tool follows instructions embedded in a webpage it visits. How do you prevent that page from hijacking the agent's subsequent actions?",
          "topic": "1-6-t5",
          "source": "Anthropic / security startup"
        }
      ]
    },
    {
      "id": "ch-1-7",
      "code": "1.7",
      "title": "Primary interview preparation",
      "importance": 5,
      "summary": "No new course. Convert the RAG and agent projects into interview-ready system-design, failure-debugging, and tradeoff stories.",
      "evidence": "LLM system design is a core interview round; eval, cost/latency, prompt injection, and safe agent design are common senior signals.",
      "courseSequence": "No new course. Revisit the 1.3 RAG and 1.5 Agents main courses for the topics below; use your own project artifacts and mock interviews.",
      "courses": [
        {
          "order": 1,
          "name": "Revisit: Building and Evaluating Advanced RAG",
          "url": "https://www.deeplearning.ai/courses/building-evaluating-advanced-rag",
          "provider": "DeepLearning.AI",
          "cost": "Free during beta; PRO optional",
          "study": [
            "RAG design",
            "Evaluation",
            "Failure analysis"
          ],
          "skip": [
            "Framework setup you do not use"
          ]
        },
        {
          "order": 2,
          "name": "Revisit: Hugging Face Agents Course",
          "url": "https://huggingface.co/learn/agents-course",
          "provider": "Hugging Face",
          "cost": "Free",
          "study": [
            "Tool design",
            "Guardrails",
            "Agent evaluation"
          ],
          "skip": [
            "Framework-specific extras"
          ]
        }
      ],
      "gapFillers": [
        {
          "name": "Your own projects: architecture diagrams, traces, eval reports, failure notes",
          "url": "",
          "study": "Use as interview evidence",
          "skip": "None"
        },
        {
          "name": "AI Engineering by Chip Huyen (optional, paid)",
          "url": "https://www.oreilly.com/library/view/ai-engineering/9781098166298/",
          "study": "Evaluation, deployment, architecture, inference optimization chapters only",
          "skip": "Cover-to-cover reading"
        },
        {
          "name": "Mock interviews",
          "url": "",
          "study": "Two system-design rounds and two failure-debugging rounds",
          "skip": "None"
        }
      ],
      "topics": [
        {
          "id": "1-7-t1",
          "name": "LLM system design under trade-off questioning",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Structured system-design framework: requirements, scale, constraints",
            "Clarifying questions and estimating tokens, RPS, and latency budgets",
            "Choosing between RAG, fine-tuning, and prompting by use case",
            "Justifying latency vs cost vs quality trade-offs with numbers",
            "Defending design choices under interviewer pushback",
            "Layered architecture: orchestration, memory, tools, and evals",
            "Handling ambiguity by stating assumptions explicitly"
          ]
        },
        {
          "id": "1-7-t2",
          "name": "Failure debugging and error analysis",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Systematic debugging: reproduce, isolate, root-cause, fix",
            "Tracing a bad output to prompt, retrieval, or model cause",
            "Error taxonomy: hallucination, refusal, truncation, tool errors",
            "Using evals and golden sets to reproduce regressions",
            "Reading traces, spans, and token-level logs",
            "Blast-radius analysis and staged fixes",
            "Communicating root cause and prevention in a debrief"
          ]
        },
        {
          "id": "1-7-t3",
          "name": "Agent safety and guardrails",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "Defining safety vs security vs reliability for agents",
            "Action allowlists, human approval gates, and tool scoping",
            "Input and output guardrails: moderation, PII, policy filters",
            "Monitoring agent behavior and detecting anomalies",
            "Sandboxing tool execution and restricting side effects",
            "Testing guardrails with adversarial and boundary cases",
            "Failure containment and rollback for agent actions"
          ]
        },
        {
          "id": "1-7-t4",
          "name": "Prompt injection through retrieved docs",
          "score": 5,
          "decision": "Do first",
          "subtopics": [
            "How retrieval turns external content into an attack surface",
            "Constructing a poisoned-document attack end to end",
            "Why naive 'ignore instructions' prompts fail",
            "Spotlighting and instruction/data separation techniques",
            "LLM-as-judge and classifier-based injection detection",
            "Defense evaluation: red-team datasets and success metrics",
            "Trade-offs: detection false positives vs blocked queries"
          ]
        },
        {
          "id": "1-7-t5",
          "name": "RAG vs fine-tuning vs classifier",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "When retrieval beats fine-tuning: freshness, provenance, cost",
            "When fine-tuning wins: style, format, specialized reasoning",
            "Classifiers for routing, moderation, and narrow decisions",
            "Hybrid approaches: fine-tune + RAG, router + specialist models",
            "Data and evaluation requirements for each approach",
            "Cost and maintenance trade-offs over product lifetime",
            "Explaining the decision crisply with a concrete example"
          ]
        },
        {
          "id": "1-7-t6",
          "name": "Cost and latency at scale",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Latency budget decomposition: TTFT, token rate, network, queue",
            "Batching, streaming, and continuous batching",
            "Caching: semantic, prompt, KV, and speculative decoding",
            "Cost estimation: tokens, cache hit rate, model tiering",
            "Reducing cost: distillation, quantization, routing, caching",
            "SLOs and tail-latency management at high concurrency",
            "Presenting cost/latency trade-offs quantitatively"
          ]
        },
        {
          "id": "1-7-t7",
          "name": "Logging/redaction design",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Deciding what to log vs redact for LLM systems",
            "Redaction techniques: regex, NER, masking, tokenization",
            "Structured event schemas and span-based tracing",
            "Retaining enough context to debug without persisting PII",
            "Access control and encryption for logs",
            "Sampling, retention tiers, and right to erasure",
            "Designing a redaction pipeline that survives eval and audit"
          ]
        },
        {
          "id": "1-7-t8",
          "name": "When not to use an LLM",
          "score": 4,
          "decision": "Do after 5s",
          "subtopics": [
            "Deterministic, rule-based, and exact-computation problems",
            "High-stakes decisions needing guaranteed correctness",
            "Cost-ineffective use cases vs simple heuristics",
            "Latency-critical paths where models add too much overhead",
            "Data-scarce or privacy-prohibited scenarios",
            "Articulating the 'simpler solution first' principle",
            "Communicating the recommendation with business impact"
          ]
        },
        {
          "id": "1-7-t9",
          "name": "Coding puzzles/LeetCode-only prep",
          "score": 2,
          "decision": "Optional; do not over-index",
          "subtopics": [
            "LeetCode's limited relevance to senior LLM roles",
            "Essential data structures and algorithms for interviews",
            "Common problem patterns: strings, hashing, graphs, queues",
            "Rate-limiter and token-bucket coding problems",
            "Practicing Python and API-design problems",
            "Balancing coding practice with system design and ML depth"
          ]
        }
      ],
      "build": [
        {
          "id": "1-7-b1",
          "text": "Write a 10-minute architecture walkthrough for the RAG service"
        },
        {
          "id": "1-7-b2",
          "text": "Write a 10-minute architecture walkthrough for the agent service"
        },
        {
          "id": "1-7-b3",
          "text": "Prepare three quantified/scope-rich resume bullets"
        },
        {
          "id": "1-7-b4",
          "text": "Prepare eight interview topic answers"
        }
      ],
      "gateItems": [
        {
          "id": "1-7-g1",
          "text": "Deployed, containerized LLM/RAG service with citations"
        },
        {
          "id": "1-7-g2",
          "text": "Agent workflow with tools, guardrails, and evaluation"
        },
        {
          "id": "1-7-g3",
          "text": "Golden evaluation suite and regression gate"
        },
        {
          "id": "1-7-g4",
          "text": "Traces or logs for quality, latency, and cost"
        },
        {
          "id": "1-7-g5",
          "text": "Security threat model, IAM/audit plan, and cost estimate"
        },
        {
          "id": "1-7-g6",
          "text": "Three resume bullets and a 10-minute architecture walkthrough"
        },
        {
          "id": "1-7-g7",
          "text": "At least two mock interviews covering system design and failure debugging"
        }
      ],
      "skip": [
        "Starting a new course.",
        "LeetCode-only preparation.",
        "Learning a new framework instead of defending your projects."
      ],
      "interviewQuestions": [
        {
          "q": "Design a system that answers questions over a company's 10M-document knowledge base with citations and sub-second latency. Walk through your key decisions and trade-offs.",
          "topic": "1-7-t1",
          "source": "Meta system design"
        },
        {
          "q": "Given two candidate architectures — a fine-tuned small model vs RAG over a GPT-4-class model — how do you choose, and what evidence would change your mind?",
          "topic": "1-7-t1",
          "source": "OpenAI / scale-up trade-off"
        },
        {
          "q": "Users report that the assistant sometimes cites documents that don't contain the answer. How do you debug and fix this systematically?",
          "topic": "1-7-t2",
          "source": "Google / RAG startup"
        },
        {
          "q": "A fine-tuned model's eval score improved but production quality dropped. How do you explain and fix the mismatch?",
          "topic": "1-7-t2",
          "source": "Google / Databricks debugging"
        },
        {
          "q": "Design guardrails for an agent that can send emails and read a CRM on a user's behalf. Where do you draw the line between autonomy and approval?",
          "topic": "1-7-t3",
          "source": "OpenAI / Anthropic"
        },
        {
          "q": "Your agent started making tool calls it was never asked to make. Walk me through your investigation and the guardrails you add.",
          "topic": "1-7-t3",
          "source": "Anthropic / agent startup"
        },
        {
          "q": "Show how an attacker could use a poisoned document in your RAG index to make the assistant leak secrets or take a harmful action, and how you would defend.",
          "topic": "1-7-t4",
          "source": "Anthropic security"
        },
        {
          "q": "When would you fine-tune instead of using RAG? Walk through a concrete example and the data you would need.",
          "topic": "1-7-t5",
          "source": "Amazon / OpenAI"
        },
        {
          "q": "Build a classification step to route support tickets to a human vs a bot vs an LLM. What is your precision/recall target and why not one big LLM?",
          "topic": "1-7-t5",
          "source": "Amazon / support platform"
        },
        {
          "q": "Your product must answer in under 800ms p95 but the current stack is at 2s. How do you close the gap? Quantify your options.",
          "topic": "1-7-t6",
          "source": "Google / scale-up"
        },
        {
          "q": "Design a logging and redaction system for an LLM product that must keep enough detail to debug while never persisting PII.",
          "topic": "1-7-t7",
          "source": "Stripe / healthcare startup"
        },
        {
          "q": "A PM wants to add an LLM to a billing-calculation feature. Make the case for not using an LLM, and describe what you would build instead.",
          "topic": "1-7-t8",
          "source": "Amazon / fintech"
        },
        {
          "q": "How much of your prep time goes to LeetCode for a senior LLM role, and which coding topics actually matter for these interviews?",
          "topic": "1-7-t9",
          "source": "startup founder / Meta"
        }
      ]
    }
  ]
});
