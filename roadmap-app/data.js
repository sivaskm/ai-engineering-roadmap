window.ROADMAP_DATA = {
  "meta": {
    "title": "AI Engineering Roadmap",
    "subtitle": "Chapter-based roadmap and tracker for Senior AI Engineer / LLM Engineer roles",
    "updated": "26 Dec 2026",
    "target": "Primary: Senior AI Engineer / LLM Engineer. Secondary: Forward Deployed Engineer / AI Solutions Engineer.",
    "legend": [
      {
        "score": 5,
        "label": "Must-have",
        "decision": "Do first. Required for interviews and phase gates."
      },
      {
        "score": 4,
        "label": "Strong differentiator",
        "decision": "Do after the 5s. Important for senior roles."
      },
      {
        "score": 3,
        "label": "Useful, role-specific",
        "decision": "Do if targeting that role family or a JD asks."
      },
      {
        "score": 2,
        "label": "Optional",
        "decision": "Do after 5s and 4s, or if a specific JD asks."
      },
      {
        "score": 1,
        "label": "Skip for now",
        "decision": "Not relevant to current target roles."
      }
    ]
  },
  "phases": [
    {
      "id": "phase-0",
      "code": "00",
      "title": "Positioning and gap audit",
      "shortTitle": "Positioning",
      "importance": 5,
      "goal": "Make your existing 4.5 years look like a coherent AI engineering story, not “backend plus AI.”",
      "chapters": [
        {
          "id": "ch-0",
          "code": "0",
          "title": "Positioning and gap audit",
          "importance": 5,
          "summary": "This determines whether the rest of the roadmap produces interviews or just more learning.",
          "evidence": "Current resume and project evidence. Main gaps: quantified scope, evaluation, observability, agent guardrails, security, and architecture evidence.",
          "courseSequence": "No course required. This is an execution chapter.",
          "courses": [],
          "gapFillers": [],
          "topics": [
            {
              "id": "0-t1",
              "name": "Quantified project stories",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Inventory 6-8 shipped projects with ownership and stack",
                "Understand STAR plus metrics framing for engineering narratives",
                "Quantify latency, cost, accuracy, and throughput deltas per project",
                "Tie each number to revenue, time-saved, or risk-reduced",
                "Build before/after comparisons with 2-3 concrete numbers",
                "Draft a 90-second verbal version of every story",
                "Pressure-test numbers for credibility and auditability"
              ]
            },
            {
              "id": "0-t2",
              "name": "Resume headline and production bullets",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Write a two-line headline targeting Senior AI/LLM Engineer",
                "Convert duties into outcome-led bullets with metrics",
                "Lead each bullet with technology plus impact, not activity",
                "Strip buzzwords; add scale, frameworks, and concrete numbers",
                "Create one resume variant per role family (LLM, FDE, Solutions)",
                "Map bullets to ATS keywords from target job posts"
              ]
            },
            {
              "id": "0-t3",
              "name": "Skills gap map",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Extract required skills from 10-15 senior LLM job posts",
                "Self-rate 1-5 across LLM, backend, evals, and system design",
                "Map gaps to roadmap chapters (backend, RAG, evals)",
                "Prioritize gaps by hiring frequency and current weakness",
                "Draft a 4-week and a 12-week closure plan",
                "Define artifacts that prove each closed gap",
                "Re-audit monthly against evolving job descriptions"
              ]
            },
            {
              "id": "0-t4",
              "name": "One cloud and one vector store choice",
              "score": 4,
              "decision": "Do after the 5s",
              "subtopics": [
                "Compare AWS, GCP, Azure for GPU inference and managed AI",
                "Evaluate Pinecone, Weaviate, Qdrant, pgvector trade-offs",
                "Commit to one cloud and one vector store; justify both",
                "Learn chosen cloud's managed inference and observability",
                "Benchmark chosen vector store on recall and latency",
                "Document decision with cost and scaling rationale"
              ]
            },
            {
              "id": "0-t5",
              "name": "Personal brand / LinkedIn rewrite",
              "score": 3,
              "decision": "Do if actively applying",
              "subtopics": [
                "Rewrite LinkedIn headline and About with target keywords",
                "Publish 2-3 technical posts on LLM/RAG production lessons",
                "Add projects with repo links and metric highlights",
                "Align GitHub pinned repos with the target role narrative",
                "Engage hiring managers and AI engineering communities",
                "Request and curate 3-5 relevant recommendations"
              ]
            },
            {
              "id": "0-t6",
              "name": "Broad career-history rewrite",
              "score": 1,
              "decision": "Skip for now",
              "subtopics": [
                "Audit full history for gaps, dates, and inconsistencies",
                "Reframe pre-AI roles around transferable backend skills",
                "Compress older roles to one or two outcome bullets",
                "Ensure narrative continuity from backend to LLM specialization",
                "Maintain a master resume for background checks"
              ]
            }
          ],
          "build": [
            {
              "id": "0-b1",
              "text": "Write three project narratives: problem, architecture, metric/scope, failure"
            },
            {
              "id": "0-b2",
              "text": "Create a one-page skills matrix"
            },
            {
              "id": "0-b3",
              "text": "Update resume headline and skills section"
            },
            {
              "id": "0-b4",
              "text": "Rewrite AI experience bullets around ownership and production outcomes"
            },
            {
              "id": "0-b5",
              "text": "Choose one cloud (AWS recommended) and one vector store (pgvector recommended)"
            }
          ],
          "gateItems": [
            {
              "id": "0-g1",
              "text": "Three quantified or scope-rich project stories"
            },
            {
              "id": "0-g2",
              "text": "One-page gap map"
            },
            {
              "id": "0-g3",
              "text": "Updated resume headline and skills section"
            },
            {
              "id": "0-g4",
              "text": "One chosen cloud, one chosen vector store, one chosen LLM API"
            }
          ],
          "skip": [
            "Rewriting your whole career history before you have a target.",
            "Collecting certificates.",
            "Starting another beginner Python or “intro to AI” course."
          ],
          "interviewQuestions": [
            {
              "q": "Walk me through the most complex production LLM/RAG system you shipped end to end — what was your specific contribution and its quantified impact?",
              "topic": "0-t1",
              "source": "common FAANG screen"
            },
            {
              "q": "Tell me about an LLM feature that underperformed in production. How did you diagnose it and what metric did you move?",
              "topic": "0-t1",
              "source": "behavioral"
            },
            {
              "q": "What did you have to change to take an LLM pipeline from prototype to production, and how did you measure the result?",
              "topic": "0-t1",
              "source": "startup"
            },
            {
              "q": "Walk me through your resume. Why did you phrase these bullets this way, and which ATS keywords are you targeting for Senior LLM roles?",
              "topic": "0-t2",
              "source": "behavioral"
            },
            {
              "q": "Which cloud provider and vector database have you standardized on, and what trade-offs drove that choice over the alternatives?",
              "topic": "0-t4",
              "source": "startup"
            },
            {
              "q": "What is the single biggest gap between you and a Senior AI Engineer today, and what is your 90-day plan to close it?",
              "topic": "0-t3",
              "source": "behavioral"
            },
            {
              "q": "Explain RAG end to end: chunking, embedding, retrieval, and generation. Where do most production failures actually happen?",
              "topic": "0-t3",
              "source": "common FAANG screen"
            },
            {
              "q": "How do you decide when an LLM system is good enough to ship? What metrics and evaluations do you track before release?",
              "topic": "0-t3",
              "source": "OpenAI"
            },
            {
              "q": "How are you building visible credibility — writing, open source, or talks — and why does that matter for a senior hire?",
              "topic": "0-t5",
              "source": "behavioral"
            },
            {
              "q": "How do you frame your earlier backend roles so they support, rather than distract from, an LLM engineer narrative?",
              "topic": "0-t6",
              "source": "behavioral"
            }
          ]
        }
      ]
    },
    {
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
    },
    {
      "id": "phase-2",
      "code": "02",
      "title": "Secondary track: Forward Deployed Engineer / AI Solutions Engineer",
      "shortTitle": "Secondary: FDE",
      "importance": 4,
      "goal": "Add customer-facing delivery evidence without becoming a salesperson. Target remote or hybrid roles with low travel.",
      "evidence": "Customer-facing communication 47%; discovery/scoping 70%+; compliance/GRC 48%; OAuth/SSO 43%; REST APIs 39%; pre-sales 38%; technical writing 32%; travel stated in 36% of postings.",
      "chapters": [
        {
          "id": "ch-2-1",
          "code": "2.1",
          "title": "Customer discovery and scoping",
          "importance": 4,
          "summary": "Learn to uncover the real workflow, scope a small proof of concept, and write a clear solution brief.",
          "evidence": "Discovery is 70%+ of FDE postings; communication 47%; pre-sales 38%; technical writing 32%.",
          "courseSequence": "One main course. The Mom Test is optional and is a short book, not a course.",
          "courses": [
            {
              "order": 1,
              "name": "PreSales Collective",
              "url": "https://www.presalescollective.com/",
              "provider": "PreSales Collective",
              "cost": "Free community; paid programs optional",
              "study": [
                "Technical discovery",
                "Demo structure",
                "Solution scoping",
                "Stakeholder communication",
                "Proof-of-concept design"
              ],
              "skip": [
                "Sales career, quota, and commission content"
              ]
            }
          ],
          "gapFillers": [
            {
              "name": "The Mom Test (optional book)",
              "url": "https://www.momtestbook.com/",
              "study": "Discovery questions that uncover workflow, cost, and decision criteria",
              "skip": "If you only want courses"
            }
          ],
          "topics": [
            {
              "id": "2-1-t1",
              "name": "Customer discovery and communication",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Discovery call goals: learn first, pitch later",
                "Open-ended questioning with SPIN and MEDDIC frameworks",
                "Active listening, note-taking, and real-time synthesis",
                "Paraphrasing to confirm understanding and surface assumptions",
                "Translating customer language into technical requirements",
                "Explaining trade-offs to executives without jargon",
                "Follow-up cadence and documenting decisions from calls"
              ]
            },
            {
              "id": "2-1-t2",
              "name": "Problem decomposition and scoping",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Decompose an ambiguous ask into discrete problems",
                "Separate the root problem from a proposed solution",
                "Define boundaries: in-scope vs out-of-scope work",
                "Estimate effort and enumerate unknowns and assumptions",
                "Break deliverables into milestones and phases",
                "Negotiate scope and slice a minimal viable pilot",
                "Log risks, dependencies, and open questions"
              ]
            },
            {
              "id": "2-1-t3",
              "name": "Success metrics before proposal",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Define measurable outcomes before writing the proposal",
                "Align on leading vs lagging indicators",
                "Establish baseline and target metrics with the customer",
                "Tie metrics to a customer ROI narrative",
                "Plan instrumentation for post-launch measurement",
                "Avoid vanity metrics; choose decision-relevant KPIs"
              ]
            },
            {
              "id": "2-1-t4",
              "name": "Qualification and go/no-go feasibility",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Apply BANT and MEDDPICC qualification frameworks",
                "Identify budget, authority, need, and timeline",
                "Assess technical feasibility early in the cycle",
                "Recognize red flags and disqualification criteria",
                "Run a go/no-go decision gate and escalate blockers",
                "Qualify the champion vs the economic buyer"
              ]
            },
            {
              "id": "2-1-t5",
              "name": "SOW/technical writing input",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Translate requirements into SOW scope language",
                "Write clear deliverables and acceptance criteria",
                "Define assumptions, exclusions, and dependencies",
                "Align effort estimates with pricing and delivery",
                "Review legal and compliance clauses with counsel",
                "Set versioning and change-order triggers"
              ]
            },
            {
              "id": "2-1-t6",
              "name": "Stakeholder mapping",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Identify champion, buyer, user, and blocker roles",
                "Map influence vs interest across the organization",
                "Tailor messaging to each stakeholder persona",
                "Uncover hidden decision-makers and procurement teams",
                "Build coalition and manage detractors proactively",
                "Prioritize requirements by stakeholder influence"
              ]
            },
            {
              "id": "2-1-t7",
              "name": "Generic sales scripts",
              "score": 1,
              "decision": "Skip",
              "subtopics": [
                "Opening a discovery call with an executive",
                "Qualifying budget and timeline with direct questions",
                "Handling objections and pricing pushback",
                "Asking for next steps and explicit commitment",
                "Transitioning smoothly from discovery to demo"
              ]
            }
          ],
          "build": [
            {
              "id": "2-1-b1",
              "text": "Support-team LLM assistant solution brief"
            },
            {
              "id": "2-1-b2",
              "text": "Sales-team AI assistant with CRM write access solution brief"
            },
            {
              "id": "2-1-b3",
              "text": "Risk-team document review with citations and audit logs solution brief"
            }
          ],
          "gateItems": [],
          "skip": [
            "Learning generic sales scripts.",
            "Pitching a model before understanding the workflow.",
            "Promising production timelines before a data and security review."
          ],
          "interviewQuestions": [
            {
              "q": "Walk me through your first discovery call with a prospect who says 'we want to add AI to our support operations.'",
              "topic": "2-1-t1",
              "source": "Palantir FDE interview"
            },
            {
              "q": "A customer insists on a feature that solves the wrong problem. How do you redirect them without losing trust?",
              "topic": "2-1-t2",
              "source": "Scale AI SE loop"
            },
            {
              "q": "How do you define success metrics with a customer who can't articulate what 'good' looks like?",
              "topic": "2-1-t3",
              "source": "OpenAI Solutions Engineer"
            },
            {
              "q": "Tell me about a deal you qualified out. What criteria drove that decision?",
              "topic": "2-1-t4",
              "source": "Anthropic pre-sales"
            },
            {
              "q": "How would you draft an SOW so deliverables, assumptions, and acceptance criteria are unambiguous?",
              "topic": "2-1-t5",
              "source": "AWS SA-style loop"
            },
            {
              "q": "Who must be in the room to close a technical deal, and how do you map their influence?",
              "topic": "2-1-t6",
              "source": "Startup FDE loop"
            },
            {
              "q": "A VP of Engineering says 'we have no budget this quarter.' Role-play your next three questions.",
              "topic": "2-1-t7",
              "source": "Sales engineer interview"
            },
            {
              "q": "Mid-cycle you discover the real buyer isn't the person you've been meeting. What changes?",
              "topic": "2-1-t6",
              "source": "Palantir FDE"
            },
            {
              "q": "How do you separate a symptom from the root problem when scoping a large engagement?",
              "topic": "2-1-t2",
              "source": "Scale AI"
            },
            {
              "q": "Describe a time you pushed back on an unrealistic customer timeline and how you re-scoped it.",
              "topic": "2-1-t5",
              "source": "Behavioral SE interview"
            }
          ]
        },
        {
          "id": "ch-2-2",
          "code": "2.2",
          "title": "Solution design and demo craft",
          "importance": 4,
          "summary": "Turn the Phase 1 service into a customer-facing solution demo, architecture diagram, security view, and one-page solution brief.",
          "evidence": "Reference architecture, enterprise integration, identity plumbing, compliance, and demo storytelling are core FDE requirements.",
          "courseSequence": "PreSales Collective first for solution design/demo structure. Cloud learning path second for the working demo. Do both; choose one cloud only.",
          "courses": [
            {
              "order": 1,
              "name": "PreSales Collective",
              "url": "https://www.presalescollective.com/",
              "provider": "PreSales Collective",
              "cost": "Free community; paid programs optional",
              "study": [
                "Demo structure",
                "Solution scoping",
                "Stakeholder communication",
                "Architecture-review presentation"
              ],
              "skip": [
                "Sales career/quota content"
              ]
            },
            {
              "order": 2,
              "name": "One cloud AI learning path (same as 1.6)",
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
                "End-to-end LLM app flow",
                "RAG",
                "Tools/function calling",
                "Managed deployment",
                "Security basics",
                "Cost awareness"
              ],
              "skip": [
                "Provider basics",
                "Every other cloud",
                "Exam cramming"
              ]
            }
          ],
          "gapFillers": [
            {
              "name": "OpenAI Cookbook",
              "url": "https://developers.openai.com/cookbook",
              "study": "RAG/agent recipes you want to turn into a demo",
              "skip": "Unrelated multimodal/fine-tuning recipes"
            },
            {
              "name": "AWS Architecture Blog / AWS ML Blog / Azure Blog / Google Cloud Blog",
              "url": "https://aws.amazon.com/blogs/architecture/",
              "study": "One post each on RAG, agent, batch AI, and enterprise integration",
              "skip": "Unrelated launches"
            },
            {
              "name": "OpenAI Academy",
              "url": "https://academy.openai.com/",
              "study": "Current demo/solution-pattern modules if missing",
              "skip": "General productivity content"
            }
          ],
          "topics": [
            {
              "id": "2-2-t1",
              "name": "Demo storytelling and live prototype",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Narrative arc: problem, value, then proof",
                "Tailor the demo to audience and use case",
                "Build live prototypes from realistic customer data",
                "Highlight differentiators instead of feature lists",
                "Handle failures gracefully with a fallback path",
                "Rehearse, time-box, and manage the Q&A",
                "Convert demo momentum into concrete next steps"
              ]
            },
            {
              "id": "2-2-t2",
              "name": "Solution scoping and success metrics",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Scope the solution to the customer's problem and constraints",
                "Define measurable success criteria jointly with the customer",
                "Map features directly to business outcomes",
                "Prioritize an MVP against the longer roadmap",
                "Design a measurement and reporting plan",
                "Iterate scope as new requirements surface"
              ]
            },
            {
              "id": "2-2-t3",
              "name": "Enterprise integration: REST, webhooks, queues",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "REST API design and consumption fundamentals",
                "Authentication for integrations: API keys and OAuth",
                "Webhooks: delivery, retries, and idempotency",
                "Queue-based async patterns and backpressure",
                "Error handling, rate limits, and pagination",
                "Integrating against legacy and batch systems",
                "Observability and monitoring of integrations"
              ]
            },
            {
              "id": "2-2-t4",
              "name": "Identity plumbing: OAuth/SSO, SCIM/LDAP/AD",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "OAuth 2.0 flows: authorization code and client credentials",
                "SAML SSO vs OIDC and federation concepts",
                "SCIM provisioning and deprovisioning workflows",
                "LDAP and Active Directory integration basics",
                "Role mapping and just-in-time provisioning",
                "Troubleshooting identity integration failures",
                "Security posture: tokens, scopes, session management"
              ]
            },
            {
              "id": "2-2-t5",
              "name": "Compliance and security reviews",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Security questionnaire and vendor assessment process",
                "SOC 2, ISO 27001, and audit evidence",
                "Penetration testing and vulnerability disclosure",
                "Encryption at rest and in transit",
                "Access controls, least privilege, and audit logging",
                "Responding to security team objections",
                "Mapping internal controls to customer requirements"
              ]
            },
            {
              "id": "2-2-t6",
              "name": "Qualification/go-no-go",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Re-qualify after discovery for product fit",
                "Technical feasibility go/no-go criteria",
                "Assess delivery, support, and legal risk",
                "Escalation path for go/no-go decisions",
                "Document rationale and decision records",
                "When to walk away while preserving the relationship"
              ]
            },
            {
              "id": "2-2-t7",
              "name": "Solution architecture and reference patterns",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Draw high-level solution architecture diagrams",
                "Reference architectures for common AI use cases",
                "Deployment patterns: cloud, VPC, and on-prem",
                "Scaling and reliability patterns",
                "Map architecture to customer infrastructure",
                "Document architecture decisions as ADRs"
              ]
            },
            {
              "id": "2-2-t8",
              "name": "Cost drivers and simple TCO",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Identify cost drivers: compute, storage, tokens",
                "Estimate unit economics per use case",
                "Build simple TCO and ROI models",
                "Compare TCO against alternatives and status quo",
                "Present cost/benefit to finance stakeholders",
                "Optimize cost through model and infra choices"
              ]
            },
            {
              "id": "2-2-t9",
              "name": "Data residency/privacy/retention",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Data residency and sovereignty requirements",
                "Data classification and sensitivity handling",
                "Retention schedules and deletion workflows",
                "Privacy regulations: GDPR and CCPA",
                "Data flows, subprocessors, and transfer mechanisms",
                "Data processing agreements (DPAs)"
              ]
            },
            {
              "id": "2-2-t10",
              "name": "Vertical domain compliance",
              "score": 4,
              "decision": "Do after 5s if targeting that vertical",
              "subtopics": [
                "Healthcare: HIPAA and business associate agreements",
                "Finance: SOC, PCI, and regulatory controls",
                "Public sector: FedRAMP and impact levels",
                "Education: FERPA and student privacy",
                "Mapping vertical controls to product features",
                "Articulating compliance to domain buyers"
              ]
            },
            {
              "id": "2-2-t11",
              "name": "Build vs buy/model-provider tradeoffs",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Build vs buy decision framework",
                "Open-source vs hosted model tradeoffs",
                "Model provider selection: cost, quality, latency",
                "Fine-tuning vs prompting vs RAG",
                "Vendor lock-in and switching costs",
                "Total cost and time-to-value comparison"
              ]
            },
            {
              "id": "2-2-t12",
              "name": "Travel-heavy onsite delivery",
              "score": 1,
              "decision": "Skip given your constraint",
              "subtopics": [
                "Facilitating onsite workshops and kickoffs",
                "Balancing travel with remote collaboration",
                "Running onsite demos and executive briefings",
                "Handing off from onsite delivery to remote support",
                "Setting expectations for low-travel roles"
              ]
            }
          ],
          "build": [
            {
              "id": "2-2-b1",
              "text": "10-minute recorded walkthrough"
            },
            {
              "id": "2-2-b2",
              "text": "Architecture diagram"
            },
            {
              "id": "2-2-b3",
              "text": "Security and data-flow diagram"
            },
            {
              "id": "2-2-b4",
              "text": "One-page solution brief"
            },
            {
              "id": "2-2-b5",
              "text": "A clear “what I would do next” section"
            },
            {
              "id": "2-2-b6",
              "text": "A list of assumptions and open questions"
            }
          ],
          "gateItems": [],
          "skip": [
            "Building a separate demo from scratch.",
            "Memorizing product features for one vendor.",
            "Slide-only architecture work."
          ],
          "interviewQuestions": [
            {
              "q": "Design a live demo for a logistics customer that proves value in under 10 minutes. What is your story arc?",
              "topic": "2-2-t1",
              "source": "OpenAI SE demo loop"
            },
            {
              "q": "Your demo fails halfway through in front of the CTO. What do you do?",
              "topic": "2-2-t1",
              "source": "Startup SE"
            },
            {
              "q": "How do you scope a pilot so its success is measurable within 90 days?",
              "topic": "2-2-t2",
              "source": "Palantir FDE"
            },
            {
              "q": "Walk me through designing a webhook-based integration that must not drop or duplicate events.",
              "topic": "2-2-t3",
              "source": "Scale AI"
            },
            {
              "q": "Explain the difference between SAML SSO and OIDC, and when you'd recommend each.",
              "topic": "2-2-t4",
              "source": "Enterprise SE interview"
            },
            {
              "q": "A customer's security team blocks the deal over 'LLM data leakage.' How do you respond?",
              "topic": "2-2-t5",
              "source": "Anthropic pre-sales"
            },
            {
              "q": "What go/no-go criteria would you apply to a technically risky but high-value deal?",
              "topic": "2-2-t6",
              "source": "AWS SA"
            },
            {
              "q": "Sketch a solution architecture for a bank that cannot send data to a public API.",
              "topic": "2-2-t7",
              "source": "Startup FDE"
            },
            {
              "q": "Estimate the TCO of running a 10M-token-per-month AI workflow. What are the main cost drivers?",
              "topic": "2-2-t8",
              "source": "OpenAI Solutions Engineer"
            },
            {
              "q": "A German customer requires all data to stay in the EU and be deletable on request. What do you address?",
              "topic": "2-2-t9",
              "source": "GDPR-focused SE"
            },
            {
              "q": "How does your compliance pitch differ for a hospital versus a fintech?",
              "topic": "2-2-t10",
              "source": "Vertical SE interview"
            },
            {
              "q": "When would you recommend a customer build in-house versus buy, or use open-source models versus a hosted API?",
              "topic": "2-2-t11",
              "source": "Trade-off interview"
            },
            {
              "q": "Describe running an onsite discovery workshop for a customer who prefers minimal travel.",
              "topic": "2-2-t12",
              "source": "Low-travel delivery"
            }
          ]
        },
        {
          "id": "ch-2-3",
          "code": "2.3",
          "title": "Implementation and handoff",
          "importance": 4,
          "summary": "Show that you can take a solution from discovery through proof of concept to production handoff.",
          "evidence": "FDE roles emphasize implementation, integration testing, acceptance criteria, runbooks, handoff, and customer context.",
          "courseSequence": "Reuse the 2.2 main courses; no new course. Use current job descriptions only to calibrate scope and travel.",
          "courses": [
            {
              "order": 1,
              "name": "Reuse: One cloud AI learning path",
              "url": "https://learn.microsoft.com/en-us/training/paths/develop-generative-ai-apps/",
              "provider": "Microsoft Learn / AWS Skill Builder / Google Skills",
              "cost": "Free content",
              "study": [
                "Deployment",
                "Integration",
                "Environment configuration",
                "Security",
                "Cost"
              ],
              "skip": [
                "Basics already completed in 2.2"
              ]
            },
            {
              "order": 2,
              "name": "Reuse: PreSales Collective",
              "url": "https://www.presalescollective.com/",
              "provider": "PreSales Collective",
              "cost": "Free community; paid programs optional",
              "study": [
                "Implementation scoping",
                "Stakeholder updates",
                "Handoff communication"
              ],
              "skip": [
                "Sales career content"
              ]
            }
          ],
          "gapFillers": [
            {
              "name": "Forward Deployed Engineer search",
              "url": "https://www.simplyhired.com/search?q=%22Forward+Deployed+Engineer%22&l=United+States&t=30",
              "study": "Customer-facing %, travel %, onsite expectations, time zone, pre-sales vs post-sales, enterprise IT systems, vertical experience",
              "skip": "Travel-heavy roles"
            },
            {
              "name": "AI Solutions Engineer search",
              "url": "https://www.simplyhired.com/search?q=%22AI+Solutions+Engineer%22&l=United+States&t=30",
              "study": "Scope, travel, customer-facing %, pre-sales vs post-sales",
              "skip": "Travel-heavy roles"
            },
            {
              "name": "Cloud implementation blogs",
              "url": "https://aws.amazon.com/blogs/architecture/",
              "study": "One post on rollout, monitoring, or handoff if missing",
              "skip": "Unrelated posts"
            }
          ],
          "topics": [
            {
              "id": "2-3-t1",
              "name": "Discovery to PoC to production",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Run structured discovery: goals, constraints, current-state pain points",
                "Define PoC scope with one crisp success and fail criterion",
                "Timebox the PoC and name explicit go/no-go decision gates",
                "Translate PoC learnings into a phased production rollout plan",
                "Instrument observability and cost guardrails from day one",
                "Sequence data, security, and compliance reviews before go-live",
                "Manage scope creep and expectation drift across phases",
                "Tell the discovery-to-production story with measurable outcomes"
              ]
            },
            {
              "id": "2-3-t2",
              "name": "Integration testing with customer systems",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Map integration points: APIs, SSO/identity, data sources, firewalls",
                "Design contract tests and mock or stub strategies for third parties",
                "Plan staging environments that mirror customer topology",
                "Write end-to-end tests across auth, data sync, and error paths",
                "Coordinate UAT with customer IT and business owners",
                "Handle rate limits, retries, and idempotency in integrations",
                "Reproduce interop failures from customer logs and traces"
              ]
            },
            {
              "id": "2-3-t3",
              "name": "Acceptance criteria and success metrics",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Convert discovery goals into testable, measurable acceptance criteria",
                "Distinguish functional acceptance from business value metrics",
                "Define leading indicators: adoption, latency, error rate, cost",
                "Align metrics to customer KPIs and baseline before launch",
                "Build a shared dashboard and review cadence with stakeholders",
                "Write sign-off checklists and explicit exit criteria",
                "Handle criteria drift and renegotiate scope transparently"
              ]
            },
            {
              "id": "2-3-t4",
              "name": "Runbooks, handoff docs, enablement",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Write runbooks: operations, troubleshooting, escalation, recovery",
                "Document architecture, config, credentials, and dependencies",
                "Run enablement sessions tailored to operator personas",
                "Capture tribal knowledge into searchable, versioned docs",
                "Define support tiers, SLAs, and ownership handoff",
                "Practice runbook drills and tabletop incident walkthroughs",
                "Keep handoff docs updated as product changes ship"
              ]
            },
            {
              "id": "2-3-t5",
              "name": "Post-sale expansion and account context",
              "score": 3,
              "decision": "Do if targeting FDE",
              "subtopics": [
                "Maintain an account context map: stakeholders, goals, politics",
                "Track usage signals that indicate expansion opportunities",
                "Run quarterly business reviews tied to realized value",
                "Identify adjacent use cases and cross-sell or upsell paths",
                "Build executive relationships and internal champions",
                "Quantify ROI and renewals with before-and-after metrics",
                "Hand off expansion leads without losing customer trust"
              ]
            },
            {
              "id": "2-3-t6",
              "name": "Escalation and change management",
              "score": 3,
              "decision": "Do after 5s",
              "subtopics": [
                "Classify severity levels and route escalations correctly",
                "Run incident bridges with clear roles and status cadence",
                "Communicate during incidents with the right tone and timing",
                "Apply change management: approval, rollout, and rollback plans",
                "Write post-incident reviews and preventive action items",
                "Negotiate realistic timelines with internal engineering",
                "Manage customer anxiety and rebuild trust after incidents"
              ]
            },
            {
              "id": "2-3-t7",
              "name": "Customer CI/CD and release coordination",
              "score": 3,
              "decision": "Do if enterprise role asks",
              "subtopics": [
                "Understand customer release windows, freezes, and approval gates",
                "Coordinate version upgrades and backward compatibility",
                "Plan canary and feature-flag rollouts in customer environments",
                "Automate deployments against customer CI/CD systems",
                "Track configuration drift between environments",
                "Build rollback and data-migration safety into releases",
                "Communicate release notes and breaking changes early"
              ]
            },
            {
              "id": "2-3-t8",
              "name": "Building a new demo",
              "score": 1,
              "decision": "Skip",
              "subtopics": [
                "Choose a demo narrative tied to a real customer problem",
                "Stage realistic data and guard against embarrassing failures",
                "Build a repeatable, scripted demo with graceful fallbacks",
                "Timebox demo building and reuse existing assets",
                "Practice delivery: pacing, storytelling, and Q&A handling",
                "Tailor the demo to each audience persona and vertical"
              ]
            }
          ],
          "build": [
            {
              "id": "2-3-b1",
              "text": "Implementation plan"
            },
            {
              "id": "2-3-b2",
              "text": "Data and security checklist"
            },
            {
              "id": "2-3-b3",
              "text": "Rollout and rollback plan"
            },
            {
              "id": "2-3-b4",
              "text": "Monitoring and support plan"
            },
            {
              "id": "2-3-b5",
              "text": "Customer-facing handoff document"
            }
          ],
          "gateItems": [
            {
              "id": "2-3-g1",
              "text": "Solution demo, architecture diagram, and solution brief complete"
            },
            {
              "id": "2-3-g2",
              "text": "Delivery packet complete"
            },
            {
              "id": "2-3-g3",
              "text": "Three discovery-to-solution stories with measurable or scope-rich outcomes"
            },
            {
              "id": "2-3-g4",
              "text": "Clear travel filter: remote/hybrid roles, ask travel percentage early"
            },
            {
              "id": "2-3-g5",
              "text": "One mock discovery call and one mock solution review"
            }
          ],
          "skip": [
            "Travel-heavy or onsite-heavy roles.",
            "Building a separate demo from scratch.",
            "Skipping the handoff packet."
          ],
          "interviewQuestions": [
            {
              "q": "Walk me through how you would take an AI solution from a customer's initial problem statement to a production rollout. What are the key decision gates?",
              "topic": "2-3-t1",
              "source": "Palantir FDE loop"
            },
            {
              "q": "How do you scope a PoC so it produces a real go/no-go signal without overbuilding a throwaway?",
              "topic": "2-3-t1",
              "source": "Forward Deployed Engineer interview"
            },
            {
              "q": "A customer's SSO and firewall block your integration during testing. How do you diagnose and unblock it?",
              "topic": "2-3-t2",
              "source": "Solutions Engineer interview"
            },
            {
              "q": "How do you test integrations against customer systems you cannot fully control, such as a legacy ERP or on-prem database?",
              "topic": "2-3-t2",
              "source": "AI Solutions Engineer screen"
            },
            {
              "q": "A stakeholder says 'it works' but the business owner says it is not done. How do you define and enforce acceptance criteria?",
              "topic": "2-3-t3",
              "source": "Enterprise delivery interview"
            },
            {
              "q": "How do you choose success metrics for a deployed AI product, and how do you baseline them before launch?",
              "topic": "2-3-t3",
              "source": "Forward Deployed Engineer"
            },
            {
              "q": "What goes into a production handoff document, and how do you make sure the customer's team can run it without you?",
              "topic": "2-3-t4",
              "source": "Pre-sales / solutions"
            },
            {
              "q": "You have run a customer's deployment for six months. How do you find expansion opportunities without hurting trust?",
              "topic": "2-3-t5",
              "source": "Account / Solutions Engineering"
            },
            {
              "q": "A production incident occurs on a customer's account. Walk me through your escalation and communication plan.",
              "topic": "2-3-t6",
              "source": "FDE incident roleplay"
            },
            {
              "q": "How do you manage a change that requires customer approval but also risks downtime? What is your rollout and rollback plan?",
              "topic": "2-3-t6",
              "source": "Change management interview"
            },
            {
              "q": "The customer has strict change freezes and a custom CI/CD pipeline. How do you coordinate a release with them?",
              "topic": "2-3-t7",
              "source": "Enterprise solutions interview"
            },
            {
              "q": "Describe how you would build a compelling demo for a new AI product when you have one week and limited data.",
              "topic": "2-3-t8",
              "source": "Sales engineering screen"
            },
            {
              "q": "How do you handle a customer who keeps expanding scope mid-implementation without increasing budget?",
              "topic": "2-3-t1",
              "source": "Delivery manager interview"
            },
            {
              "q": "Tell me about an integration that failed in production after you had tested it. What did you miss and how did you fix it?",
              "topic": "2-3-t2",
              "source": "Behavioral / debugging"
            }
          ]
        }
      ]
    },
    {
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
    },
    {
      "id": "phase-4",
      "code": "04",
      "title": "Fourth track: AI Solutions Architect / AI Architect",
      "shortTitle": "Fourth: Architect",
      "importance": 4,
      "goal": "Move from implementation to enterprise design. This is a later-stage path.",
      "evidence": "Customer-facing/pre-sales 51/55 IC listings; LLM/GenAI architecture 51/55; executive communication 46/55; cloud architecture 43/55; evaluation and success metrics 38/55; Python prototyping 44/55; certifications/PhD 0/55; median 8+ years experience.",
      "chapters": [
        {
          "id": "ch-4-1",
          "code": "4.1",
          "title": "Architecture, security, and governance",
          "importance": 4,
          "summary": "Design enterprise AI systems: reference architectures, identity, security, governance, stakeholder reviews.",
          "evidence": "Enterprise architecture, security/GRC, executive communication, and evaluation methodology are core architect requirements.",
          "courseSequence": "Cloud learning path first for architecture/security. PreSales Collective second for stakeholder/whiteboarding. Both; skip cloud fundamentals and exam cramming.",
          "courses": [
            {
              "order": 1,
              "name": "One cloud AI architect/developer learning path",
              "url": "https://learn.microsoft.com/en-us/training/courses/ai-103t00",
              "provider": "Microsoft Learn / AWS Skill Builder / Google Skills",
              "cost": "Free content; labs/exam may cost",
              "options": [
                {
                  "name": "Microsoft Learn: AI-103 course",
                  "url": "https://learn.microsoft.com/en-us/training/courses/ai-103t00"
                },
                {
                  "name": "AWS Skill Builder",
                  "url": "https://skillbuilder.aws/"
                },
                {
                  "name": "Google Skills: Professional Agentic Architect",
                  "url": "https://www.skills.google/paths/4525"
                }
              ],
              "study": [
                "Architecture patterns",
                "Identity/access",
                "RAG/agents",
                "Monitoring",
                "Security",
                "Cost",
                "Agent deployment"
              ],
              "skip": [
                "Cloud fundamentals",
                "Unrelated services",
                "Exam cramming"
              ]
            },
            {
              "order": 2,
              "name": "PreSales Collective",
              "url": "https://www.presalescollective.com/",
              "provider": "PreSales Collective",
              "cost": "Free community; paid programs optional",
              "study": [
                "Technical discovery",
                "Whiteboarding",
                "Solution scoping",
                "Stakeholder communication",
                "Architecture-review presentation"
              ],
              "skip": [
                "Sales career/quota content"
              ]
            }
          ],
          "gapFillers": [
            {
              "name": "AWS Architecture Blog / AWS ML Blog / Azure Blog / Google Cloud Blog",
              "url": "https://aws.amazon.com/blogs/architecture/",
              "study": "One post each on enterprise RAG, multi-tenant design, security, and cost",
              "skip": "Unrelated launches"
            },
            {
              "name": "OWASP Top 10 for LLM Applications",
              "url": "https://genai.owasp.org/llm-top-10/",
              "study": "Prompt injection, insecure output handling, sensitive information disclosure, supply chain, excessive agency, vector/embedding weaknesses",
              "skip": "Non-LLM items"
            },
            {
              "name": "NIST AI RMF 1.0 PDF (optional)",
              "url": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
              "study": "Governance/risk controls only if target JDs mention AI governance",
              "skip": "If not required"
            },
            {
              "name": "DeepLearning.AI short courses",
              "url": "https://www.deeplearning.ai/courses",
              "study": "Only a red-teaming, agent, or RAG course that fills a specific gap",
              "skip": "Repeats"
            },
            {
              "name": "AI Engineering by Chip Huyen (optional, paid)",
              "url": "https://www.oreilly.com/library/view/ai-engineering/9781098166298/",
              "study": "Architecture, evaluation, and deployment chapters only",
              "skip": "Cover-to-cover reading"
            }
          ],
          "topics": [
            {
              "id": "4-1-t1",
              "name": "LLM/GenAI architecture and reference architectures",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Transformer fundamentals: tokenization, attention, decoding strategies",
                "Prompting patterns: few-shot, chain-of-thought, ReAct, tool calling",
                "RAG reference architecture: ingestion, indexing, retrieval, generation",
                "Agentic architecture patterns: planner-executor, multi-agent orchestration",
                "Model serving: vLLM/TGI, batching, KV cache, quantization",
                "Enterprise GenAI reference architecture: gateway, guardrails, observability plane",
                "Context engineering and long-context strategies",
                "Decision framework: prompting vs RAG vs fine-tuning"
              ]
            },
            {
              "id": "4-1-t2",
              "name": "Customer-facing/pre-sales technical work",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Discovery meetings and requirements elicitation techniques",
                "Demo building and storytelling with customer data",
                "Scoping a technical proof-of-concept with success criteria",
                "Handling objections and competitive positioning",
                "Whiteboarding and live solution sketching",
                "RFI/RFP technical responses and scoring rubrics",
                "Pre-sales effort estimation and delivery handoff"
              ]
            },
            {
              "id": "4-1-t3",
              "name": "Cloud architecture (one cloud deep)",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Cloud fundamentals: compute, storage, networking, IAM",
                "AWS deep dive: EC2, S3, Lambda, SageMaker, Bedrock",
                "Networking: VPC, subnets, routing, peering, PrivateLink, endpoints",
                "Managed AI services: Bedrock, SageMaker endpoints, model hosting",
                "Infrastructure as Code with Terraform and CloudFormation",
                "Cost optimization, autoscaling, high availability, disaster recovery",
                "Landing zones and multi-account governance",
                "Observability: CloudWatch, X-Ray, Cost Explorer"
              ]
            },
            {
              "id": "4-1-t4",
              "name": "Security/GRC, IAM/RBAC, SSO/OIDC/SCIM",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Shared responsibility model and defense in depth",
                "IAM: roles, policies, least privilege, attribute-based access",
                "RBAC vs ABAC vs ReBAC design patterns",
                "SSO protocols: SAML, OIDC, OAuth 2.0 flows",
                "SCIM provisioning and deprovisioning",
                "Data security: encryption at rest and in transit, KMS, key management",
                "AI-specific security: prompt injection, data exfiltration, model access",
                "GRC frameworks and security control mapping"
              ]
            },
            {
              "id": "4-1-t5",
              "name": "Evaluation methodology and success metrics",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Offline vs online evaluation distinction",
                "LLM eval metrics: faithfulness, relevance, precision, recall",
                "Human evaluation and LLM-as-a-judge",
                "Building golden datasets and eval harnesses",
                "Business KPIs and ROI measurement",
                "A/B testing and canary rollout for models",
                "Guardrail and safety evaluation",
                "Defining success criteria before the PoC starts"
              ]
            },
            {
              "id": "4-1-t6",
              "name": "Executive communication and workshops",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Executive storytelling and value framing",
                "Building a business case and ROI narrative",
                "Executive whiteboarding and workshop facilitation",
                "Presenting architecture to the C-suite without jargon",
                "Communicating technical risk clearly",
                "Art-of-the-possible workshops and vision setting",
                "Steering committee status reporting",
                "Stakeholder mapping and influence"
              ]
            },
            {
              "id": "4-1-t7",
              "name": "Discovery → qualification → go/no-go",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Discovery frameworks: MEDDIC, BANT, SPIN",
                "Requirements elicitation techniques",
                "Technical feasibility assessment",
                "Qualification criteria and scoring model",
                "Building go/no-go decision templates",
                "Risk assessment and mitigation identification",
                "Identifying champions, blockers, and decision makers",
                "Documenting assumptions and constraints"
              ]
            },
            {
              "id": "4-1-t8",
              "name": "SOW/reference architecture/discovery templates",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "Statement of Work structure: scope, deliverables, assumptions",
                "Reference architecture diagram standards and tools",
                "Discovery questionnaire templates",
                "Effort estimation and pricing models",
                "Contract redlines and legal review basics",
                "Architecture documentation templates: HLD and LLD",
                "Reusable asset library and IP reuse",
                "Acceptance criteria and exit criteria definition"
              ]
            },
            {
              "id": "4-1-t9",
              "name": "RAG and agents in enterprise architecture",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "RAG pipeline components and enterprise architecture",
                "Vector database and embedding model selection",
                "Chunking strategies and hybrid search",
                "Reranking and retrieval quality",
                "Agent frameworks: tool use, planning, memory",
                "Multi-agent orchestration patterns",
                "Integrating agents with existing enterprise systems",
                "Guardrails and human-in-the-loop for agents"
              ]
            },
            {
              "id": "4-1-t10",
              "name": "Python prototyping",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Python data structures and standard library essentials",
                "LLM SDKs: OpenAI, Anthropic, LangChain, LlamaIndex",
                "Building an end-to-end RAG prototype",
                "API integration and error handling",
                "Scripting an evaluation harness",
                "Notebooks for demos and PoCs",
                "Streaming, async, and batching patterns",
                "Packaging and reproducibility with venv and requirements"
              ]
            },
            {
              "id": "4-1-t11",
              "name": "Vertical domain compliance (HIPAA, financial, model risk)",
              "score": 4,
              "decision": "Do after 5s if targeting that vertical",
              "subtopics": [
                "HIPAA compliance for GenAI in healthcare",
                "PHI handling, BAAs, and data de-identification",
                "Financial model risk management (SR 11-7)",
                "SOX, GLBA, and PCI DSS for AI systems",
                "AI-specific regulation: EU AI Act, NIST AI RMF",
                "Data residency and sovereignty requirements",
                "Auditability and model documentation",
                "Mapping compliance requirements to architecture controls"
              ]
            },
            {
              "id": "4-1-t12",
              "name": "Certifications and PhD",
              "score": 2,
              "decision": "Optional; 0 of 55 IC listings required them",
              "subtopics": [
                "AWS Certified Solutions Architect (Associate and Professional)",
                "Cloud AI certifications: Bedrock, Azure AI Engineer",
                "Security certifications: CISSP, CCSP, CISA",
                "TOGAF and enterprise architecture certification",
                "PhD relevance: research depth vs industry impact",
                "Choosing the right certification path for an AI architect"
              ]
            }
          ],
          "build": [
            {
              "id": "4-1-b1",
              "text": "Business problem and success metrics"
            },
            {
              "id": "4-1-b2",
              "text": "Current state and constraints"
            },
            {
              "id": "4-1-b3",
              "text": "Target architecture with data flow"
            },
            {
              "id": "4-1-b4",
              "text": "Security and compliance controls"
            },
            {
              "id": "4-1-b5",
              "text": "Cost model and capacity estimate"
            },
            {
              "id": "4-1-b6",
              "text": "Rollout, migration, and rollback plan"
            },
            {
              "id": "4-1-b7",
              "text": "Monitoring and operating model"
            },
            {
              "id": "4-1-b8",
              "text": "15-minute architecture review presentation"
            },
            {
              "id": "4-1-b9",
              "text": "Written tradeoffs and rejected alternatives"
            }
          ],
          "gateItems": [],
          "skip": [
            "Collecting multiple cloud certifications.",
            "“Architecture” slides with no deployed system behind them.",
            "People-management roles if you want to stay hands-on."
          ],
          "interviewQuestions": [
            {
              "q": "Walk me through how you would design an enterprise RAG architecture for a regulated customer. Where do guardrails, observability, and access control live?",
              "topic": "4-1-t1",
              "source": "AWS SA interview"
            },
            {
              "q": "A prospect asks why they should build on your platform instead of just calling the OpenAI API directly. How do you handle that objection?",
              "topic": "4-1-t2",
              "source": "OpenAI Solutions Architect"
            },
            {
              "q": "Design a multi-account AWS landing zone for a GenAI workload, including networking and Bedrock access. What are the key decisions?",
              "topic": "4-1-t3",
              "source": "AWS SA loop"
            },
            {
              "q": "How would you implement SSO with OIDC and SCIM provisioning for a SaaS AI product used by a Fortune 500 customer?",
              "topic": "4-1-t4",
              "source": "Enterprise SA interview"
            },
            {
              "q": "How do you define success for a GenAI proof-of-concept, and which offline and online metrics would you track?",
              "topic": "4-1-t5",
              "source": "Anthropic solutions interview"
            },
            {
              "q": "Explain to a CFO in plain language why this GenAI initiative costs a given amount and how you will measure its ROI.",
              "topic": "4-1-t6",
              "source": "Consulting SA interview"
            },
            {
              "q": "Discovery shows a client has poor data quality and a high-risk use case. Walk me through your go/no-go decision.",
              "topic": "4-1-t7",
              "source": "Deloitte AI Architect"
            },
            {
              "q": "What belongs in a Statement of Work for an AI build engagement, and how do you protect against scope creep?",
              "topic": "4-1-t8",
              "source": "Consulting engagement lead"
            },
            {
              "q": "Describe the components of a production RAG system and where retrieval quality typically breaks down.",
              "topic": "4-1-t9",
              "source": "Microsoft SA interview"
            },
            {
              "q": "Prototype a simple RAG pipeline in Python that ingests a PDF, chunks it, embeds it, and answers a query with citations.",
              "topic": "4-1-t10",
              "source": "Live-coding SA loop"
            },
            {
              "q": "How do HIPAA and model risk management (SR 11-7) change the architecture of a GenAI solution?",
              "topic": "4-1-t11",
              "source": "Regulated-industry SA interview"
            },
            {
              "q": "Which certifications do you hold, and how have they shaped a specific architecture decision you made?",
              "topic": "4-1-t12",
              "source": "Partner SA screening"
            }
          ]
        },
        {
          "id": "ch-4-2",
          "code": "4.2",
          "title": "Cost, operating model, and delivery",
          "importance": 4,
          "summary": "Turn the architecture into an enterprise operating model with cost, rollout, governance, and stakeholder decisions.",
          "evidence": "Architect roles are senior (median 8+ years) and emphasize TCO, operating model, delivery scope, and executive communication.",
          "courseSequence": "Reuse the 4.1 cloud path and PreSales Collective. No new course. Add a certification only if target job descriptions ask for it.",
          "courses": [
            {
              "order": 1,
              "name": "Reuse: One cloud AI architect/developer learning path",
              "url": "https://learn.microsoft.com/en-us/training/courses/ai-103t00",
              "provider": "Microsoft Learn / AWS Skill Builder / Google Skills",
              "cost": "Free content; labs/exam may cost",
              "study": [
                "Cost",
                "Capacity",
                "Security",
                "Operating-model modules",
                "Monitoring modules"
              ],
              "skip": [
                "Fundamentals",
                "Exam cramming"
              ]
            },
            {
              "order": 2,
              "name": "Reuse: PreSales Collective",
              "url": "https://www.presalescollective.com/",
              "provider": "PreSales Collective",
              "cost": "Free community; paid programs optional",
              "study": [
                "Stakeholder communication",
                "Architecture review",
                "Delivery scope"
              ],
              "skip": [
                "Sales career content"
              ]
            }
          ],
          "gapFillers": [
            {
              "name": "Architecture blogs",
              "url": "https://aws.amazon.com/blogs/architecture/",
              "study": "One post on total cost of ownership or multi-tenant operations if missing",
              "skip": "Unrelated posts"
            },
            {
              "name": "NIST AI RMF 1.0 PDF (optional)",
              "url": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf",
              "study": "Governance sections relevant to the target role",
              "skip": "If not required"
            },
            {
              "name": "Microsoft: Azure AI Apps and Agents Developer Associate (AI-103)",
              "url": "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/",
              "study": "Official certification page; at most one cert",
              "skip": "Multiple certs"
            },
            {
              "name": "AWS Certified AI Practitioner",
              "url": "https://aws.amazon.com/certification/certified-ai-practitioner/",
              "study": "Official certification page; optional",
              "skip": "If not targeting AWS"
            },
            {
              "name": "AWS Certified Solutions Architect - Associate",
              "url": "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
              "study": "Official certification page; optional",
              "skip": "If already covered by experience"
            },
            {
              "name": "Google Cloud Professional ML Engineer",
              "url": "https://cloud.google.com/learn/certification/machine-learning-engineer",
              "study": "Official certification page; optional",
              "skip": "If not targeting GCP"
            }
          ],
          "topics": [
            {
              "id": "4-2-t1",
              "name": "TCO and capacity planning",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "TCO components: compute, storage, tokens, labor",
                "GPU vs managed API cost modeling",
                "Token economics and pricing model comparison",
                "Capacity planning: throughput, latency, concurrency",
                "Cost optimization levers: caching, quantization, routing",
                "FinOps practices and cost allocation with tagging",
                "ROI and unit economics of GenAI features",
                "Scaling headroom and burst capacity planning"
              ]
            },
            {
              "id": "4-2-t2",
              "name": "Architecture decision records and stakeholder communication",
              "score": 5,
              "decision": "Do first",
              "subtopics": [
                "ADR purpose and structure: context, decision, consequences",
                "Writing ADRs with templates such as MADR",
                "Decision framing: options, trade-offs, constraints",
                "Communicating decisions to technical stakeholders",
                "Managing dissent and building consensus",
                "ADR lifecycle and versioning",
                "Architecture review boards and governance",
                "Documenting rationale for future teams"
              ]
            },
            {
              "id": "4-2-t3",
              "name": "Operating model, monitoring, support",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Target operating model design: roles and RACI",
                "MLOps/LLMOps lifecycle management",
                "LLM observability, quality, and drift monitoring",
                "Incident management and runbooks for AI",
                "Support tiers and SLAs",
                "Model retraining and refresh cycles",
                "Cost and usage monitoring dashboards",
                "Continuous evaluation in production"
              ]
            },
            {
              "id": "4-2-t4",
              "name": "Build vs buy and integration",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Build vs buy decision framework",
                "Evaluating vendor vs open-source vs in-house",
                "API-first vs self-hosted model trade-offs",
                "Integration patterns: APIs, webhooks, event-driven",
                "Middleware and orchestration layer selection",
                "Vendor lock-in and exit strategy",
                "Licensing and open-source compliance",
                "Total cost of ownership in build vs buy"
              ]
            },
            {
              "id": "4-2-t5",
              "name": "Rollout, migration, rollback",
              "score": 4,
              "decision": "Do after 5s",
              "subtopics": [
                "Phased rollout: canary, blue-green, feature flags",
                "Migration planning and data migration",
                "Rollback and forward-fix strategies",
                "Model versioning and promotion workflows",
                "Cutover planning and communications",
                "Testing in production: shadow and dark launch",
                "User training and adoption",
                "Post-migration validation and stabilization"
              ]
            },
            {
              "id": "4-2-t6",
              "name": "Post-sale expansion and delivery scope",
              "score": 3,
              "decision": "Do if target role asks",
              "subtopics": [
                "Land-and-expand strategy",
                "Identifying expansion opportunities",
                "Delivery scope management and change control",
                "Account health and success metrics",
                "Upsell and cross-sell technical discovery",
                "Building referenceable success stories",
                "Renewal and QBR technical support"
              ]
            },
            {
              "id": "4-2-t7",
              "name": "Multiple certifications",
              "score": 1,
              "decision": "Skip; one at most, only if JDs ask",
              "subtopics": [
                "Stacking cloud and security certifications",
                "Certification roadmap for AI architects",
                "Balancing breadth vs depth of certifications",
                "Maintaining certifications and CPE credits",
                "Leveraging certifications for pre-sales credibility"
              ]
            }
          ],
          "build": [
            {
              "id": "4-2-b1",
              "text": "TCO and capacity model"
            },
            {
              "id": "4-2-b2",
              "text": "Operating model and support plan"
            },
            {
              "id": "4-2-b3",
              "text": "Build vs buy analysis"
            },
            {
              "id": "4-2-b4",
              "text": "Migration, rollout, rollback plan"
            },
            {
              "id": "4-2-b5",
              "text": "Architecture decision records"
            },
            {
              "id": "4-2-b6",
              "text": "Optional: one certification only if target JDs ask"
            },
            {
              "id": "4-2-b7",
              "text": "15-minute architecture review presentation"
            }
          ],
          "gateItems": [
            {
              "id": "4-2-g1",
              "text": "Reference architecture case study complete"
            },
            {
              "id": "4-2-g2",
              "text": "Security, cost, and operating model documented"
            },
            {
              "id": "4-2-g3",
              "text": "One certification or equivalent assessed knowledge, if target market values it"
            },
            {
              "id": "4-2-g4",
              "text": "Can lead an architecture review and defend tradeoffs"
            },
            {
              "id": "4-2-g5",
              "text": "Delivery story from Phase 2 and operations story from Phase 3"
            }
          ],
          "skip": [
            "Collecting multiple cloud certifications.",
            "“Architecture” slides with no deployed system behind them.",
            "People-management roles if you want to stay hands-on."
          ],
          "interviewQuestions": [
            {
              "q": "Estimate the TCO of a fine-tuned model served on GPUs versus a managed API for ten million requests a month, and when would you choose each?",
              "topic": "4-2-t1",
              "source": "AWS SA interview"
            },
            {
              "q": "Show me an Architecture Decision Record you have written. What made the decision hard, and what did you document?",
              "topic": "4-2-t2",
              "source": "Enterprise architecture interview"
            },
            {
              "q": "Design the operating model for running a GenAI application in production. Who owns model quality, incidents, and cost?",
              "topic": "4-2-t3",
              "source": "Microsoft SA loop"
            },
            {
              "q": "Build vs buy: a customer wants a custom fine-tuned model but could use a managed foundation model with RAG. How do you decide?",
              "topic": "4-2-t4",
              "source": "Anthropic solutions interview"
            },
            {
              "q": "You are migrating a legacy search system to GenAI. Describe your rollout and rollback strategy.",
              "topic": "4-2-t5",
              "source": "Consulting delivery interview"
            },
            {
              "q": "After a successful PoC, how do you expand into a broader account while protecting delivery scope?",
              "topic": "4-2-t6",
              "source": "Pre-sales to delivery SA"
            },
            {
              "q": "Which certifications are worth pursuing for an AI Architect, and in what order?",
              "topic": "4-2-t7",
              "source": "Partner screening"
            },
            {
              "q": "A vendor's managed service would accelerate delivery but creates lock-in. Walk me through your trade-off analysis.",
              "topic": "4-2-t4",
              "source": "Enterprise SA interview"
            },
            {
              "q": "How do you capacity-plan for a GenAI feature that may go viral, and what monitoring triggers scaling or rollback?",
              "topic": "4-2-t1",
              "source": "AWS SA loop"
            },
            {
              "q": "How would you communicate a cost overrun or missed SLA to a steering committee without losing trust?",
              "topic": "4-2-t2",
              "source": "Consulting engagement lead"
            },
            {
              "q": "What does your monitoring and incident response look like when LLM outputs drift or produce harmful responses in production?",
              "topic": "4-2-t3",
              "source": "OpenAI SA interview"
            }
          ]
        }
      ]
    }
  ]
};
