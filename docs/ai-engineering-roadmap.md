# AI Engineering Career Roadmap

## Your starting point

- **Experience:** 4.5 years in IT. 1 year backend development, 3.5 years as an AI engineer using Python.
- **Already comfortable with:** Python, backend APIs, LLM/RAG applications.
- **Gaps to close:** evaluation as an engineering discipline, production agents and MCP, cloud/container deployment, security and identity, customer-facing delivery, platform reliability, architecture and governance.
- **Markets:** United States, India, and remote-first companies.
- **Customer-facing constraint:** open to customer work, but limited travel. Prioritize remote or hybrid roles with low travel.
- **Timeline:** no fixed deadline. Use phase gates, not calendar pressure.

## Decision: role priority

| Priority | Role family | Search titles | Why | Effort |
|---|---|---|---|---:|
| Primary | Production AI / LLM engineer | Senior AI Engineer, AI Engineer, LLM Engineer, Generative AI Engineer, AI Software Engineer, Applied AI Engineer | Best fit for 3.5 years of Python AI work; strongest demand-pay balance; no research degree needed | 70% |
| Secondary | AI implementation / customer engineering | Forward Deployed Engineer, Forward Deployed AI Engineer, AI Solutions Engineer | Leverages backend plus AI plus stakeholder work; more openings than many specialist titles; filter for low travel | 20% |
| Third | AI platform / MLOps | AI Platform Engineer, MLOps Engineer, AI Infrastructure Engineer, ML Platform Engineer | Backend background helps; high pay; fewer openings; strong fallback if primary feedback points to infrastructure | 7% |
| Fourth | AI solutions architecture | AI Solutions Architect, AI Architect, Applied AI Architect | Senior, design-heavy, stakeholder-heavy; use only after architecture and delivery evidence exists | 3% |

Market evidence from the earlier research:

- US 30-day SimplyHired postings: AI Engineer 1,228, Forward Deployed Engineer 815, AI Solutions Engineer 49, AI Platform Engineer 55, MLOps Engineer 18, AI Solutions Architect 139, AI Architect 316.
- AI Dev Jobs sample: LLM $254k average, Agents $247k, Distributed systems $262k, Fine-tuning $259k. This sample skews senior and AI-native.
- Robert Half 2026 US starting midpoint: AI/ML engineer $170,750, Data engineer $156,250, Data scientist $153,750.

## Importance scale: how to decide what to study

Importance scores are **1 to 5** and are based on current job-post evidence, role demand, and how often the skill appears in interview and delivery work. Scores assume you are targeting the role family for that phase.

| Score | Meaning | Decision |
|---:|---|---|
| 5 | Must-have | Do first. Do not skip. Required for interviews and the phase gate. |
| 4 | Strong differentiator | Do after the 5s. Important for senior roles and most postings. |
| 3 | Useful, role-specific | Do if targeting that role family or if target job descriptions ask for it. |
| 2 | Optional | Do only after the 5s and 4s, or if a specific job description asks. |
| 1 | Skip for now | Not relevant to the current target roles. Revisit only if the target changes. |

**Rule:** if time is limited, complete every 5 and 4 first. Use 3s for targeted applications. Skip 1s and 2s unless a job description or a specific gap requires them.

## Operating rules

1. **One primary track until Gate 1 is met.** Do not split attention across all four role families.
2. **Proof over certificates.** Every phase ends with a deployed artifact, measured outcome, and a clear explanation of tradeoffs.
3. **One stack.** Python + FastAPI + one LLM provider + one vector store + one cloud + one eval approach. Do not become a framework collector.
4. **Run one system through the whole ladder.** The same LLM/RAG/agent service becomes the primary portfolio project, the FDE demo, the platform deployment, and the architecture case study.
5. **Apply to primary roles as soon as Gate 1 is met.** Do not wait for Phase 3 or Phase 4.
6. **Filter customer-facing roles for travel.** For FDE and Solutions Engineer roles, ask about travel percentage, onsite expectations, and time zone before investing in interviews.
7. **No time estimates.** Move forward when the gate is demonstrably met, not when a calendar says so.
8. **Courses and blogs over reference docs.** Short courses and official blog posts are the primary learning path. Do not read Python, framework, vector-database, or cloud reference documentation end to end. Use documentation only as a just-in-time lookup when a course or build blocks you.
9. **One or two main courses per chapter.** Not per track. Every chapter names its main course or courses first. Everything else is an additional reference, used only when a main course misses a topic required by that chapter.
10. **State which course teaches which topics.** When a chapter has two courses, the roadmap specifies what to learn first, what to learn second, and whether both courses are required in full or only selected modules.
11. **Coverage over course completion.** Finish a chapter when every 5 and 4 topic is covered by a main course, a gap-filler, or a build artifact. Do not collect courses.

## How to study each chapter

1. Open the chapter’s main course or courses in the stated order.
2. Watch or read only the modules marked **Study**.
3. Skip the modules marked **Skip**, even if they are in the course.
4. Build the chapter’s artifact.
5. Use an additional reference only for a topic in the chapter’s importance table that the main course did not cover.
6. Write a one-page note: what you built, what failed, what you would change.

## What not to study

- No Python documentation, asyncio docs, Pydantic reference docs, or pytest docs.
- No FastAPI reference manual.
- No reading vector-database docs cover to cover.
- No reading cloud provider documentation cover to cover.
- No long books as required reading. Keep books optional.
- No generic “AI for everyone” course.
- No collecting certificates before building the project.
- No framework-hopping: do not learn five agent frameworks or every vector database.
- No pretraining a foundation model from scratch for these roles.

## Chapter course map

| Chapter | Main course 1 | Main course 2 | Sequence and completeness |
|---|---|---|---|
| 1.1 Production API and backend | [Real Python: FastAPI learning path](https://realpython.com/learning-paths/fastapi/) | [KodeKloud: Docker Training Course for the Absolute Beginner](https://kodekloud.com/courses/docker-training-course-for-the-absolute-beginner) | Main 1 first for FastAPI/API. Main 2 second for Docker. Do both; skip Docker Swarm/Kubernetes bonus. |
| 1.2 LLM application fundamentals | [DeepLearning.AI: Building Systems with the ChatGPT API](https://www.deeplearning.ai/courses/chatgpt-building-system) | [OpenAI Academy](https://academy.openai.com/) | Main 1 first for structured LLM app patterns. Main 2 second only for the Build with AI/current API modules. Do not complete all of OpenAI Academy. |
| 1.3 RAG | [DeepLearning.AI: Building and Evaluating Advanced RAG](https://www.deeplearning.ai/courses/building-evaluating-advanced-rag) | [Microsoft Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) | Main 1 first for advanced retrieval/eval. Main 2 second for RAG lifecycle lessons only. Do not complete all 21 lessons. |
| 1.4 Evaluation and observability | [DeepLearning.AI: Evaluating and Debugging Generative AI](https://www.deeplearning.ai/courses/evaluating-debugging-generative-ai) | No second main course | Complete this course first, then use gap-fillers for metrics/tracing topics it misses. |
| 1.5 Agents and guardrails | [Hugging Face Agents Course](https://huggingface.co/learn/agents-course) | [DeepLearning.AI: AI Agents in LangGraph](https://www.deeplearning.ai/courses/ai-agents-in-langgraph) | Main 1 first for agent loop/tools/eval. Main 2 second for graph/state/human-in-loop. Both required; skip deployment extras and Essay Writer if not relevant. |
| 1.6 Deployment, security and reliability | One cloud AI learning path: [Microsoft Learn: Develop generative AI apps in Azure](https://learn.microsoft.com/en-us/training/paths/develop-generative-ai-apps/) or [AWS Skill Builder: Generative AI Learning Plan for Developers](https://skillbuilder.aws/learning-plan/5C9XQBTXBB/generative-ai-learning-plan-for-developers-includes-labs/EGATKJP13J) or [Google Skills: Advanced Generative AI for Developers](https://www.skills.google/paths/183) | [DeepLearning.AI: Red Teaming LLM Applications](https://www.deeplearning.ai/courses/red-teaming-llm-applications) | Cloud path first for deployment/security. Red Teaming second for security concepts. Both; Red Teaming is concept-heavy with no hands-on code examples now, so pair it with OWASP. |
| 1.7 Primary interview preparation | Reuse the 1.3 RAG course | Reuse the 1.5 Agents course | No new course. Revisit only the modules tied to system design, evaluation, and failure debugging. |
| 2.1 Customer discovery and scoping | [PreSales Collective](https://www.presalescollective.com/) | Optional only: [The Mom Test](https://www.momtestbook.com/) | PreSales first for discovery/scoping. The Mom Test is optional, short, and not a course. |
| 2.2 Solution design and demo craft | [PreSales Collective](https://www.presalescollective.com/) | One cloud AI learning path: [Microsoft Learn](https://learn.microsoft.com/en-us/training/paths/develop-generative-ai-apps/), [AWS Skill Builder](https://skillbuilder.aws/learning-plan/5C9XQBTXBB/generative-ai-learning-plan-for-developers-includes-labs/EGATKJP13J), or [Google Skills](https://www.skills.google/paths/183) | PreSales first for discovery/demo/solution scoping. Cloud path second for the build/demo. Both; do not do all three clouds. |
| 2.3 Implementation and handoff | Reuse the 2.2 main courses | No second new course | Reuse the cloud build path and PreSales delivery material; use current job descriptions only for calibration. |
| 3.1 Containers, CI/CD and IaC | [KodeKloud: Docker Training Course for the Absolute Beginner](https://kodekloud.com/courses/docker-training-course-for-the-absolute-beginner) | [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) | Docker first for containers. MLOps Zoomcamp second for deployment/CI-CD/best practices. Both; skip Swarm and cloud setup you do not use. |
| 3.2 Kubernetes and serving | [KodeKloud: Kubernetes for the Absolute Beginners - Hands-on Tutorial](https://kodekloud.com/courses/kubernetes-for-the-absolute-beginners-hands-on-tutorial) | [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) | Kubernetes first for pods/deployments/services/autoscaling. MLOps Zoomcamp second for registry/deployment/rollback. Both; skip CKA and deep networking. |
| 3.3 Observability, reliability and cost | [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) | [Microsoft Learn: Operationalize generative AI applications](https://learn.microsoft.com/en-us/training/paths/operationalize-gen-ai-apps/) | MLOps Zoomcamp first for classic monitoring/CI/testing. GenAIOps second for LLM tracing, evaluation gates, monitoring, and cost. Both required for platform roles. |
| 4.1 Architecture, security and governance | One cloud AI architect/developer path: [Microsoft AI-103 course](https://learn.microsoft.com/en-us/training/courses/ai-103t00) or [AWS Skill Builder](https://skillbuilder.aws/) or [Google Skills: Professional Agentic Architect](https://www.skills.google/paths/4525) | [PreSales Collective](https://www.presalescollective.com/) | Cloud path first for architecture/security. PreSales second for stakeholder/whiteboarding. Both; skip fundamentals and exam cramming. |
| 4.2 Cost, operating model and delivery | Reuse the 4.1 cloud path | Reuse PreSales Collective | No new course. Use the cloud path for TCO/capacity and PreSales for stakeholder/ADR. Certification only if target JDs ask. |

Every additional reference below exists only to cover a topic or subtopic that the chapter’s main courses do not cover.

## Link verification status

Verified on 26 December 2026. The roadmap uses canonical/final URLs where possible:

- **Fixed:** Real Python FastAPI topic page was a 404; replaced with the live [FastAPI learning path](https://realpython.com/learning-paths/fastapi/).
- **Fixed:** KodeKloud Docker and Kubernetes old slugs redirected or 404ed; replaced with the live canonical URLs.
- **Fixed:** DeepLearning.AI `/short-courses/` URLs redirect to `/courses/`; canonical URLs used.
- **Replaced:** DeepLearning.AI Serverless LLM Apps with Amazon Bedrock is retired; replaced with current cloud learning paths. Do not use the retired course.
- **Replaced:** Microsoft AI-102 Azure AI Engineer is retired; replaced with [Azure AI Apps and Agents Developer Associate (AI-103)](https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/).
- **Fixed:** OpenAI Cookbook now redirects to [developers.openai.com/cookbook](https://developers.openai.com/cookbook); Anthropic learn redirects to [Claude Academy](https://academy.claude.com/); Anthropic agent essay moved to [research/building-effective-agents](https://www.anthropic.com/research/building-effective-agents).
- **Fixed:** Google Skills path 118 is now a thin 4-activity beginner path; replaced in the roadmap with deeper Google Skills paths where Google is chosen.
- **Caveat:** PreSales Collective is a community/presales enablement site, not FDE-specific; some programs are paid. Red Teaming course is concept-heavy with no code examples now. O’Reilly links are optional and paywalled. AWS Skill Builder and Anyscale pages are JavaScript-rendered. Microsoft Learn labs may need an Azure subscription.

---

# Phase 0: Positioning and gap audit

**Chapter importance: 5/5.** This determines whether the rest of the roadmap produces interviews or just more learning.

## Do

1. Write three project narratives from your current AI work:
   - Problem, user, and constraint.
   - Architecture, model/API choices, data flow.
   - Measurable result: latency, cost, accuracy, adoption, manual effort removed.
   - Failure mode and what you changed.
2. Create a one-page skills matrix:
   - Strong: Python, APIs, LLM/RAG.
   - Working: backend services, data handling.
   - Missing: evals, agents/MCP, Docker/cloud, CI/CD, observability, solution design.
3. Rewrite your resume headline:
   - **“AI Engineer with 3.5 years building production LLM/RAG systems in Python, backed by backend API development experience.”**
4. Rewrite each AI experience bullet around production outcomes, not tools used.
5. Choose one cloud and one vector store. Prefer the cloud used by the largest number of target jobs in your market.

## Importance table

| Topic | Score | Decision |
|---|---:|---|
| Quantified project stories | 5 | Do first |
| Resume headline and production bullets | 5 | Do first |
| Skills gap map | 5 | Do first |
| One cloud/vector store choice | 4 | Do after the 5s |
| Personal brand/LinkedIn rewrite | 3 | Do if actively applying |
| Broad career-history rewrite | 1 | Skip for now |

## Gate

- Three quantified project stories.
- One-page gap map.
- Updated resume headline and skills section.
- One chosen cloud, one chosen vector store, one chosen LLM API.

## Skip

- Rewriting your whole career history before you have a target.
- Collecting certificates.
- Starting another beginner Python or “intro to AI” course.

---

# Phase 1: Primary track, production AI / LLM engineer

**Goal:** Become a credible Senior AI Engineer / LLM Engineer, not just someone who has used LLM APIs.

**Job-post evidence for Phase 1:** Python 59–73% of postings; LLM/GenAI integration 63–100%; evaluation 37–56% depending on coding method; agents 36–58%; RAG 25–45%; cloud 24–34%; CI/CD 27%; observability/tracing 26%; MCP 20% and rising; SQL/data pipelines 20–21%; TypeScript 15%; fine-tuning 16–26%. Exact counts vary by source and coding method. See skill evidence links at the end.

## 1.1 Production API and backend hardening

**Chapter importance: 5/5.**

**Course sequence:** Main 1 first, Main 2 second. Do both. Do not start Docker until the API service runs locally and has tests.

### Main courses

1. **[Real Python: FastAPI learning path](https://realpython.com/learning-paths/fastapi/)**
   - **Study:** typed endpoints, Pydantic/request validation, dependency injection, project structure, endpoint testing, error handling.
   - **Skip:** reference-manual reading; deployment topics that belong in 1.6.
2. **[KodeKloud: Docker Training Course for the Absolute Beginner](https://kodekloud.com/courses/docker-training-course-for-the-absolute-beginner)**
   - **Study:** images, containers, volumes, environment variables, Dockerfiles, Compose, registries.
   - **Skip:** Swarm, Kubernetes bonus, advanced networking, enterprise registry topics.

### Gap-fillers only if needed

- **[Real Python: Python's asyncio: A Hands-On Walkthrough](https://realpython.com/async-io-python/)**: **Study** async/await, concurrency, timeouts, queues; **Skip** event-loop internals.
- **[Real Python: pytest Tutorial](https://realpython.com/pytest-python-testing/)**: **Study** fixtures, mocking, parametrization, test organization; **Skip** plugin ecosystem.
- **[TestDriven.io: FastAPI tutorials](https://testdriven.io/blog/topics/fastapi/)**: **Study** TDD, project layout, integration tests; **Skip** duplicate intro tutorials.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| Python + FastAPI typed endpoints | 5 | Do first |
| Pydantic/request-response validation | 5 | Do first |
| Unit and integration tests | 4 | Do after 5s |
| Async, streaming, timeouts | 4 | Do after 5s |
| Error handling, retries, rate limiting | 4 | Do after 5s |
| API keys and secrets handling | 4 | Do after 5s |
| Structured logs with request IDs | 4 | Do after 5s |
| Docker images, Compose, containers | 4 | Do after 5s |
| Deep asyncio/event-loop internals | 2 | Optional |
| Microservices and Kubernetes at this stage | 1 | Skip for now |

### Build

Turn one existing LLM/RAG feature into a real service:

- Typed request and response schemas.
- Streaming and non-streaming endpoints.
- Retries, timeouts, rate limiting, and error handling.
- API key management and secrets handling.
- Unit tests and at least one integration test.
- Structured logs with request IDs.

### Skip

- Building a new backend framework from scratch.
- Microservice splitting before you have a working monolith.
- Kubernetes before the service is clean in Docker.

---

## 1.2 LLM application fundamentals

**Chapter importance: 5/5.**

**Course sequence:** Main 1 first for structured LLM app patterns. Main 2 second for current API/agent/evals modules. Do not complete all of OpenAI Academy.

### Main courses

1. **[DeepLearning.AI: Building Systems with the ChatGPT API](https://www.deeplearning.ai/courses/chatgpt-building-system)**
   - **Study:** prompt/context structure, classification, moderation, chain-of-thought, evaluation, tool use, chaining.
   - **Skip:** introductory prompt-writing lessons and basic chatbot setup.
2. **[OpenAI Academy](https://academy.openai.com/)**
   - **Study:** only current Build with AI modules on API usage, structured outputs, tool calling, evals, and agent basics.
   - **Skip:** ChatGPT basics, productivity prompting, business adoption, and product tours.

### Gap-fillers only if needed

- **[Claude Academy](https://academy.claude.com/)**: **Study** Claude API, prompt/context engineering, tool use, and agent patterns only if your stack includes Claude. **Skip** general AI-fluency and product-basics lessons.
- **[OpenAI Cookbook](https://developers.openai.com/cookbook)**: **Study** structured outputs, tool calling, batching, caching, cost/latency patterns; **Skip** unrelated vision, audio, image, and fine-tuning recipes.
- **[Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents)**: **Study** workflow versus agent and routing patterns; **Skip** nothing; short read.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| LLM API/SDK integration | 5 | Do first |
| Prompt/context engineering | 4 | Do after 5s |
| Structured outputs and JSON schema validation | 4 | Do after 5s |
| Tool calling and function schemas | 5 | Do first |
| Token, latency and cost budgets | 4 | Do after 5s |
| Caching, batching, fallback models | 4 | Do after 5s |
| RAG vs fine-tuning vs deterministic logic | 4 | Do after 5s |
| Multimodal features | 2 | Optional |
| Framework-specific shortcuts | 2 | Optional |

### Build

Add to the service:

- Structured outputs.
- Tool/function calling.
- Cost and latency measurements.
- A fallback path when the primary model fails.

### Skip

- “Prompt engineering” as a standalone career target.
- Memorizing prompt tricks without evaluation.
- Fine-tuning before you have a retrieval and evaluation baseline.

---

## 1.3 Retrieval-augmented generation, done properly

**Chapter importance: 5/5.**

**Course sequence:** Main 1 first for advanced retrieval and evaluation. Main 2 second only for RAG lifecycle/basic gaps. Do not complete all 21 Microsoft lessons.

### Main courses

1. **[DeepLearning.AI: Building and Evaluating Advanced RAG](https://www.deeplearning.ai/courses/building-evaluating-advanced-rag)**
   - **Study:** advanced RAG pipeline, RAG triad metrics, sentence-window retrieval, auto-merging retrieval, evaluation and experiment tracking.
   - **Skip:** framework setup for a library you are not using; basic prompt intro.
2. **[Microsoft Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners)**
   - **Study:** the RAG lessons, vector database lesson, and RAG application lifecycle lessons only.
   - **Skip:** setup, basic LLM lessons, vision/audio, and unrelated app lessons.

### Gap-fillers only if needed

- **[Pinecone Learn](https://www.pinecone.io/learn/)**: **Study** vector search, embeddings, metadata filters, hybrid search; **Skip** vendor comparisons.
- **[LlamaIndex blog](https://www.llamaindex.ai/blog)**: **Study** ingestion/indexing/retrieval if using LlamaIndex; **Skip** framework posts not matching your stack.
- **[Qdrant blog](https://qdrant.tech/blog/)**: **Study** filtering, payload design, hybrid retrieval if using Qdrant; **Skip** product announcements.
- **[OpenAI Cookbook](https://developers.openai.com/cookbook)**: **Study** RAG recipes and evaluation examples; **Skip** unrelated recipes.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| RAG architecture and pipeline | 5 | Do first |
| Embeddings, hybrid search, vector DB | 5 | Do first |
| Citation and source attribution | 5 | Do first |
| Chunking and document structure | 4 | Do after 5s |
| Reranking and context compression | 4 | Do after 5s |
| Metadata filters and permissions | 4 | Do after 5s |
| Stale/conflicting data handling | 4 | Do after 5s |
| Retrieval failure analysis | 4 | Do after 5s |
| Vector DB internals/benchmarking | 2 | Optional |
| Building your own embedding model | 1 | Skip |

### Build

A RAG service with:

- Hybrid retrieval and reranking.
- Inline citations.
- A small golden question set.
- Metrics for retrieval hit rate, answer groundedness, refusal behavior, latency, and cost.
- A clear failure report showing where retrieval failed and how you fixed it.

### Skip

- Tutorial RAG that only says “chat with your PDF.”
- Vector database comparison shopping.
- Building your own embedding model.

---

## 1.4 Evaluation and observability

**Chapter importance: 5/5. This is the highest-leverage differentiator in the job-post data.**

**Course sequence:** One main course only. Use gap-fillers for missing metrics, tracing, and LLM-as-judge calibration.

### Main course

1. **[DeepLearning.AI: Evaluating and Debugging Generative AI](https://www.deeplearning.ai/courses/evaluating-debugging-generative-ai)**
   - **Study:** evaluation datasets, tracing, debugging, regression checks, experiment tracking, LLM evaluation.
   - **Skip:** platform-specific UI walkthroughs for a tool you are not using.

### Gap-fillers only if needed

- **[LangChain blog](https://blog.langchain.dev/)**: **Study** evaluation and tracing posts if your build uses LangChain/LangSmith; **Skip** framework release posts.
- **[Arize blog](https://arize.com/blog/)**: **Study** online monitoring, drift, and LLM observability; **Skip** unrelated ML monitoring content.
- **[Confident AI blog](https://www.confident-ai.com/blog)**: **Study** LLM-as-judge, rubric design, regression testing; **Skip** vendor comparisons.
- **[DeepLearning.AI: Red Teaming LLM Applications](https://www.deeplearning.ai/courses/red-teaming-llm-applications)**: **Study** failure and guardrail-testing sections; **Skip** advanced automation and expect concepts rather than code examples.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| Error analysis and evaluation design | 5 | Do first |
| Golden datasets and edge-case suites | 5 | Do first |
| Evaluation regression gates in CI | 5 | Do first |
| Retrieval vs generation metrics | 5 | Do first |
| LLM-as-judge and judge calibration | 4 | Do after 5s |
| Human review and SME review | 4 | Do after 5s |
| Trace inspection for multi-step flows | 4 | Do after 5s |
| Online monitoring: quality, latency, cost | 4 | Do after 5s |
| Statistical significance and confidence intervals | 3 | Do if targeting senior roles |
| One single “accuracy” number | 1 | Skip |

### Build

Add an evaluation gate to the RAG service:

- A baseline score before changes.
- A regression test that fails when quality drops.
- A dashboard or report with quality, latency, and cost.
- At least five documented failure cases and fixes.

### Skip

- Chasing a single “accuracy” number.
- Adding an eval framework without a real test set.
- Using an LLM judge without calibrating it against human labels.

---

## 1.5 Agents, workflows, and guardrails

**Chapter importance: 5/5.**

**Course sequence:** Main 1 first for the agent loop, tools, evaluation, and project. Main 2 second for state/graph/human-in-loop. Both required. Skip deployment extras and the Essay Writer project if not relevant.

### Main courses

1. **[Hugging Face Agents Course](https://huggingface.co/learn/agents-course)**
   - **Study:** Units 0–4: agent fundamentals, frameworks overview, tool use, use cases, evaluation, observability, and final assignment.
   - **Skip:** framework-specific deep dives that do not match your stack; generic LLM basics.
2. **[DeepLearning.AI: AI Agents in LangGraph](https://www.deeplearning.ai/courses/ai-agents-in-langgraph)**
   - **Study:** agent from scratch, LangGraph components, agentic search tools, persistence/streaming, human-in-the-loop, routing/state.
   - **Skip:** deployment extras if not using LangGraph in production; optional Essay Writer project if time-constrained.

### Gap-fillers only if needed

- **[Anthropic: Building effective agents](https://www.anthropic.com/research/building-effective-agents)**: **Study** workflow vs agent, orchestrator patterns, guardrails; **Skip** nothing; short read.
- **[OpenAI: A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)**: **Study** tool design, guardrails, and agent evaluation; **Skip** basic product examples; note model examples are dated.
- **[Microsoft AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners)**: **Study** agentic RAG, tool use, multi-agent, MCP/agent protocols, production/security lessons only if missing; **Skip** setup and Azure-specific labs if not using Azure.
- **[LangChain Academy](https://academy.langchain.com/)**: **Study** Introduction to LangGraph only if you need more practice; **Skip** deployment/platform extras.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| Agent fundamentals and workflow vs agent | 5 | Do first |
| Tool design, schemas, retries, idempotency | 5 | Do first |
| Guardrails, permissions, prompt injection boundaries | 5 | Do first |
| Agent evaluation and trajectory evaluation | 5 | Do first |
| State, memory, human approval points | 4 | Do after 5s |
| Routing, planner/executor, multi-step workflows | 4 | Do after 5s |
| MCP, sub-agents, agent skills | 4 | Do after 5s; fast-rising requirement |
| Step limits, handoff, sandboxing | 4 | Do after 5s |
| Multi-agent orchestration | 3 | Do after single-agent works |
| Cost and latency limits | 4 | Do after 5s |
| Autonomous demos with no guardrails | 1 | Skip |

### Build

A tool-using agent with:

- Three real tools, one of which writes or changes state.
- Explicit approval for dangerous actions.
- Retry and failure handling.
- An evaluation set covering tool selection and task success.
- Logs and traces that explain every step.
- A documented list of what the agent must never do.

### Skip

- “Autonomous agent” demos with no guardrails.
- Multi-agent orchestration before a single agent works.
- Agent frameworks that hide tool calls and state from you.

---

## 1.6 Deployment, security, and reliability

**Chapter importance: 5/5.**

**Course sequence:** Main 1 first for deployment and cloud security basics. Main 2 second for security concepts. Both required. Choose one cloud path only.

### Main courses

1. **Choose one cloud learning path only:**
   - **[Microsoft Learn: Develop generative AI apps in Azure](https://learn.microsoft.com/en-us/training/paths/develop-generative-ai-apps/)** — recommended default; 6 modules; free.
   - **[AWS Skill Builder: Generative AI Learning Plan for Developers](https://skillbuilder.aws/learning-plan/5C9XQBTXBB/generative-ai-learning-plan-for-developers-includes-labs/EGATKJP13J)** — free; page is JavaScript-rendered.
   - **[Google Skills: Advanced Generative AI for Developers](https://www.skills.google/paths/183)** — free content, labs need credits.
   - **Study:** deployment, managed model APIs, RAG, tools/MCP, environment configuration, secrets, access control, monitoring, and cost basics.
   - **Skip:** cloud fundamentals, every other cloud, and certification exam cramming.
2. **[DeepLearning.AI: Red Teaming LLM Applications](https://www.deeplearning.ai/courses/red-teaming-llm-applications)**
   - **Study:** LLM vulnerabilities, prompt injection, jailbreaks, data leakage, guardrail testing, full red-team assessment.
   - **Skip:** advanced automation unless target job descriptions ask; course is concept-heavy and currently has no code examples.

### Gap-fillers only if needed

- **[OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)**: **Study** prompt injection, insecure output handling, sensitive information disclosure, supply chain, excessive agency, vector/embedding weaknesses; **Skip** non-LLM items.
- **[Microsoft Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners)**: **Study** responsible-AI and safety lessons if the cloud path misses them; **Skip** all other lessons.
- **[AWS Machine Learning Blog](https://aws.amazon.com/blogs/machine-learning/)**, **[Azure Blog](https://azure.microsoft.com/en-us/blog/)**, **[Google Cloud Blog](https://cloud.google.com/blog)**: **Study** one post on secrets, logging, or cost if a main course misses it; **Skip** unrelated launches.
- **[Claude Academy](https://academy.claude.com/)**: **Study** only deployment/safety modules relevant to Claude if using Claude; **Skip** general AI-fluency content.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| Cloud deployment and managed model APIs | 4 | Do after 5s |
| Secrets and API-key management | 5 | Do first |
| IAM, RBAC, SSO/OIDC, audit trails | 4 | Do after 5s; 5 for FDE/architect |
| PII handling, log redaction, retention | 5 | Do first |
| Prompt injection and indirect injection | 5 | Do first |
| Rate limiting, quotas, abuse controls | 4 | Do after 5s |
| Cost controls, model fallback, routing | 4 | Do after 5s |
| Rollback and incident response | 4 | Do after 5s |
| Data residency and tenant isolation | 3 | Do if enterprise/regulated roles |
| Air-gapped/sovereign deployment | 2 | Optional; only public sector/regulated |
| Multi-cloud architecture at this stage | 1 | Skip |

### Build

Deploy the service:

- Containerized and running in one cloud.
- Environment-based configuration.
- Health checks, structured logs, and basic alerts.
- A written threat model and a cost estimate.
- A rollback plan.
- A simple IAM/RBAC and audit-log plan.

### Skip

- Multi-cloud architecture at this stage.
- Kubernetes if a managed container service is enough.
- Security as a final checklist after launch.

---

## 1.7 Primary interview preparation

**Chapter importance: 5/5.**

**Course sequence:** No new course. Revisit the 1.3 RAG and 1.5 Agents main courses for the topics below; use your own project artifacts and mock interviews.

### Reuse

1. **[Building and Evaluating Advanced RAG](https://www.deeplearning.ai/courses/building-evaluating-advanced-rag)** — revisit RAG design, evaluation, and failure analysis.
2. **[Hugging Face Agents Course](https://huggingface.co/learn/agents-course)** — revisit tool design, guardrails, and agent evaluation.

### Gap-fillers only if needed

- **Your own projects:** architecture diagrams, traces, eval reports, and failure notes.
- **Optional:** [AI Engineering by Chip Huyen](https://www.oreilly.com/library/view/ai-engineering/9781098166298/) — **Study** evaluation, deployment, architecture, and inference optimization chapters only; **Skip** cover-to-cover reading. O’Reilly subscription required.
- **Mock interviews:** two system-design rounds and two failure-debugging rounds.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| LLM system design under trade-off questioning | 5 | Do first |
| Failure debugging and error analysis | 5 | Do first |
| RAG vs fine-tuning vs classifier | 4 | Do after 5s |
| Agent safety and guardrails | 5 | Do first |
| Cost and latency at scale | 4 | Do after 5s |
| Prompt injection through retrieved docs | 5 | Do first |
| Logging/redaction design | 4 | Do after 5s |
| When not to use an LLM | 4 | Do after 5s |
| Coding puzzles/LeetCode-only prep | 2 | Optional; do not over-index |

### Prepare these interview topics

- Design a RAG system for an enterprise with permissions and citations.
- Debug a drop in answer quality after a model upgrade.
- Choose between RAG, fine-tuning, and a classifier.
- Design an agent that can take actions safely.
- Estimate cost and latency for 1 million requests.
- Handle prompt injection through retrieved documents.
- Decide what to log and what to redact.
- Explain when not to use an LLM.

### Gate 1: primary track ready

Do not move to Phase 2 until you have:

- A deployed, containerized LLM/RAG service with citations.
- An agent workflow with tools, guardrails, and evaluation.
- A golden evaluation suite and regression gate.
- Traces or logs for quality, latency, and cost.
- A security threat model, IAM/audit plan, and cost estimate.
- Three quantified resume bullets and a 10-minute architecture walkthrough.
- At least two mock interviews covering system design and failure debugging.

**Primary job search can start here.** Target: Senior AI Engineer, AI Engineer, LLM Engineer, Generative AI Engineer, AI Software Engineer, Applied AI Engineer.

---

# Phase 2: Secondary track, Forward Deployed Engineer / AI Solutions Engineer

**Goal:** Add customer-facing delivery evidence without becoming a salesperson. Because you want limited travel, target remote or hybrid roles with low travel, or AI Solutions Engineer roles that are delivery-focused rather than onsite-heavy.

**Job-post evidence for Phase 2:** Customer-facing communication 47%; discovery/scoping 70%+; compliance/GRC 48%; OAuth/SSO 43%; REST APIs 39%; pre-sales 38%; technical writing 32%; travel stated in 36% of postings. Source: FDE skills analyses cited at the end.

## 2.1 Customer discovery and scoping

**Chapter importance: 4/5 overall, 5/5 if targeting FDE.**

**Course sequence:** One main course. The Mom Test is optional and is a short book, not a course.

### Main course

1. **[PreSales Collective](https://www.presalescollective.com/)**
   - **Study:** technical discovery, demo structure, solution scoping, stakeholder communication, proof-of-concept design.
   - **Skip:** sales career, quota, and commission content. Note: some enablement programs are paid.

### Gap-filler only if needed

- **[The Mom Test](https://www.momtestbook.com/)** (book landing page; optional): **Study** discovery questions that uncover workflow, cost, and decision criteria; **Skip** if you only want courses.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| Customer discovery and communication | 5 | Do first |
| Problem decomposition and scoping | 5 | Do first |
| Success metrics before proposal | 5 | Do first |
| Qualification and go/no-go feasibility | 4 | Do after 5s |
| SOW/technical writing input | 4 | Do after 5s |
| Stakeholder mapping | 4 | Do after 5s |
| Generic sales scripts | 1 | Skip |

### Build

Write three solution briefs:

1. A support team that wants an LLM assistant over internal docs.
2. A sales team that wants an AI assistant with CRM write access.
3. A risk team that wants document review with citations and audit logs.

Each brief: problem, users, workflow, architecture, risks, success metrics, next step.

### Skip

- Learning generic sales scripts.
- Pitching a model before understanding the workflow.
- Promising production timelines before a data and security review.

---

## 2.2 Solution design and demo craft

**Chapter importance: 4/5 overall, 5/5 if targeting FDE/AI Solutions Engineer.**

**Course sequence:** PreSales Collective first for solution design/demo structure. Cloud learning path second for the working demo. Do both; choose one cloud only.

### Main courses

1. **[PreSales Collective](https://www.presalescollective.com/)**
   - **Study:** demo structure, solution scoping, stakeholder communication, architecture-review presentation.
   - **Skip:** sales career/quota content.
2. **One cloud AI learning path** — use the same cloud chosen in 1.6:
   - [Microsoft Learn: Develop generative AI apps in Azure](https://learn.microsoft.com/en-us/training/paths/develop-generative-ai-apps/)
   - [AWS Skill Builder: Generative AI Learning Plan for Developers](https://skillbuilder.aws/learning-plan/5C9XQBTXBB/generative-ai-learning-plan-for-developers-includes-labs/EGATKJP13J)
   - [Google Skills: Advanced Generative AI for Developers](https://www.skills.google/paths/183)
   - **Study:** end-to-end LLM app flow, RAG, tools/function calling, managed deployment, security basics, cost awareness.
   - **Skip:** provider basics, every other cloud, and exam cramming.

### Gap-fillers only if needed

- **[OpenAI Cookbook](https://developers.openai.com/cookbook)**: **Study** RAG/agent recipes you want to turn into a demo; **Skip** unrelated multimodal/fine-tuning recipes.
- **[AWS Architecture Blog](https://aws.amazon.com/blogs/architecture/)**, **[AWS Machine Learning Blog](https://aws.amazon.com/blogs/machine-learning/)**, **[Azure Blog](https://azure.microsoft.com/en-us/blog/)**, **[Google Cloud Blog](https://cloud.google.com/blog)**: **Study** one post each on RAG, agent, batch AI, and enterprise integration; **Skip** unrelated launches.
- **[OpenAI Academy](https://academy.openai.com/)**: **Study** current demo/solution-pattern modules if the main courses miss a customer-story example; **Skip** general productivity content.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| Demo storytelling and live prototype | 5 | Do first |
| Solution scoping and success metrics | 5 | Do first |
| Enterprise integration: REST, webhooks, queues | 5 | Do first |
| Identity plumbing: OAuth/SSO, SCIM/LDAP/AD | 5 | Do first |
| Compliance and security reviews | 5 | Do first |
| Qualification/go-no-go | 4 | Do after 5s |
| Solution architecture and reference patterns | 4 | Do after 5s |
| Cost drivers and simple TCO | 4 | Do after 5s |
| Data residency/privacy/retention | 4 | Do after 5s |
| Vertical domain compliance (HIPAA/financial) | 4 | Do after 5s if targeting that vertical |
| Build vs buy/model-provider tradeoffs | 4 | Do after 5s |
| Travel-heavy onsite delivery | 1 | Skip given your constraint |

### Learn

- Reference architecture for RAG, agents, and batch AI.
- Integration patterns: APIs, queues, webhooks, SSO, audit logs.
- Build versus buy and model-provider tradeoffs.
- Data residency, privacy, retention, and access control.
- Cost drivers and a simple total-cost model.
- Demo storytelling: problem, before state, demo, result, next step.

### Build

Turn your Phase 1 service into a **solution demo**:

- A 10-minute recorded walkthrough.
- One architecture diagram.
- One security and data-flow diagram.
- A one-page solution brief.
- A clear “what I would do next” section.
- A list of assumptions and open questions.

### Skip

- Building a separate demo from scratch.
- Memorizing product features for one vendor.
- Slide-only architecture work.

---

## 2.3 Implementation and handoff

**Chapter importance: 4/5 overall, 5/5 if targeting FDE/AI Solutions Engineer.**

**Course sequence:** Reuse the 2.2 main courses; no new course. Use current job descriptions only to calibrate scope and travel.

### Main courses: reuse

1. **Reuse the cloud learning path from 2.2** — **Study** deployment, integration, environment configuration, security, cost; **Skip** basics already completed.
2. **Reuse PreSales Collective** — **Study** implementation scoping, stakeholder updates, handoff communication; **Skip** sales career content.

### Gap-fillers only if needed

- **[Forward Deployed Engineer search](https://www.simplyhired.com/search?q=%22Forward+Deployed+Engineer%22&l=United+States&t=30)**, **[AI Solutions Engineer search](https://www.simplyhired.com/search?q=%22AI+Solutions+Engineer%22&l=United+States&t=30)**: **Study** current descriptions for customer-facing percentage, travel percentage, onsite expectations, time zone, pre-sales vs post-sales scope, enterprise IT systems, and vertical experience; **Skip** travel-heavy roles.
- **Cloud implementation blogs:** **Study** one post on rollout, monitoring, or handoff if missing; **Skip** unrelated posts.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| Discovery to PoC to production | 5 | Do first |
| Integration testing with customer systems | 4 | Do after 5s |
| Acceptance criteria and success metrics | 4 | Do after 5s |
| Runbooks, handoff docs, enablement | 4 | Do after 5s |
| Post-sale expansion and account context | 3 | Do if targeting FDE |
| Escalation and change management | 3 | Do after 5s |
| Customer CI/CD and release coordination | 3 | Do if enterprise role asks |
| Building a new demo | 1 | Skip |

### Build

Add a **delivery packet** to the demo:

- Implementation plan.
- Data and security checklist.
- Rollout and rollback plan.
- Monitoring and support plan.
- Customer-facing handoff document.

### Gate 2: secondary track ready

- Solution demo, architecture diagram, and solution brief complete.
- Delivery packet complete.
- Three discovery-to-solution stories with measurable outcomes.
- Clear travel filter: target remote/hybrid roles, ask travel percentage early, and skip roles with heavy onsite expectations.
- One mock discovery call and one mock solution review completed.

**Then add FDE and AI Solutions Engineer applications to the search mix.**

---

# Phase 3: AI Platform Engineer / MLOps / AI Infrastructure

**Goal:** Learn to operate the Phase 1 system, not just ship it. This is a fallback and a salary-expansion path, not the default next move.

**Job-post evidence for Phase 3:** Kubernetes/containers 41%; CI/CD 40%; Docker 27%; cloud/IaC 44% AWS/17% Terraform; serving/inference 89% of 57 AI-infra JDs; GPU/accelerator orchestration 74%; orchestration/pipelines 74%; platform development 75%; observability 49%; LLMOps/evals 39%. RAG is 80% of AI Platform Engineer JDs but only 4% of AI Infrastructure JDs.

## 3.1 Containers, CI/CD, and infrastructure as code

**Chapter importance: 4/5 for platform track.**

**Course sequence:** Docker course first for containers. MLOps Zoomcamp second for deployment/CI/CD/best practices. Both; skip Swarm and provider setup you do not use.

### Main courses

1. **[KodeKloud: Docker Training Course for the Absolute Beginner](https://kodekloud.com/courses/docker-training-course-for-the-absolute-beginner)**
   - **Study:** images, containers, volumes, environment variables, Dockerfiles, Compose, registries.
   - **Skip:** Swarm, Kubernetes bonus, advanced networking, enterprise registry topics.
2. **[MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp)**
   - **Study:** intro, deployment, CI/CD-related lessons, best practices, final project.
   - **Skip:** deep experiment-tracking setup if already using MLflow; cloud setup for a provider you are not targeting. Note: self-paced only; live cohort certificate not available in 2026.

### Gap-fillers only if needed

- **[Docker blog](https://www.docker.com/blog/)**: **Study** one beginner-to-intermediate post on multi-stage builds or Compose if missing; **Skip** AI-agent/product news.
- **[HashiCorp blog](https://www.hashicorp.com/en/blog)**: **Study** Terraform basics articles if the course does not cover IaC; **Skip** enterprise platform content.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| Docker images, containers, Compose | 5 | Do first |
| CI/CD pipelines | 5 | Do first |
| Infrastructure as code / Terraform basics | 4 | Do after 5s |
| Container registry and image hygiene | 3 | Do after 5s |
| Reproducible environment configuration | 4 | Do after 5s |
| Swarm and deep container networking | 1 | Skip |

## 3.2 Kubernetes and model serving

**Chapter importance: 4/5 for platform track.**

**Course sequence:** Kubernetes course first for cluster fundamentals. MLOps Zoomcamp second for deployment/registry/rollback. Both; skip CKA and deep networking.

### Main courses

1. **[KodeKloud: Kubernetes for the Absolute Beginners - Hands-on Tutorial](https://kodekloud.com/courses/kubernetes-for-the-absolute-beginners-hands-on-tutorial)**
   - **Study:** pods, YAML, ReplicaSets, deployments, services, config maps, secrets, ingress, autoscaling, GKE/EKS/AKS overview.
   - **Skip:** CKA exam prep, kubeadm deep dive, advanced networking.
2. **[MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp)**
   - **Study:** model deployment, model registry/versioning, rollout/rollback lessons.
   - **Skip:** tracking modules you already know; cloud setup you are not using.

### Gap-fillers only if needed

- **[vLLM blog](https://vllm.ai/blog)**: **Study** serving, batching, KV cache, throughput posts if target roles mention inference serving; **Skip** research release notes.
- **[Anyscale blog](https://www.anyscale.com/blog)**: **Study** Ray Serve scaling/serving patterns if you need an alternative serving model; **Skip** unrelated platform posts.
- **[MLflow blog](https://mlflow.org/blog/)**: **Study** model registry/versioning/tracing posts if missing; **Skip** release notes.
- **[Kubernetes blog](https://kubernetes.io/blog/)**: **Study** autoscaling/deployment posts for missing topics; **Skip** community news.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| Kubernetes pods, deployments, services, ingress | 5 | Do first |
| Model serving and inference engineering | 5 | Do first for platform/infra |
| Model registry and versioning | 4 | Do after 5s |
| Batching, KV cache, quantization | 4 | Do after 5s |
| GPU/accelerator scheduling | 4 | Do after 5s |
| Autoscaling and rollout/rollback | 4 | Do after 5s |
| Multi-region serving | 3 | Do if target role asks |
| CKA exam and deep cluster administration | 2 | Optional |

## 3.3 Observability, reliability, and cost

**Chapter importance: 4/5 for platform track.**

**Course sequence:** MLOps Zoomcamp first for classic monitoring/reliability/testing. Microsoft Learn GenAIOps second for LLM tracing, evaluation gates, monitoring, and cost. Both required for platform roles.

### Main courses

1. **[MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp)**
   - **Study:** monitoring, best practices, testing, CI/CD, final project.
   - **Skip:** modules already completed in 3.1/3.2.
2. **[Microsoft Learn: Operationalize generative AI applications](https://learn.microsoft.com/en-us/training/paths/operationalize-gen-ai-apps/)**
   - **Study:** GenAIOps planning, prompt versioning, evaluation/optimization, automated evaluations and GitHub Actions, monitoring latency/tokens/cost, tracing with OpenTelemetry.
   - **Skip:** Azure-specific setup you cannot run; use the patterns even if your cloud differs.

### Gap-fillers only if needed

- **[Made With ML](https://madewithml.com/)**: **Study** testing/deployment/production lessons if MLOps Zoomcamp moves too quickly; **Skip** basic ML theory.
- **[Grafana blog](https://grafana.com/blog/)**: **Study** metrics, dashboards, alerting, OTel posts; **Skip** product announcements.
- **[Apache Airflow blog](https://airflow.apache.org/blog/)**: **Study** pipeline orchestration patterns if needed; **Skip** release notes.
- **[MLflow blog](https://mlflow.org/blog/)**: **Study** tracking/registry/tracing posts if missing; **Skip** unrelated posts.
- **[Microsoft Learn: Operationalize machine learning models](https://learn.microsoft.com/en-us/training/paths/build-first-machine-operations-workflow/)**: **Study** deploy/monitor/rollback modules if you need classic ML MLOps; **Skip** if GenAIOps covers your target.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| Metrics, logs, traces, alerting | 5 | Do first |
| SLOs, p95/p99, incident response, postmortems | 4 | Do after 5s |
| Eval gates in CI | 5 | Do first |
| LLM tracing and token/cost monitoring | 5 | Do first |
| Data/eval pipelines (Airflow) | 4 | Do after 5s |
| Reliability: timeouts, queues, backpressure | 4 | Do after 5s |
| Cost/GPU FinOps and capacity | 5 | Do first for platform roles |
| Load testing, failure injection, rollback | 4 | Do after 5s |
| Advanced GPU cluster tuning | 2 | Optional |

## Build

Take the Phase 1 RAG/agent service and make it operable:

- Container image and CI pipeline.
- Kubernetes or managed container deployment.
- Autoscaling and load test.
- Metrics dashboard and alerts.
- Model/prompt registry and versioning.
- Rollback procedure.
- A cost-per-request and capacity estimate.
- A written postmortem for one simulated incident.

## Gate 3

- Load test completed with a documented bottleneck.
- Failure injection or rollback tested.
- Dashboard shows quality, latency, cost, and error rate.
- Runbook and postmortem written.
- You can explain why a managed service is or is not enough.

**Only after this gate should you apply broadly to AI Platform Engineer, MLOps Engineer, or AI Infrastructure Engineer roles.**

## Skip

- Kubernetes before Docker and CI/CD.
- Building a GPU cluster at home.
- Learning every serving framework.
- Platform work without a real workload to operate.

---

# Phase 4: AI Solutions Architect / AI Architect

**Goal:** Move from implementation to enterprise design. This is a later-stage path. Do not make it your primary job search until you have architecture, security, cost, and stakeholder evidence.

**Job-post evidence for Phase 4:** Customer-facing/pre-sales technical experience 51/55 IC listings; LLM/GenAI architecture 51/55; executive communication 46/55; cloud architecture 43/55; evaluation and success metrics 38/55; Python prototyping 44/55; certifications/PhD 0/55; median minimum experience 8+ years. Naming tip: OpenAI and Anthropic often use “Applied AI Architect,” not “Solutions Architect.”

## 4.1 Architecture, security, and governance

**Chapter importance: 4/5 for architect track.**

**Course sequence:** Cloud learning path first for architecture/security. PreSales Collective second for stakeholder/whiteboarding. Both; skip cloud fundamentals and exam cramming.

### Main courses

1. **One cloud AI architect/developer learning path only**
   - **[Microsoft Learn: AI-103 course](https://learn.microsoft.com/en-us/training/courses/ai-103t00)** — current replacement for retired AI-102; training paths are free; exam optional/paid.
   - **[AWS Skill Builder](https://skillbuilder.aws/)** — free AI/generative AI learning plans.
   - **[Google Skills: Professional Agentic Architect](https://www.skills.google/paths/4525)** — 21-activity path; free content, labs need credits.
   - **Study:** architecture patterns, identity/access, RAG/agents, monitoring, security, cost, agent deployment.
   - **Skip:** cloud fundamentals, unrelated services, exam cramming.
2. **[PreSales Collective](https://www.presalescollective.com/)**
   - **Study:** technical discovery, whiteboarding, solution scoping, stakeholder communication, architecture-review presentation.
   - **Skip:** sales career/quota content.

### Gap-fillers only if needed

- **[AWS Architecture Blog](https://aws.amazon.com/blogs/architecture/)**, **[AWS Machine Learning Blog](https://aws.amazon.com/blogs/machine-learning/)**, **[Azure Blog](https://azure.microsoft.com/en-us/blog/)**, **[Google Cloud Blog](https://cloud.google.com/blog)**: **Study** one post each on enterprise RAG, multi-tenant design, security, and cost; **Skip** unrelated launches.
- **[OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)**: **Study** prompt injection, insecure output handling, sensitive information disclosure, supply chain, excessive agency, vector/embedding weaknesses; **Skip** non-LLM items.
- **[NIST AI RMF 1.0 PDF](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf)** (optional): **Study** governance/risk controls only if target JDs mention AI governance; **Skip** if not. The NIST hub page is flaky and now titled SI RMF, so use the stable PDF.
- **[DeepLearning.AI short courses](https://www.deeplearning.ai/courses)**: **Study** only a red-teaming, agent, or RAG course that fills a specific gap; **Skip** repeats.
- **Optional:** [AI Engineering by Chip Huyen](https://www.oreilly.com/library/view/ai-engineering/9781098166298/): **Study** architecture, evaluation, and deployment chapters only; **Skip** cover-to-cover reading. O’Reilly subscription required.

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| LLM/GenAI architecture and reference architectures | 5 | Do first |
| Customer-facing/pre-sales technical work | 5 | Do first |
| Cloud architecture (one cloud deep) | 5 | Do first |
| Security/GRC, IAM/RBAC, SSO/OIDC/SCIM | 5 | Do first |
| Evaluation methodology and success metrics | 5 | Do first |
| Executive communication and workshops | 5 | Do first |
| Discovery → qualification → go/no-go | 5 | Do first |
| SOW/reference architecture/discovery templates | 5 | Do first |
| RAG and agents in enterprise architecture | 4 | Do after 5s |
| Python prototyping | 4 | Do after 5s |
| Vertical domain compliance (HIPAA, financial, model risk) | 4 | Do after 5s if targeting that vertical |
| Certifications and PhD | 2 | Optional; 0 of 55 IC listings required them |

## 4.2 Cost, operating model, and delivery

**Chapter importance: 4/5 for architect track.**

**Course sequence:** Reuse the 4.1 cloud path and PreSales Collective. No new course. Add a certification only if target job descriptions ask for it.

### Main courses: reuse

1. **Reuse the 4.1 cloud learning path** — **Study:** cost, capacity, security, operating-model, monitoring modules; **Skip** fundamentals and exam cramming.
2. **Reuse PreSales Collective** — **Study:** stakeholder communication, architecture review, delivery scope; **Skip** sales career content.

### Gap-fillers only if needed

- **Architecture blogs:** **Study** one post on total cost of ownership or multi-tenant operations if missing; **Skip** unrelated posts.
- **[NIST AI RMF 1.0 PDF](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf)** (optional): **Study** governance sections relevant to the target role; **Skip** if not required.
- **Official certification pages (optional, at most one):**
  - [Microsoft: Azure AI Apps and Agents Developer Associate (AI-103)](https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/)
  - [AWS Certified AI Practitioner](https://aws.amazon.com/certification/certified-ai-practitioner/)
  - [AWS Certified Solutions Architect - Associate](https://aws.amazon.com/certification/certified-solutions-architect-associate/)
  - [Google Cloud Professional ML Engineer](https://cloud.google.com/learn/certification/machine-learning-engineer)

### Topic importance

| Topic or subtopic | Score | Decision |
|---|---:|---|
| TCO and capacity planning | 5 | Do first |
| Operating model, monitoring, support | 4 | Do after 5s |
| Build vs buy and integration | 4 | Do after 5s |
| Rollout, migration, rollback | 4 | Do after 5s |
| Architecture decision records and stakeholder communication | 5 | Do first |
| Post-sale expansion and delivery scope | 3 | Do if target role asks |
| Multiple certifications | 1 | Skip; one at most, only if JDs ask |

## Build

Create one enterprise reference architecture case study:

- Business problem and success metrics.
- Current state and constraints.
- Target architecture with data flow.
- Security and compliance controls.
- Cost model and capacity estimate.
- Rollout, migration, and rollback plan.
- Monitoring and operating model.
- A 15-minute architecture review presentation.
- A written list of tradeoffs and rejected alternatives.

## Gate 4

- Reference architecture case study complete.
- Security, cost, and operating model documented.
- One certification or equivalent assessed knowledge, if your target market values it.
- You can lead an architecture review and defend tradeoffs.
- You have a delivery story from Phase 2 and an operations story from Phase 3.

**Then target AI Solutions Architect, AI Architect, or Applied AI Architect roles.** Until then, use “Senior AI Engineer” as the primary title, not “Architect.”

## Skip

- Collecting multiple cloud certifications.
- “Architecture” slides with no deployed system behind them.
- Enterprise architecture roles that require people management if you want to stay hands-on.

---

# Master skip list

Do not spend time on these before Gates 1 and 2 are complete:

- AI Trainer, Data Annotator, or AI Evaluator roles.
- Prompt Engineer as a standalone target.
- Data Scientist or Data Engineer as a primary career pivot.
- AI Research Scientist, reinforcement learning research, or PhD preparation.
- AI Product Manager.
- Standalone “AI Consultant” titles.
- Travel-heavy or onsite-heavy FDE and Solutions roles.
- Generic “AI for everyone” courses.
- Certificates before projects.
- Learning multiple vector databases, agent frameworks, or clouds at once.
- Pretraining a foundation model from scratch.
- Toy chatbots without retrieval, evaluation, security, or deployment.
- LeetCode-only interview preparation.
- Rebuilding basics you already know instead of hardening production skills.
- Reading Python, FastAPI, Pydantic, vector-database, cloud, or framework reference docs end to end.
- Turning learning into a course-collection habit instead of shipping projects.

# Master go-through list

## Primary

- Python, FastAPI, Pydantic, async, testing.
- LLM APIs, structured outputs, tool calling.
- RAG, hybrid retrieval, reranking, citations.
- Evaluation, regression tests, traces, cost/latency.
- Agents, MCP, guardrails, human approval, agent evaluation.
- OWASP LLM Top 10, IAM/RBAC, audit trails.
- One cloud deployment.
- LLM system design and failure debugging.

## Secondary

- Customer discovery and scoping.
- Demo storytelling.
- Solution briefs and architecture diagrams.
- Enterprise integration: REST, webhooks, OAuth/SSO, SCIM/LDAP/AD.
- Compliance/security reviews, qualification/go-no-go, SOW input.
- Low-travel, remote/hybrid role filtering.

## Third

- Docker, CI/CD, Kubernetes or managed containers.
- Terraform, observability, load testing.
- Serving/inference engineering, batching, KV cache, quantization.
- GPU scheduling, LLMOps, eval gates in CI.
- Cost/GPU FinOps, capacity, reliability, postmortems.

## Fourth

- LLM/GenAI architecture and reference architectures.
- Executive communication and architecture review.
- Security, governance, TCO, capacity.
- One certification, if market-relevant.
- Stakeholder communication and architecture decision records.

---

# Job-search execution

## Title list

**Primary:** Senior AI Engineer, AI Engineer, LLM Engineer, Generative AI Engineer, AI Software Engineer, Applied AI Engineer.

**Secondary:** Forward Deployed Engineer, Forward Deployed AI Engineer, AI Solutions Engineer, Solutions Consultant with AI scope.

**Third:** AI Platform Engineer, MLOps Engineer, AI Infrastructure Engineer, ML Platform Engineer.

**Fourth:** AI Solutions Architect, AI Architect, Applied AI Architect.

## Market notes

- **United States:** Use Senior AI Engineer and FDE titles. Expect strong demand for LLM/RAG plus evaluation and deployment evidence. Check travel and onsite expectations for FDE.
- **India:** Titles often appear as AI Engineer, GenAI Engineer, LLM Engineer, ML Engineer, and AI Solutions Engineer. Architecture and cloud cost control can carry more weight; use one cloud certification only if target job descriptions ask for it.
- **Remote-first:** Target titles such as Applied AI Engineer, AI Solutions Engineer, and remote AI Engineer. Verify time-zone overlap and travel requirements early.

## Application split after Gate 1

- 70% primary AI engineering roles.
- 20% secondary FDE / AI Solutions Engineer roles.
- 7% platform / MLOps roles only after Gate 3.
- 3% architecture roles only after Gate 4.

## Resume and LinkedIn positioning

- Headline: **Senior AI Engineer | Python · LLM · RAG · Agents · Evaluation · Cloud**
- Put production outcomes first: latency, cost, quality, adoption, reliability.
- Put the backend year under “engineering foundation,” not as a separate identity.
- For FDE roles, add one line about customer or stakeholder delivery, discovery, or cross-functional ownership.
- For platform roles, add one line about deployment, containers, CI/CD, or observability.

## Weekly operating loop

1. One deep-work block on the current chapter.
2. One portfolio or measurement update.
3. One application batch for primary titles.
4. One conversation with an engineer, hiring manager, or recruiter in a target role.
5. One review: update the gap map and remove work that does not move a gate.

---

# First five actions

1. Write the three project narratives and update the resume headline.
2. Choose one cloud and one vector store.
3. Harden your existing RAG project into a typed, tested FastAPI service.
4. Build the golden evaluation set and regression gate.
5. Build the tool-using agent with guardrails and evaluation.

Do these before revisiting the job board. The primary track is won on production evidence, not on the number of tutorials completed.

---

# Skill evidence sources

- [Dexity: AI Engineer career path, 390 job descriptions](https://dexity.com/intel/ai-engineer-career-path-2026)
- [Dexity: 425 LinkedIn AI Engineer job descriptions](https://dexity.com/intel/what-is-an-ai-engineer-2026)
- [InterviewStack: AI Engineer skills, 5,403 postings](https://interviewstack.io/blog/ai-engineer-skills-companies-want-2026)
- [365 Data Science: AI Engineer job outlook, 903 postings](https://365datascience.com/career-advice/career-guides/ai-engineer-job-outlook-2025/)
- [TalNexis: FDE Skills Report 2026](https://fde-engineers.com/articles/fde-skills-report-2026)
- [Perspective AI: FDE hiring trends, 1,000 posts](https://getperspective.ai/blog/2026-fde-hiring-trends-what-1000-job-posts-reveal)
- [getAIwork: AI Solutions Architect, 73 listings](https://getaiwork.com/articles/ai-solutions-architect/)
- [Dexity: AI infrastructure stack, 57 job descriptions](https://dexity.com/intel/ai-infrastructure-stack-2026)
- [Dexity: AI infra and platform engineer, 62 job descriptions](https://dexity.com/intel/ai-infra-platform-engineer-2026)
- [landed.jobs: AI Engineer roles](https://www.landed.jobs/roles/ai-engineer)
- [landed.jobs: Forward Deployed Engineer roles](https://www.landed.jobs/roles/forward-deployed-engineer)
- [landed.jobs: MLOps roles](https://www.landed.jobs/roles/mlops-engineer)
- [landed.jobs: AI Solutions Architect roles](https://www.landed.jobs/roles/ai-solutions-architect)

# Market research links

- [SimplyHired, AI Engineer search, United States, 30 days](https://www.simplyhired.com/search?q=%22AI+Engineer%22&l=United+States&t=30)
- [AI Dev Jobs, AI Developer Jobs Report 2026](https://aidevboard.com/research/ai-jobs-report-2026)
- [LinkedIn News, Jobs on the Rise 2026](https://www.linkedin.com/pulse/linkedin-jobs-rise-2026-25-fastest-growing-roles-us-linkedin-news-dlb1c/)
- [Indeed Hiring Lab, January 2026 US Labor Market Update](https://hiringlab.indeed.com/2026/01/22/january-labor-market-update-jobs-mentioning-ai-are-growing-amid-broader-hiring-weakness/)
- [Robert Half, 2026 Technology Job Market](https://www.roberthalf.com/us/en/insights/research/data-reveals-which-technology-roles-are-in-highest-demand)
- [Autodesk, AI Jobs Report 2026](https://adsknews.autodesk.com/app/uploads/2026/06/AI-jobs-report-2026.pdf)
- [PwC, 2026 Global AI Jobs Barometer](https://www.pwc.com/gx/en/issues/artificial-intelligence/job-barometer/2026/2026-global-ai-jobs-barometer-global-findings.pdf)


---

## Syllabus and interview questions by chapter

> Auto-generated from `roadmap-app/data.js`. Study each topic's subtopics in order, then test yourself with the interview questions. In the app these appear inline on every chapter as **Syllabus** and **Interview questions asked in companies**.

### 0 · Positioning and gap audit

**Syllabus**

- **Quantified project stories** — importance 5/5
  - Inventory 6-8 shipped projects with ownership and stack
  - Understand STAR plus metrics framing for engineering narratives
  - Quantify latency, cost, accuracy, and throughput deltas per project
  - Tie each number to revenue, time-saved, or risk-reduced
  - Build before/after comparisons with 2-3 concrete numbers
  - Draft a 90-second verbal version of every story
  - Pressure-test numbers for credibility and auditability

- **Resume headline and production bullets** — importance 5/5
  - Write a two-line headline targeting Senior AI/LLM Engineer
  - Convert duties into outcome-led bullets with metrics
  - Lead each bullet with technology plus impact, not activity
  - Strip buzzwords; add scale, frameworks, and concrete numbers
  - Create one resume variant per role family (LLM, FDE, Solutions)
  - Map bullets to ATS keywords from target job posts

- **Skills gap map** — importance 5/5
  - Extract required skills from 10-15 senior LLM job posts
  - Self-rate 1-5 across LLM, backend, evals, and system design
  - Map gaps to roadmap chapters (backend, RAG, evals)
  - Prioritize gaps by hiring frequency and current weakness
  - Draft a 4-week and a 12-week closure plan
  - Define artifacts that prove each closed gap
  - Re-audit monthly against evolving job descriptions

- **One cloud and one vector store choice** — importance 4/5
  - Compare AWS, GCP, Azure for GPU inference and managed AI
  - Evaluate Pinecone, Weaviate, Qdrant, pgvector trade-offs
  - Commit to one cloud and one vector store; justify both
  - Learn chosen cloud's managed inference and observability
  - Benchmark chosen vector store on recall and latency
  - Document decision with cost and scaling rationale

- **Personal brand / LinkedIn rewrite** — importance 3/5
  - Rewrite LinkedIn headline and About with target keywords
  - Publish 2-3 technical posts on LLM/RAG production lessons
  - Add projects with repo links and metric highlights
  - Align GitHub pinned repos with the target role narrative
  - Engage hiring managers and AI engineering communities
  - Request and curate 3-5 relevant recommendations

- **Broad career-history rewrite** — importance 1/5
  - Audit full history for gaps, dates, and inconsistencies
  - Reframe pre-AI roles around transferable backend skills
  - Compress older roles to one or two outcome bullets
  - Ensure narrative continuity from backend to LLM specialization
  - Maintain a master resume for background checks

**Interview questions**

1. Walk me through the most complex production LLM/RAG system you shipped end to end — what was your specific contribution and its quantified impact? _(Quantified project stories · common FAANG screen)_

2. Tell me about an LLM feature that underperformed in production. How did you diagnose it and what metric did you move? _(Quantified project stories · behavioral)_

3. What did you have to change to take an LLM pipeline from prototype to production, and how did you measure the result? _(Quantified project stories · startup)_

4. Walk me through your resume. Why did you phrase these bullets this way, and which ATS keywords are you targeting for Senior LLM roles? _(Resume headline and production bullets · behavioral)_

5. Which cloud provider and vector database have you standardized on, and what trade-offs drove that choice over the alternatives? _(One cloud and one vector store choice · startup)_

6. What is the single biggest gap between you and a Senior AI Engineer today, and what is your 90-day plan to close it? _(Skills gap map · behavioral)_

7. Explain RAG end to end: chunking, embedding, retrieval, and generation. Where do most production failures actually happen? _(Skills gap map · common FAANG screen)_

8. How do you decide when an LLM system is good enough to ship? What metrics and evaluations do you track before release? _(Skills gap map · OpenAI)_

9. How are you building visible credibility — writing, open source, or talks — and why does that matter for a senior hire? _(Personal brand / LinkedIn rewrite · behavioral)_

10. How do you frame your earlier backend roles so they support, rather than distract from, an LLM engineer narrative? _(Broad career-history rewrite · behavioral)_

### 1.1 · Production API and backend hardening

**Syllabus**

- **Python + FastAPI typed endpoints** — importance 5/5
  - Understand type hints, generics, and TypedDict patterns
  - Build a CRUD FastAPI app with path, query, and body params
  - Use dependency injection and lifespan for shared resources
  - Define typed request and response models on every endpoint
  - Generate and validate OpenAPI schema for the API
  - Structure routers, services, and config for growth
  - Benchmark sync versus async endpoints under load

- **Pydantic / request-response validation** — importance 5/5
  - Master Pydantic v2 models, fields, and validators
  - Validate nested models, unions, and discriminated unions
  - Return consistent error payloads on validation failure
  - Write custom validators for LLM prompts and payloads
  - Apply constraints: ranges, patterns, lengths, defaults
  - Understand v1 to v2 migration and performance changes
  - Control serialization modes and field exclusion

- **Unit and integration tests** — importance 4/5
  - Write pytest unit tests for services and validators
  - Mock LLM and vector calls with respx or monkeypatch
  - Test endpoints with FastAPI TestClient and fixtures
  - Cover async code and failure paths, not just happy path
  - Set coverage targets and CI test gates
  - Write integration tests with testcontainers or in-memory stores
  - Parametrize edge cases and boundary values

- **Async, streaming, timeouts** — importance 4/5
  - Understand coroutines, tasks, and the event loop
  - Stream LLM tokens via SSE or chunked responses
  - Set client and server timeouts at every hop
  - Handle backpressure and slow consumers
  - Use httpx and asyncpg for non-blocking I/O
  - Benchmark sync versus async throughput
  - Propagate cancellation when a client disconnects

- **Error handling, retries, rate limiting** — importance 4/5
  - Design a typed exception hierarchy and global handlers
  - Map provider errors to stable HTTP responses
  - Implement exponential backoff with jitter and retries
  - Add rate limiting with slowapi or a token bucket
  - Handle upstream 429 and 5xx gracefully
  - Log retries and circuit-breaker state transitions
  - Return safe, actionable errors without leaking internals

- **API keys and secrets handling** — importance 4/5
  - Separate secrets from code using env vars and .env
  - Use a secrets manager (AWS/GCP/Vault) in production
  - Rotate keys and never log or echo secrets
  - Scope keys by environment and least privilege
  - Compare API keys, OAuth, and service-account auth
  - Audit secret access and detect leakage

- **Structured logs with request IDs** — importance 4/5
  - Understand structured logging and log levels
  - Add correlation and request-ID middleware
  - Emit JSON logs with trace, latency, and context fields
  - Integrate OpenTelemetry or a structured log sink
  - Avoid logging PII, prompts, and secrets
  - Correlate logs across async tasks and retries
  - Define sampling and retention for high volume

- **Docker images, Compose, containers** — importance 4/5
  - Write a multi-stage Dockerfile for FastAPI
  - Pin base images and run as non-root
  - Compose app plus database and vector store
  - Optimize layer caching and image size
  - Pass secrets and env safely into containers
  - Add healthchecks and graceful shutdown
  - Rebuild and restart safely with zero-downtime

- **Deep asyncio / event-loop internals** — importance 2/5
  - Understand event loop, tasks, and awaitables
  - Recognize blocking calls that stall the loop
  - Use gather, create_task, and to_thread correctly
  - Debug starvation, deadlocks, and cancellation
  - Explain GIL impact on CPU-bound LLM work
  - Profile loop latency with asyncio debug mode

- **Microservices and Kubernetes at this stage** — importance 1/5
  - Recognize when a modular monolith is the right call
  - Learn pods, services, deployments, and ingress basics
  - Deploy FastAPI to Kubernetes with manifests
  - Add readiness and liveness probes plus limits
  - Understand when a service mesh is actually needed
  - Articulate monolith-versus-microservices trade-offs

**Interview questions**

1. In FastAPI, what is the practical difference between sync and async route handlers, and when does a sync def handler block the event loop? _(Python + FastAPI typed endpoints · common FAANG screen)_

2. How would you structure a growing FastAPI app — routers, dependencies, config, and typed response models — to stay maintainable? _(Python + FastAPI typed endpoints · take-home)_

3. How does Pydantic v2 improve validation performance over v1, and can you write a custom validator for a constrained request model? _(Pydantic / request-response validation · Meta)_

4. Design a POST endpoint that streams LLM tokens to the client. How do you handle timeouts, backpressure, and client disconnects? _(Async, streaming, timeouts · startup)_

5. How would you test a FastAPI service that calls an external LLM API? Show both mocking and integration-test strategies. _(Unit and integration tests · take-home)_

6. Your LLM provider intermittently returns 429 and 5xx. Design a retry and rate-limiting strategy with exponential backoff and jitter. _(Error handling, retries, rate limiting · Amazon)_

7. Design the error-handling layer for a public LLM API: exception hierarchy, HTTP status mapping, and client-safe error bodies. _(Error handling, retries, rate limiting · system design)_

8. Where do you store API keys and secrets, and how do you keep them out of logs, images, and client code? _(API keys and secrets handling · Microsoft)_

9. How do you propagate a request ID and correlate structured JSON logs across an async FastAPI request? _(Structured logs with request IDs · startup)_

10. Write a production Dockerfile for a Python FastAPI service. What makes it small, secure, and fast to rebuild? _(Docker images, Compose, containers · common FAANG screen)_

11. An async endpoint hangs only under load. Which blocking calls would you hunt for, and how would you pinpoint the culprit? _(Deep asyncio / event-loop internals · startup)_

12. When would you argue against splitting a FastAPI monolith into microservices? Give the concrete trade-offs. _(Microservices and Kubernetes at this stage · system design)_

### 1.2 · LLM application fundamentals

**Syllabus**

- **LLM API/SDK integration** — importance 5/5
  - OpenAI / Anthropic / Google chat-completions API shapes and error model
  - Streaming responses via SSE and server-sent event parsing
  - Authentication, rate limits, retries with exponential backoff and jitter
  - Structured SDK client vs raw HTTP; connection pooling and timeouts
  - Async and batch endpoints plus parallel request orchestration
  - Model routing, version pinning, and canary rollouts
  - Observability: request IDs, latency, and token logging
  - Graceful degradation and queueing under provider outages

- **Tool calling and function schemas** — importance 5/5
  - Tool/function calling request format and JSON Schema definitions
  - Designing granular, side-effect-safe tool signatures
  - Parsing tool-call arguments, validation, and error feedback loops
  - Multi-tool selection, parallel calls, and tool-choice forcing
  - Executing tools and marshalling results back into the conversation
  - Handling malformed arguments with retry and re-prompt strategies
  - ReAct / agentic loops with max-iteration and cost safeguards
  - Tool sandboxing, timeouts, and permissioning

- **Prompt/context engineering** — importance 4/5
  - System vs user vs assistant message roles and precedence
  - Few-shot exemplars and in-context learning
  - Instruction clarity, delimiters, and output-format specification
  - Context window management and truncation strategies
  - Prompt injection and jailbreak defenses
  - Prompt versioning, A/B testing, and regression evals
  - Chain-of-thought and reasoning scaffold patterns
  - Token-aware prompt composition and template libraries

- **Structured outputs and JSON schema validation** — importance 4/5
  - JSON mode, response_format, and strict structured-output APIs
  - Authoring robust JSON Schemas and constraining enums
  - Pydantic/typed model generation from schemas
  - Post-hoc validation, repair, and retry loops
  - Handling arrays, nesting, and reference/recursion limits
  - Streaming partial-JSON decoding and incremental parsing
  - Common failures: truncation, trailing commas, schema drift
  - Eval against golden schemas and field-level accuracy

- **Token, latency and cost budgets** — importance 4/5
  - Token counting, tokenizers, and BPE/byte-level encoding
  - Input vs output token pricing and total-cost estimation
  - Time-to-first-token vs tokens/sec and latency budgets
  - Reducing tokens via compaction, summarization, and precision
  - Caching economics and cache-hit billing
  - Setting per-request and per-user spend limits
  - Monitoring token usage drift and cost anomalies

- **Caching, batching, fallback models** — importance 4/5
  - Semantic vs exact/prefix caching and invalidation
  - Batch/async endpoints for high-throughput offline jobs
  - Request batching and concurrency tuning
  - Fallback model chains and routing on error or quality
  - Model families with price/latency tiers for smart routing
  - Idempotency, deduplication, and cache-key design
  - Evaluating cached-response staleness and safety

- **RAG vs fine-tuning vs deterministic logic** — importance 4/5
  - Retrieve vs fine-tune vs hardcode decision framework
  - Cost, latency, and data trade-offs of each approach
  - Combining RAG with fine-tuned embeddings and rerankers
  - Deterministic pre/post-processing and guardrails
  - Knowledge cutoff, freshness, and update cadence
  - Hybrid architectures: retrieval plus task-specific fine-tuning
  - When a rules engine or classifier beats an LLM

- **Multimodal features** — importance 2/5
  - Vision input: image encoding, token cost, and model support
  - Structured data extraction from images and documents
  - Audio transcription and speech-to-text integration
  - Multimodal output: image and audio generation APIs
  - Cost and latency of multimodal tokens
  - OCR plus LLM pipelines for scanned documents

- **Framework-specific shortcuts** — importance 2/5
  - LangChain abstractions: chains, agents, and retrievers
  - LlamaIndex: indexes, query engines, and node parsers
  - Instructor / Outlines for structured outputs
  - LiteLLM for unified multi-provider routing
  - When to use a framework vs plain SDK calls
  - Framework pitfalls: hidden prompts, token bloat, version churn

**Interview questions**

1. Walk me through how you'd design a robust LLM API integration layer that handles rate limits, retries, and provider outages. _(LLM API/SDK integration · Meta)_

2. How do you design function/tool schemas so a model calls them reliably, and how do you handle invalid arguments? _(Tool calling and function schemas · OpenAI)_

3. Explain how tool calling works under the hood and how you'd force the model to call a specific tool. _(Tool calling and function schemas · Anthropic)_

4. How do you guarantee the model returns valid JSON matching a schema, and what do you do when it doesn't? _(Structured outputs and JSON schema validation · OpenAI)_

5. How would you estimate and then reduce token costs and latency for a high-volume feature? _(Token, latency and cost budgets · Amazon)_

6. Design a prompt with few-shot examples for a classification task, and explain how you'd A/B test it. _(Prompt/context engineering · Google)_

7. How do you defend against prompt injection in a production agent that calls external tools? _(Prompt/context engineering · startup)_

8. When would you use a semantic cache, and how do you avoid serving stale or unsafe cached responses? _(Caching, batching, fallback models · common LLM system-design round)_

9. Given a concrete task, how do you decide between RAG, fine-tuning, and plain deterministic code? _(RAG vs fine-tuning vs deterministic logic · Meta)_

10. How do you implement streaming with partial JSON decoding and keep perceived latency low? _(Structured outputs and JSON schema validation · startup)_

11. How do you route requests across multiple models by cost, latency, and quality? _(Caching, batching, fallback models · common LLM system-design round)_

12. What are the trade-offs of LangChain/LlamaIndex versus writing raw SDK calls yourself? _(Framework-specific shortcuts · startup)_

### 1.3 · Retrieval-augmented generation, done properly

**Syllabus**

- **RAG architecture and pipeline** — importance 5/5
  - Indexing vs retrieval vs generation stages and their contracts
  - Ingestion pipeline: parse, clean, chunk, embed, store
  - Query-time flow: rewrite, retrieve, rerank, generate
  - Choosing naive vs advanced RAG patterns
  - Query transformation: HyDE, multi-query, decomposition
  - Orchestrating retrieval plus generation with citations
  - End-to-end latency and reliability budgets
  - RAG eval metrics: faithfulness, relevance, recall

- **Embeddings, hybrid search, vector DB** — importance 5/5
  - Embedding model selection and dimension trade-offs
  - Dense vs sparse (BM25) vs hybrid retrieval fusion
  - Vector similarity: cosine, dot product, normalization
  - ANN indexes: HNSW, IVF-PQ and recall/latency tuning
  - Choosing a vector DB: pgvector, Qdrant, Weaviate, Pinecone
  - Metadata and filter pushdown alongside vector search
  - Reindexing and embedding version management

- **Citation and source attribution** — importance 5/5
  - Grounding generated answers in retrieved chunks
  - Citation formatting, inline references, and provenance
  - Attributed vs unattributed generation and answer refusal
  - Verifying claims against sources via attribution eval
  - Handling partial evidence and unsupported statements
  - Citation UX: linking, hover previews, source ranking

- **Chunking and document structure** — importance 4/5
  - Fixed-size vs recursive vs semantic chunking
  - Chunk overlap, boundaries, and splitting strategies
  - Preserving headings, tables, lists, and code structure
  - Parent-document and small-to-big retrieval patterns
  - Per-document-type parsers: PDF, HTML, Markdown, tables
  - Chunk size vs embedding quality trade-offs

- **Reranking and context compression** — importance 4/5
  - Cross-encoder vs bi-encoder reranking
  - Reranker selection: Cohere, bge, cross-encoders
  - Top-k selection and score calibration
  - Context compression and LLM summarization of retrieved docs
  - Long-context packing and prompt-window budgeting
  - Fusion of multiple retrievers before reranking

- **Metadata filters and permissions** — importance 4/5
  - Storing document metadata: source, date, author, ACLs
  - Filtering by tenant/user/permission at query time
  - Combining vector and SQL/metadata filters correctly
  - PII and sensitive data redaction before indexing
  - Access-control enforcement and data-leakage prevention
  - Filter pushdown vs post-filtering trade-offs

- **Stale/conflicting data handling** — importance 4/5
  - Detecting stale documents and freshness scoring
  - Timestamp-aware retrieval and recency boosting
  - Resolving conflicting sources and versions
  - Update/delete strategies and reindexing workflows
  - Handling corrections, retractions, and rollbacks
  - Entity resolution across overlapping sources

- **Retrieval failure analysis** — importance 4/5
  - Diagnosing missed retrievals and irrelevant hits
  - Building golden query sets and recall benchmarks
  - Tracing failures across embeddings, chunking, and rerank
  - Failure modes: low recall, wrong context, hallucination
  - Iterating on query rewriting and index tuning
  - A/B testing retrieval changes with eval harnesses

- **Vector DB internals / benchmarking** — importance 2/5
  - HNSW graph construction and search internals
  - IVF, PQ, and quantization trade-offs
  - Index build times, memory, and disk footprint
  - Benchmarking recall vs QPS vs latency (ANN-Benchmarks)
  - Tuning ef_search, ef_construction, and M parameters
  - Product quantization accuracy degradation

- **Building your own embedding model** — importance 1/5
  - Contrastive learning and training objectives (InfoNCE)
  - Hard-negative mining strategies
  - Fine-tuning a base encoder (e.g., BERT) for retrieval
  - Training data: pairs, positives, and negatives
  - Evaluation with MTEB and retrieval benchmarks
  - Distillation from larger embedding models

**Interview questions**

1. Design an end-to-end RAG system for a large document corpus. What are the main components and where do you optimize first? _(RAG architecture and pipeline · Meta)_

2. How do you choose between dense, sparse, and hybrid retrieval? Explain your embedding and vector DB choices. _(Embeddings, hybrid search, vector DB · Google)_

3. How do you ground LLM answers in retrieved sources and produce trustworthy citations? _(Citation and source attribution · Anthropic)_

4. How do you decide on a chunking strategy, and how does it affect retrieval quality? _(Chunking and document structure · Amazon)_

5. When would you add a reranker, and how do you balance its latency cost against retrieval gains? _(Reranking and context compression · common RAG system-design round)_

6. How do you enforce per-user document permissions so the LLM never leaks data across tenants? _(Metadata filters and permissions · startup)_

7. How do you handle stale documents and conflicting information across sources? _(Stale/conflicting data handling · Google)_

8. A user reports the model gave a wrong answer even though the document is indexed. How do you debug it? _(Retrieval failure analysis · Meta)_

9. How do you evaluate a RAG pipeline and choose between faithfulness, answer relevance, and retrieval recall? _(RAG architecture and pipeline · Anthropic)_

10. Explain how HNSW achieves fast approximate search and how you'd benchmark recall vs QPS. _(Vector DB internals / benchmarking · Google)_

11. How would you build or fine-tune your own embedding model for a specialized domain? _(Building your own embedding model · startup)_

12. How do you trace a bad retrieval to embedding, chunking, or reranking and fix it? _(Retrieval failure analysis · Meta)_

### 1.4 · Evaluation and observability

**Syllabus**

- **Error analysis and evaluation design** — importance 5/5
  - Define evaluation goals before choosing the model
  - Classify errors: correctness, relevance, hallucination, refusal
  - Build failure taxonomies from real production logs
  - Align evals to product and user success metrics
  - Separate offline eval scores from online outcomes
  - Sample and stratify data for reliable evaluation
  - Prioritize fixes by error impact and frequency

- **Golden datasets and edge-case suites** — importance 5/5
  - Curate golden datasets from representative real traffic
  - Build edge-case suites for ambiguity, contradiction, low-resource inputs
  - Version, deduplicate, and manage eval datasets
  - Prevent leakage between training and eval data
  - Maintain evolving regression suites as product changes
  - Apply label quality controls and annotator agreement
  - Track dataset provenance and coverage gaps

- **Evaluation regression gates in CI** — importance 5/5
  - Run evals as a blocking step in CI
  - Set thresholds per metric and per task
  - Use fast smoke evals versus full nightly suites
  - Cache and fix seeds for deterministic scoring
  - Alert on score drops with root-cause triage
  - Promote candidates only after passing gates
  - Remediate eval drift and flaky tests

- **Retrieval vs generation metrics** — importance 5/5
  - Measure retrieval with recall, precision, MRR, nDCG
  - Measure generation with faithfulness, relevance, coherence
  - Distinguish retrieval failure from generation failure
  - Compute context precision and context recall
  - Score groundedness against retrieved context
  - Apply component-level and end-to-end RAG metrics
  - Optimize the component responsible for observed failures

- **LLM-as-judge and judge calibration** — importance 4/5
  - Design judge prompts and rubrics with examples
  - Measure judge agreement against human labels
  - Detect judge bias: position, verbosity, self-preference
  - Calibrate judges on held-out annotated sets
  - Combine multiple judges via majority or consensus
  - Guard against judge contamination and overfitting
  - Decide when LLM-judge suffices versus human review

- **Human review and SME review** — importance 4/5
  - Design review protocols and annotation guidelines
  - Select samples efficiently for human review bandwidth
  - Measure inter-rater reliability with Cohen's kappa
  - Structure SME review for domain-specific accuracy
  - Reconcile disagreements and ambiguous edge cases
  - Convert human feedback into eval improvements
  - Route highest-risk outputs to human review

- **Trace inspection for multi-step flows** — importance 4/5
  - Instrument each step with spans and metadata
  - Trace retrieval, tool calls, and the final answer
  - Replay traces to reproduce failures deterministically
  - Identify error propagation across multi-step flows
  - Visualize latency and token usage per step
  - Pinpoint the step responsible for bad outcomes
  - Reuse traces for debugging and regression tests

- **Online monitoring: quality, latency, cost** — importance 4/5
  - Monitor production quality signals and drift
  - Track p50, p95, p99 latency and throughput
  - Track token usage and cost per request
  - Set alerts on metric regression and anomalies
  - Correlate online outcomes with offline evals
  - Monitor refusal rates and safety signals
  - Build dashboards for on-call and weekly review

- **Statistical significance and confidence intervals** — importance 3/5
  - Use confidence intervals for eval comparisons
  - Apply bootstrap sampling for robust metric estimates
  - Detect meaningful differences versus noise
  - Understand sample size requirements
  - Use paired tests for A/B eval comparisons
  - Avoid p-hacking across many metrics
  - Report variance and uncertainty in eval results

- **One single “accuracy” number** — importance 1/5
  - Explain why a single accuracy number hides failure modes
  - Show how aggregated scores mask per-class errors
  - Decompose accuracy into task-specific metric families
  - Recognize when one number misleads stakeholders
  - Advocate for multi-metric dashboards
  - Match metrics to user-facing product goals

**Interview questions**

1. How do you design an evaluation for a new LLM feature from scratch? Walk me through your process. _(Error analysis and evaluation design · Meta)_

2. Overall accuracy improved but users report worse answers. How do you diagnose the mismatch? _(Error analysis and evaluation design · Startup)_

3. How do you build and maintain a golden dataset that stays trustworthy as the product evolves? _(Golden datasets and edge-case suites · Anthropic)_

4. How do you prevent train/eval leakage and keep edge cases covered in your eval suites? _(Golden datasets and edge-case suites · OpenAI)_

5. Design an eval regression gate for CI. What thresholds, speeds, and rollout rules would you choose? _(Evaluation regression gates in CI · Google)_

6. How do you measure retrieval quality versus generation quality separately in a RAG system? _(Retrieval vs generation metrics · Meta)_

7. What metrics help you decide whether a bad answer came from retrieval or from generation? _(Retrieval vs generation metrics · Startup)_

8. How do you calibrate an LLM judge so its scores agree with human raters? _(LLM-as-judge and judge calibration · Anthropic)_

9. Your LLM judge's scores drifted over time. How do you detect and correct judge bias? _(LLM-as-judge and judge calibration · OpenAI)_

10. When does LLM-as-judge suffice, and when do you need human or SME review instead? _(Human review and SME review · Meta)_

11. A multi-step agent produced a wrong answer. How do you use traces to pinpoint the failing step? _(Trace inspection for multi-step flows · Anthropic)_

12. What do you monitor in production for an LLM product, and what alerts would you configure? _(Online monitoring: quality, latency, cost · Google)_

13. How do you determine whether a small eval improvement is statistically significant? _(Statistical significance and confidence intervals · OpenAI)_

14. Your PM asks for one accuracy number for the model. How do you respond and what do you propose instead? _(One single “accuracy” number · Startup)_

### 1.5 · Agents, workflows, and guardrails

**Syllabus**

- **Agent fundamentals and workflow vs agent** — importance 5/5
  - Define the agent loop: perceive, plan, act, observe
  - Contrast a fixed workflow with an autonomous agent
  - Understand ReAct and tool-calling patterns
  - Decide workflow versus agent by reliability needs
  - Understand planning, reflection, and self-correction
  - Recognize when autonomy adds risk instead of value

- **Tool design, schemas, retries, idempotency** — importance 5/5
  - Design clear tool schemas and descriptions
  - Define preconditions, inputs, and return shapes
  - Handle retries with backoff and jitter
  - Make tools idempotent for safe retries
  - Return structured errors the agent can act on
  - Limit tool side effects and blast radius
  - Test tools independently before agent integration

- **Guardrails, permissions, prompt injection boundaries** — importance 5/5
  - Define permission scopes for each tool
  - Enforce least privilege and approval thresholds
  - Detect and neutralize prompt injection
  - Separate data from instructions in prompts
  - Sandbox untrusted content and tool outputs
  - Log risky actions for audit and review
  - Apply input and output filtering plus moderation

- **Agent evaluation and trajectory evaluation** — importance 5/5
  - Evaluate the final answer and intermediate trajectory
  - Score step quality, tool choice, and recovery
  - Build trajectory-level regression suites
  - Measure task completion and success rate
  - Combine LLM-judge and reference-based scoring
  - Track error recovery and stuck-loop rates
  - Simulate environments for reproducible agent evals

- **State, memory, human approval points** — importance 4/5
  - Manage short-term and long-term memory
  - Persist conversation and task state safely
  - Decide what to remember versus re-derive
  - Insert human approval at irreversible steps
  - Design approval UX with clear context
  - Handle interruptions and resumption safely

- **Routing, planner/executor, multi-step workflows** — importance 4/5
  - Route requests to specialized handlers or models
  - Separate planning from execution steps
  - Decompose tasks into ordered sub-steps
  - Orchestrate dependent and parallel steps
  - Validate intermediate results before continuing
  - Compose reusable workflow components

- **MCP, sub-agents, agent skills** — importance 4/5
  - Understand MCP: tools, resources, and prompts
  - Register and discover MCP servers securely
  - Delegate to sub-agents with narrow scope
  - Package capabilities as reusable agent skills
  - Manage context and handoffs between agents
  - Version and test skills and MCP connectors

- **Step limits, handoff, sandboxing** — importance 4/5
  - Enforce step and token budgets
  - Detect and break infinite loops
  - Hand off cleanly between agents and humans
  - Run untrusted code in sandboxes
  - Isolate file system and network access
  - Timeout and kill runaway processes
  - Degrade gracefully on limit exhaustion

- **Multi-agent orchestration** — importance 3/5
  - Compare orchestration patterns and topologies
  - Coordinate shared state and message passing
  - Prevent circular handoffs and deadlock
  - Assign roles and responsibilities clearly
  - Monitor emergent behavior across agents
  - Decide when multi-agent beats a single agent

- **Cost and latency limits** — importance 4/5
  - Budget tokens and model calls per task
  - Choose model size by task difficulty
  - Cache and reuse expensive computations
  - Parallelize independent steps to cut latency
  - Set cost caps and latency budgets
  - Trade off quality versus cost deliberately

- **Autonomous demos with no guardrails** — importance 1/5
  - Explain why demo autonomy fails in production
  - Show risks of missing guardrails and limits
  - Identify failure modes hidden in happy-path demos
  - Argue for permissions, budgets, and monitoring
  - Convert demos into production-grade systems

**Interview questions**

1. When would you build an autonomous agent versus a fixed workflow? What drives the choice? _(Agent fundamentals and workflow vs agent · OpenAI)_

2. Walk me through the core loop of a tool-calling agent and where it usually breaks down. _(Agent fundamentals and workflow vs agent · Anthropic)_

3. How do you design tool schemas and idempotency so an agent can safely retry and recover? _(Tool design, schemas, retries, idempotency · OpenAI)_

4. How do you defend an agent against prompt injection in tool outputs and retrieved content? _(Guardrails, permissions, prompt injection boundaries · Anthropic)_

5. Design a permission model and guardrails for an agent that can act on user data. _(Guardrails, permissions, prompt injection boundaries · Google)_

6. How do you evaluate an agent beyond its final answer? What does trajectory evaluation look like? _(Agent evaluation and trajectory evaluation · OpenAI)_

7. An agent gets the right answer for the wrong reason. How would your eval catch that? _(Agent evaluation and trajectory evaluation · Anthropic)_

8. Where would you insert human approval points in an agent, and how do you design that UX? _(State, memory, human approval points · Startup)_

9. How do you design routing and planner/executor patterns for a multi-step workflow? _(Routing, planner/executor, multi-step workflows · Google)_

10. What is MCP, and how do you decide between sub-agents, skills, and MCP tools? _(MCP, sub-agents, agent skills · Anthropic)_

11. How do you prevent infinite loops, runaway costs, and unsafe code execution in an agent? _(Step limits, handoff, sandboxing · OpenAI)_

12. When does multi-agent orchestration actually beat a single agent, and what are the failure modes? _(Multi-agent orchestration · Startup)_

13. How do you put cost and latency budgets on an agent that can make unbounded tool calls? _(Cost and latency limits · Google)_

14. A demo agent works great live but fails in production. What's missing, and how do you harden it? _(Autonomous demos with no guardrails · Startup)_

### 1.6 · Deployment, security, and reliability

**Syllabus**

- **Cloud deployment and managed model APIs** — importance 4/5
  - Managed model APIs compared: OpenAI, Anthropic, Google Vertex, Azure OpenAI, Bedrock
  - Provisioned throughput, capacity reservations, and on-demand scaling models
  - Serving open-weight models with vLLM, TGI, TensorRT-LLM, and SGLang
  - GPU sizing, autoscaling, cold starts, and checkpoint management
  - Containerization and Kubernetes serving patterns: sidecars, HPA, probes
  - Region selection, availability zones, and multi-region failover
  - Latency, token, and error-budget observability for model endpoints
  - Canary and blue/green rollout for model and prompt changes

- **Secrets and API-key management** — importance 5/5
  - Never hardcode keys: env vars, config stores, and CI/CD leak vectors
  - Secret managers compared: AWS Secrets Manager, GCP Secret Manager, HashiCorp Vault
  - Key rotation, expiry, and immediate revocation workflows
  - Scoped keys, least privilege, and per-service/per-tenant key isolation
  - Leaked-key detection: secret scanning, canary tokens, GitGuardian
  - Runtime injection via Kubernetes secrets and workload identity
  - Key usage auditing and anomaly-based alerting

- **IAM, RBAC, SSO/OIDC, audit trails** — importance 4/5
  - Identity vs authentication vs authorization fundamentals
  - RBAC and ABAC models for LLM services and agent tools
  - OIDC and OAuth2 flows: authorization code, client credentials, PKCE
  - SSO integration: SAML vs OIDC, IdP federation, JIT provisioning
  - Service-to-service identity via workload identity and short-lived tokens
  - Immutable audit trails: tamper evidence, retention, and compliance
  - Fine-grained tool/action permissions for agent invocations

- **PII handling, log redaction, retention** — importance 5/5
  - Data classification: PII, PHI, PCI, and sensitive categories
  - Minimization and pseudonymization before sending data to an LLM
  - Log redaction patterns: regex, NER-based, allowlists, canary markers
  - Structured logging that avoids raw prompts and completions
  - Retention policies and automated deletion via TTL and lifecycle rules
  - Compliance mapping: GDPR, CCPA, HIPAA, and SOC 2
  - Consent handling, data subject access, and right to erasure

- **Prompt injection and indirect injection** — importance 5/5
  - Distinguishing prompt injection, jailbreak, and prompt leaking
  - Direct injection: overriding system instructions in user input
  - Indirect injection via retrieved docs, web pages, email, and tool output
  - Defense-in-depth: input/output validation, canaries, delimiters
  - Privilege separation and least-privilege tool access for agents
  - Spotlighting, prompt hardening, and structural output enforcement
  - Detecting and evaluating injections through red-teaming
  - Human-in-the-loop approval for high-risk agent actions

- **Rate limiting, quotas, abuse controls** — importance 4/5
  - Token and request rate limits: per-user, per-IP, per-key
  - Token bucket, sliding window, and leaky bucket algorithms
  - Quota tiers and metering for multi-tenant platforms
  - Abuse detection: anomaly detection, bursts, and fraud signals
  - Abuse controls: challenge, block, shadow-ban, adaptive throttling
  - Input/output content moderation and safety filters
  - Backpressure and 429 handling with exponential backoff

- **Cost controls, model fallback, routing** — importance 4/5
  - Cost drivers: prompt vs completion tokens, caching, tool calls
  - Prompt caching and context caching to cut cost and latency
  - Model routing: task-based tiering and cheap-first cascades
  - Semantic router and confidence-based escalation to stronger models
  - Fallback chains across providers for resilience
  - Budget caps, per-request spend limits, and cost alerts
  - Tracking cost per feature and customer for unit economics

- **Rollback and incident response** — importance 4/5
  - Model versioning, immutable artifacts, and explicit pinning
  - Canary, shadow, and staged rollouts for model changes
  - Rollback strategies: traffic shift, config flags, model revert
  - Golden datasets, eval gates, and automated regression checks
  - Incident response runbooks and on-call ownership
  - Post-incident reviews and blameless retrospectives
  - Circuit breakers, kill switches, and feature flags

- **Data residency and tenant isolation** — importance 3/5
  - Data residency requirements and region pinning
  - Multi-tenant isolation: logical vs physical separation
  - Row-level security and tenant-scoped encryption keys
  - Cross-tenant leakage prevention and isolation testing
  - Dedicated vs shared infrastructure and noisy-neighbor control
  - Encryption at rest, in transit, and key management (BYOK/HYOK)

- **Air-gapped/sovereign deployment** — importance 2/5
  - Offline model serving with local artifact and registry mirrors
  - Self-hosted inference: vLLM/TGI on isolated clusters
  - On-prem and sovereign-cloud constraints (GDPR, government mandates)
  - Keeping data in-boundary via egress controls and DLP
  - Patching and updating without internet (air-gap update channels)
  - Compliance attestation: FedRAMP and country-specific certifications

- **Multi-cloud architecture at this stage** — importance 1/5
  - When multi-cloud is justified vs premature complexity
  - Portability via abstraction layers and standard interfaces
  - Provider-neutral routing and cross-cloud failover
  - Data gravity, egress costs, and region affinity decisions
  - Managed API portability through OpenAI-compatible endpoints
  - Observability and policy consistency across clouds

**Interview questions**

1. You serve a fine-tuned open-weight model at 10k RPS with bursty traffic. Walk me through your deployment and autoscaling strategy, including how you handle cold starts. _(Cloud deployment and managed model APIs · AWS / OpenAI-infra interview)_

2. How do you manage and rotate API keys so a key leaked in a CI log cannot cause a data breach? What controls do you add around detection and revocation? _(Secrets and API-key management · Google Cloud SRE interview)_

3. Design RBAC for an internal LLM platform where agents can read company documents but only certain users may trigger external actions like sending email. _(IAM, RBAC, SSO/OIDC, audit trails · Microsoft / enterprise startup)_

4. Your product logs LLM prompts for debugging, and a customer finds PII in those logs. How do you redesign logging and redaction, and what retention do you set? _(PII handling, log redaction, retention · Stripe / fintech LLM interview)_

5. Explain the difference between a direct prompt injection and an indirect one arriving through retrieved documents, and give concrete mitigations for each. _(Prompt injection and indirect injection · Anthropic safety interview)_

6. Design rate limiting and abuse controls for a public LLM API that has free and paid tiers. How do you stop abuse without hurting good customers? _(Rate limiting, quotas, abuse controls · OpenAI API platform interview)_

7. How would you cut 40% of your LLM inference spend without materially hurting quality? Discuss routing, caching, and model tiering. _(Cost controls, model fallback, routing · Meta / scale-up interview)_

8. A new model version silently degrades on a key evaluation. Describe your rollout, detection, and rollback process from start to finish. _(Rollback and incident response · Google / Databricks interview)_

9. Two enterprise tenants demand data residency in different regions and strict isolation from each other. How do you architect the multi-tenant serving layer? _(Data residency and tenant isolation · AWS Bedrock / Snowflake interview)_

10. A government client requires a fully air-gapped deployment. What changes in your serving stack, patching, and model delivery pipeline? _(Air-gapped/sovereign deployment · Palantir / sovereign-cloud interview)_

11. At what point is multi-cloud worth the cost for an LLM product? What abstractions keep it from becoming a maintenance nightmare? _(Multi-cloud architecture at this stage · Netflix / startup architect interview)_

12. An agent with a browser tool follows instructions embedded in a webpage it visits. How do you prevent that page from hijacking the agent's subsequent actions? _(Prompt injection and indirect injection · Anthropic / security startup)_

### 1.7 · Primary interview preparation

**Syllabus**

- **LLM system design under trade-off questioning** — importance 5/5
  - Structured system-design framework: requirements, scale, constraints
  - Clarifying questions and estimating tokens, RPS, and latency budgets
  - Choosing between RAG, fine-tuning, and prompting by use case
  - Justifying latency vs cost vs quality trade-offs with numbers
  - Defending design choices under interviewer pushback
  - Layered architecture: orchestration, memory, tools, and evals
  - Handling ambiguity by stating assumptions explicitly

- **Failure debugging and error analysis** — importance 5/5
  - Systematic debugging: reproduce, isolate, root-cause, fix
  - Tracing a bad output to prompt, retrieval, or model cause
  - Error taxonomy: hallucination, refusal, truncation, tool errors
  - Using evals and golden sets to reproduce regressions
  - Reading traces, spans, and token-level logs
  - Blast-radius analysis and staged fixes
  - Communicating root cause and prevention in a debrief

- **Agent safety and guardrails** — importance 5/5
  - Defining safety vs security vs reliability for agents
  - Action allowlists, human approval gates, and tool scoping
  - Input and output guardrails: moderation, PII, policy filters
  - Monitoring agent behavior and detecting anomalies
  - Sandboxing tool execution and restricting side effects
  - Testing guardrails with adversarial and boundary cases
  - Failure containment and rollback for agent actions

- **Prompt injection through retrieved docs** — importance 5/5
  - How retrieval turns external content into an attack surface
  - Constructing a poisoned-document attack end to end
  - Why naive 'ignore instructions' prompts fail
  - Spotlighting and instruction/data separation techniques
  - LLM-as-judge and classifier-based injection detection
  - Defense evaluation: red-team datasets and success metrics
  - Trade-offs: detection false positives vs blocked queries

- **RAG vs fine-tuning vs classifier** — importance 4/5
  - When retrieval beats fine-tuning: freshness, provenance, cost
  - When fine-tuning wins: style, format, specialized reasoning
  - Classifiers for routing, moderation, and narrow decisions
  - Hybrid approaches: fine-tune + RAG, router + specialist models
  - Data and evaluation requirements for each approach
  - Cost and maintenance trade-offs over product lifetime
  - Explaining the decision crisply with a concrete example

- **Cost and latency at scale** — importance 4/5
  - Latency budget decomposition: TTFT, token rate, network, queue
  - Batching, streaming, and continuous batching
  - Caching: semantic, prompt, KV, and speculative decoding
  - Cost estimation: tokens, cache hit rate, model tiering
  - Reducing cost: distillation, quantization, routing, caching
  - SLOs and tail-latency management at high concurrency
  - Presenting cost/latency trade-offs quantitatively

- **Logging/redaction design** — importance 4/5
  - Deciding what to log vs redact for LLM systems
  - Redaction techniques: regex, NER, masking, tokenization
  - Structured event schemas and span-based tracing
  - Retaining enough context to debug without persisting PII
  - Access control and encryption for logs
  - Sampling, retention tiers, and right to erasure
  - Designing a redaction pipeline that survives eval and audit

- **When not to use an LLM** — importance 4/5
  - Deterministic, rule-based, and exact-computation problems
  - High-stakes decisions needing guaranteed correctness
  - Cost-ineffective use cases vs simple heuristics
  - Latency-critical paths where models add too much overhead
  - Data-scarce or privacy-prohibited scenarios
  - Articulating the 'simpler solution first' principle
  - Communicating the recommendation with business impact

- **Coding puzzles/LeetCode-only prep** — importance 2/5
  - LeetCode's limited relevance to senior LLM roles
  - Essential data structures and algorithms for interviews
  - Common problem patterns: strings, hashing, graphs, queues
  - Rate-limiter and token-bucket coding problems
  - Practicing Python and API-design problems
  - Balancing coding practice with system design and ML depth

**Interview questions**

1. Design a system that answers questions over a company's 10M-document knowledge base with citations and sub-second latency. Walk through your key decisions and trade-offs. _(LLM system design under trade-off questioning · Meta system design)_

2. Given two candidate architectures — a fine-tuned small model vs RAG over a GPT-4-class model — how do you choose, and what evidence would change your mind? _(LLM system design under trade-off questioning · OpenAI / scale-up trade-off)_

3. Users report that the assistant sometimes cites documents that don't contain the answer. How do you debug and fix this systematically? _(Failure debugging and error analysis · Google / RAG startup)_

4. A fine-tuned model's eval score improved but production quality dropped. How do you explain and fix the mismatch? _(Failure debugging and error analysis · Google / Databricks debugging)_

5. Design guardrails for an agent that can send emails and read a CRM on a user's behalf. Where do you draw the line between autonomy and approval? _(Agent safety and guardrails · OpenAI / Anthropic)_

6. Your agent started making tool calls it was never asked to make. Walk me through your investigation and the guardrails you add. _(Agent safety and guardrails · Anthropic / agent startup)_

7. Show how an attacker could use a poisoned document in your RAG index to make the assistant leak secrets or take a harmful action, and how you would defend. _(Prompt injection through retrieved docs · Anthropic security)_

8. When would you fine-tune instead of using RAG? Walk through a concrete example and the data you would need. _(RAG vs fine-tuning vs classifier · Amazon / OpenAI)_

9. Build a classification step to route support tickets to a human vs a bot vs an LLM. What is your precision/recall target and why not one big LLM? _(RAG vs fine-tuning vs classifier · Amazon / support platform)_

10. Your product must answer in under 800ms p95 but the current stack is at 2s. How do you close the gap? Quantify your options. _(Cost and latency at scale · Google / scale-up)_

11. Design a logging and redaction system for an LLM product that must keep enough detail to debug while never persisting PII. _(Logging/redaction design · Stripe / healthcare startup)_

12. A PM wants to add an LLM to a billing-calculation feature. Make the case for not using an LLM, and describe what you would build instead. _(When not to use an LLM · Amazon / fintech)_

13. How much of your prep time goes to LeetCode for a senior LLM role, and which coding topics actually matter for these interviews? _(Coding puzzles/LeetCode-only prep · startup founder / Meta)_

### 2.1 · Customer discovery and scoping

**Syllabus**

- **Customer discovery and communication** — importance 5/5
  - Discovery call goals: learn first, pitch later
  - Open-ended questioning with SPIN and MEDDIC frameworks
  - Active listening, note-taking, and real-time synthesis
  - Paraphrasing to confirm understanding and surface assumptions
  - Translating customer language into technical requirements
  - Explaining trade-offs to executives without jargon
  - Follow-up cadence and documenting decisions from calls

- **Problem decomposition and scoping** — importance 5/5
  - Decompose an ambiguous ask into discrete problems
  - Separate the root problem from a proposed solution
  - Define boundaries: in-scope vs out-of-scope work
  - Estimate effort and enumerate unknowns and assumptions
  - Break deliverables into milestones and phases
  - Negotiate scope and slice a minimal viable pilot
  - Log risks, dependencies, and open questions

- **Success metrics before proposal** — importance 5/5
  - Define measurable outcomes before writing the proposal
  - Align on leading vs lagging indicators
  - Establish baseline and target metrics with the customer
  - Tie metrics to a customer ROI narrative
  - Plan instrumentation for post-launch measurement
  - Avoid vanity metrics; choose decision-relevant KPIs

- **Qualification and go/no-go feasibility** — importance 4/5
  - Apply BANT and MEDDPICC qualification frameworks
  - Identify budget, authority, need, and timeline
  - Assess technical feasibility early in the cycle
  - Recognize red flags and disqualification criteria
  - Run a go/no-go decision gate and escalate blockers
  - Qualify the champion vs the economic buyer

- **SOW/technical writing input** — importance 4/5
  - Translate requirements into SOW scope language
  - Write clear deliverables and acceptance criteria
  - Define assumptions, exclusions, and dependencies
  - Align effort estimates with pricing and delivery
  - Review legal and compliance clauses with counsel
  - Set versioning and change-order triggers

- **Stakeholder mapping** — importance 4/5
  - Identify champion, buyer, user, and blocker roles
  - Map influence vs interest across the organization
  - Tailor messaging to each stakeholder persona
  - Uncover hidden decision-makers and procurement teams
  - Build coalition and manage detractors proactively
  - Prioritize requirements by stakeholder influence

- **Generic sales scripts** — importance 1/5
  - Opening a discovery call with an executive
  - Qualifying budget and timeline with direct questions
  - Handling objections and pricing pushback
  - Asking for next steps and explicit commitment
  - Transitioning smoothly from discovery to demo

**Interview questions**

1. Walk me through your first discovery call with a prospect who says 'we want to add AI to our support operations.' _(Customer discovery and communication · Palantir FDE interview)_

2. A customer insists on a feature that solves the wrong problem. How do you redirect them without losing trust? _(Problem decomposition and scoping · Scale AI SE loop)_

3. How do you define success metrics with a customer who can't articulate what 'good' looks like? _(Success metrics before proposal · OpenAI Solutions Engineer)_

4. Tell me about a deal you qualified out. What criteria drove that decision? _(Qualification and go/no-go feasibility · Anthropic pre-sales)_

5. How would you draft an SOW so deliverables, assumptions, and acceptance criteria are unambiguous? _(SOW/technical writing input · AWS SA-style loop)_

6. Who must be in the room to close a technical deal, and how do you map their influence? _(Stakeholder mapping · Startup FDE loop)_

7. A VP of Engineering says 'we have no budget this quarter.' Role-play your next three questions. _(Generic sales scripts · Sales engineer interview)_

8. Mid-cycle you discover the real buyer isn't the person you've been meeting. What changes? _(Stakeholder mapping · Palantir FDE)_

9. How do you separate a symptom from the root problem when scoping a large engagement? _(Problem decomposition and scoping · Scale AI)_

10. Describe a time you pushed back on an unrealistic customer timeline and how you re-scoped it. _(SOW/technical writing input · Behavioral SE interview)_

### 2.2 · Solution design and demo craft

**Syllabus**

- **Demo storytelling and live prototype** — importance 5/5
  - Narrative arc: problem, value, then proof
  - Tailor the demo to audience and use case
  - Build live prototypes from realistic customer data
  - Highlight differentiators instead of feature lists
  - Handle failures gracefully with a fallback path
  - Rehearse, time-box, and manage the Q&A
  - Convert demo momentum into concrete next steps

- **Solution scoping and success metrics** — importance 5/5
  - Scope the solution to the customer's problem and constraints
  - Define measurable success criteria jointly with the customer
  - Map features directly to business outcomes
  - Prioritize an MVP against the longer roadmap
  - Design a measurement and reporting plan
  - Iterate scope as new requirements surface

- **Enterprise integration: REST, webhooks, queues** — importance 5/5
  - REST API design and consumption fundamentals
  - Authentication for integrations: API keys and OAuth
  - Webhooks: delivery, retries, and idempotency
  - Queue-based async patterns and backpressure
  - Error handling, rate limits, and pagination
  - Integrating against legacy and batch systems
  - Observability and monitoring of integrations

- **Identity plumbing: OAuth/SSO, SCIM/LDAP/AD** — importance 5/5
  - OAuth 2.0 flows: authorization code and client credentials
  - SAML SSO vs OIDC and federation concepts
  - SCIM provisioning and deprovisioning workflows
  - LDAP and Active Directory integration basics
  - Role mapping and just-in-time provisioning
  - Troubleshooting identity integration failures
  - Security posture: tokens, scopes, session management

- **Compliance and security reviews** — importance 5/5
  - Security questionnaire and vendor assessment process
  - SOC 2, ISO 27001, and audit evidence
  - Penetration testing and vulnerability disclosure
  - Encryption at rest and in transit
  - Access controls, least privilege, and audit logging
  - Responding to security team objections
  - Mapping internal controls to customer requirements

- **Qualification/go-no-go** — importance 4/5
  - Re-qualify after discovery for product fit
  - Technical feasibility go/no-go criteria
  - Assess delivery, support, and legal risk
  - Escalation path for go/no-go decisions
  - Document rationale and decision records
  - When to walk away while preserving the relationship

- **Solution architecture and reference patterns** — importance 4/5
  - Draw high-level solution architecture diagrams
  - Reference architectures for common AI use cases
  - Deployment patterns: cloud, VPC, and on-prem
  - Scaling and reliability patterns
  - Map architecture to customer infrastructure
  - Document architecture decisions as ADRs

- **Cost drivers and simple TCO** — importance 4/5
  - Identify cost drivers: compute, storage, tokens
  - Estimate unit economics per use case
  - Build simple TCO and ROI models
  - Compare TCO against alternatives and status quo
  - Present cost/benefit to finance stakeholders
  - Optimize cost through model and infra choices

- **Data residency/privacy/retention** — importance 4/5
  - Data residency and sovereignty requirements
  - Data classification and sensitivity handling
  - Retention schedules and deletion workflows
  - Privacy regulations: GDPR and CCPA
  - Data flows, subprocessors, and transfer mechanisms
  - Data processing agreements (DPAs)

- **Vertical domain compliance** — importance 4/5
  - Healthcare: HIPAA and business associate agreements
  - Finance: SOC, PCI, and regulatory controls
  - Public sector: FedRAMP and impact levels
  - Education: FERPA and student privacy
  - Mapping vertical controls to product features
  - Articulating compliance to domain buyers

- **Build vs buy/model-provider tradeoffs** — importance 4/5
  - Build vs buy decision framework
  - Open-source vs hosted model tradeoffs
  - Model provider selection: cost, quality, latency
  - Fine-tuning vs prompting vs RAG
  - Vendor lock-in and switching costs
  - Total cost and time-to-value comparison

- **Travel-heavy onsite delivery** — importance 1/5
  - Facilitating onsite workshops and kickoffs
  - Balancing travel with remote collaboration
  - Running onsite demos and executive briefings
  - Handing off from onsite delivery to remote support
  - Setting expectations for low-travel roles

**Interview questions**

1. Design a live demo for a logistics customer that proves value in under 10 minutes. What is your story arc? _(Demo storytelling and live prototype · OpenAI SE demo loop)_

2. Your demo fails halfway through in front of the CTO. What do you do? _(Demo storytelling and live prototype · Startup SE)_

3. How do you scope a pilot so its success is measurable within 90 days? _(Solution scoping and success metrics · Palantir FDE)_

4. Walk me through designing a webhook-based integration that must not drop or duplicate events. _(Enterprise integration: REST, webhooks, queues · Scale AI)_

5. Explain the difference between SAML SSO and OIDC, and when you'd recommend each. _(Identity plumbing: OAuth/SSO, SCIM/LDAP/AD · Enterprise SE interview)_

6. A customer's security team blocks the deal over 'LLM data leakage.' How do you respond? _(Compliance and security reviews · Anthropic pre-sales)_

7. What go/no-go criteria would you apply to a technically risky but high-value deal? _(Qualification/go-no-go · AWS SA)_

8. Sketch a solution architecture for a bank that cannot send data to a public API. _(Solution architecture and reference patterns · Startup FDE)_

9. Estimate the TCO of running a 10M-token-per-month AI workflow. What are the main cost drivers? _(Cost drivers and simple TCO · OpenAI Solutions Engineer)_

10. A German customer requires all data to stay in the EU and be deletable on request. What do you address? _(Data residency/privacy/retention · GDPR-focused SE)_

11. How does your compliance pitch differ for a hospital versus a fintech? _(Vertical domain compliance · Vertical SE interview)_

12. When would you recommend a customer build in-house versus buy, or use open-source models versus a hosted API? _(Build vs buy/model-provider tradeoffs · Trade-off interview)_

13. Describe running an onsite discovery workshop for a customer who prefers minimal travel. _(Travel-heavy onsite delivery · Low-travel delivery)_

### 2.3 · Implementation and handoff

**Syllabus**

- **Discovery to PoC to production** — importance 5/5
  - Run structured discovery: goals, constraints, current-state pain points
  - Define PoC scope with one crisp success and fail criterion
  - Timebox the PoC and name explicit go/no-go decision gates
  - Translate PoC learnings into a phased production rollout plan
  - Instrument observability and cost guardrails from day one
  - Sequence data, security, and compliance reviews before go-live
  - Manage scope creep and expectation drift across phases
  - Tell the discovery-to-production story with measurable outcomes

- **Integration testing with customer systems** — importance 4/5
  - Map integration points: APIs, SSO/identity, data sources, firewalls
  - Design contract tests and mock or stub strategies for third parties
  - Plan staging environments that mirror customer topology
  - Write end-to-end tests across auth, data sync, and error paths
  - Coordinate UAT with customer IT and business owners
  - Handle rate limits, retries, and idempotency in integrations
  - Reproduce interop failures from customer logs and traces

- **Acceptance criteria and success metrics** — importance 4/5
  - Convert discovery goals into testable, measurable acceptance criteria
  - Distinguish functional acceptance from business value metrics
  - Define leading indicators: adoption, latency, error rate, cost
  - Align metrics to customer KPIs and baseline before launch
  - Build a shared dashboard and review cadence with stakeholders
  - Write sign-off checklists and explicit exit criteria
  - Handle criteria drift and renegotiate scope transparently

- **Runbooks, handoff docs, enablement** — importance 4/5
  - Write runbooks: operations, troubleshooting, escalation, recovery
  - Document architecture, config, credentials, and dependencies
  - Run enablement sessions tailored to operator personas
  - Capture tribal knowledge into searchable, versioned docs
  - Define support tiers, SLAs, and ownership handoff
  - Practice runbook drills and tabletop incident walkthroughs
  - Keep handoff docs updated as product changes ship

- **Post-sale expansion and account context** — importance 3/5
  - Maintain an account context map: stakeholders, goals, politics
  - Track usage signals that indicate expansion opportunities
  - Run quarterly business reviews tied to realized value
  - Identify adjacent use cases and cross-sell or upsell paths
  - Build executive relationships and internal champions
  - Quantify ROI and renewals with before-and-after metrics
  - Hand off expansion leads without losing customer trust

- **Escalation and change management** — importance 3/5
  - Classify severity levels and route escalations correctly
  - Run incident bridges with clear roles and status cadence
  - Communicate during incidents with the right tone and timing
  - Apply change management: approval, rollout, and rollback plans
  - Write post-incident reviews and preventive action items
  - Negotiate realistic timelines with internal engineering
  - Manage customer anxiety and rebuild trust after incidents

- **Customer CI/CD and release coordination** — importance 3/5
  - Understand customer release windows, freezes, and approval gates
  - Coordinate version upgrades and backward compatibility
  - Plan canary and feature-flag rollouts in customer environments
  - Automate deployments against customer CI/CD systems
  - Track configuration drift between environments
  - Build rollback and data-migration safety into releases
  - Communicate release notes and breaking changes early

- **Building a new demo** — importance 1/5
  - Choose a demo narrative tied to a real customer problem
  - Stage realistic data and guard against embarrassing failures
  - Build a repeatable, scripted demo with graceful fallbacks
  - Timebox demo building and reuse existing assets
  - Practice delivery: pacing, storytelling, and Q&A handling
  - Tailor the demo to each audience persona and vertical

**Interview questions**

1. Walk me through how you would take an AI solution from a customer's initial problem statement to a production rollout. What are the key decision gates? _(Discovery to PoC to production · Palantir FDE loop)_

2. How do you scope a PoC so it produces a real go/no-go signal without overbuilding a throwaway? _(Discovery to PoC to production · Forward Deployed Engineer interview)_

3. A customer's SSO and firewall block your integration during testing. How do you diagnose and unblock it? _(Integration testing with customer systems · Solutions Engineer interview)_

4. How do you test integrations against customer systems you cannot fully control, such as a legacy ERP or on-prem database? _(Integration testing with customer systems · AI Solutions Engineer screen)_

5. A stakeholder says 'it works' but the business owner says it is not done. How do you define and enforce acceptance criteria? _(Acceptance criteria and success metrics · Enterprise delivery interview)_

6. How do you choose success metrics for a deployed AI product, and how do you baseline them before launch? _(Acceptance criteria and success metrics · Forward Deployed Engineer)_

7. What goes into a production handoff document, and how do you make sure the customer's team can run it without you? _(Runbooks, handoff docs, enablement · Pre-sales / solutions)_

8. You have run a customer's deployment for six months. How do you find expansion opportunities without hurting trust? _(Post-sale expansion and account context · Account / Solutions Engineering)_

9. A production incident occurs on a customer's account. Walk me through your escalation and communication plan. _(Escalation and change management · FDE incident roleplay)_

10. How do you manage a change that requires customer approval but also risks downtime? What is your rollout and rollback plan? _(Escalation and change management · Change management interview)_

11. The customer has strict change freezes and a custom CI/CD pipeline. How do you coordinate a release with them? _(Customer CI/CD and release coordination · Enterprise solutions interview)_

12. Describe how you would build a compelling demo for a new AI product when you have one week and limited data. _(Building a new demo · Sales engineering screen)_

13. How do you handle a customer who keeps expanding scope mid-implementation without increasing budget? _(Discovery to PoC to production · Delivery manager interview)_

14. Tell me about an integration that failed in production after you had tested it. What did you miss and how did you fix it? _(Integration testing with customer systems · Behavioral / debugging)_

### 3.1 · Containers, CI/CD, and infrastructure as code

**Syllabus**

- **Docker images, containers, Compose** — importance 5/5
  - Understand image vs container and the layered filesystem
  - Write multi-stage Dockerfiles with minimal base images
  - Manage build context, layer caching, and instruction ordering
  - Run containers: ports, env vars, volumes, restart policies
  - Compose multi-service apps with networks and dependencies
  - Debug containers: logs, exec, inspect, and health checks
  - Handle secrets, resource limits, and non-root users
  - Compare containers to VMs and choose the right abstraction

- **CI/CD pipelines** — importance 5/5
  - Define pipeline stages: lint, test, build, push, deploy
  - Trigger pipelines on push, pull request, and tag events
  - Cache dependencies and parallelize jobs for speed
  - Run tests in isolated, ephemeral environments
  - Automate image build, tagging, and registry push
  - Implement deployment strategies: rolling, canary, blue-green
  - Add gates: approvals, environments, and secret management
  - Measure pipeline reliability and recover from failures

- **Infrastructure as code / Terraform basics** — importance 4/5
  - Declare infrastructure as versioned, reviewable code
  - Understand the Terraform plan, apply, and destroy lifecycle
  - Use providers, resources, variables, and outputs
  - Manage state files and remote or backend state locking
  - Parameterize environments with workspaces and modules
  - Keep secrets out of state and source control
  - Automate Terraform runs inside CI/CD pipelines
  - Apply least-privilege IAM and detect configuration drift

- **Container registry and image hygiene** — importance 3/5
  - Choose registry options and authenticate securely
  - Tag images with semantic versions and immutable digests
  - Scan images for CVEs and enforce policy gates
  - Slim images: multi-stage builds, minimal bases, layer reuse
  - Sign images and verify provenance with SBOMs
  - Implement retention and garbage-collection policies
  - Audit registry access and enforce least-privilege pulls

- **Reproducible environment configuration** — importance 4/5
  - Pin exact dependency versions with lockfiles
  - Externalize config via environment variables and secret managers
  - Separate build-time args from runtime environment
  - Reproduce dev, staging, and prod parity with Compose profiles
  - Manage dotfiles, .env files, and config drift across teams
  - Use devcontainers or standardized tool images
  - Test reproducibility by rebuilding from a clean state
  - Version configuration and roll back safely

- **Swarm and deep container networking** — importance 1/5
  - Understand bridge, host, overlay, and macvlan networks
  - Inspect DNS and service discovery between containers
  - Map port publishing, iptables, and network namespaces
  - Deploy a Docker Swarm stack with services and replicas
  - Configure overlay networks and load balancing
  - Troubleshoot connectivity with netcat, dig, and tcpdump

**Interview questions**

1. What is the difference between a container and a VM, and when would you choose one over the other? _(Docker images, containers, Compose · Standard DevOps interview)_

2. How do you keep a Docker image small and secure? Walk me through multi-stage builds and base image selection. _(Docker images, containers, Compose · Docker interview)_

3. A container starts and immediately exits. How do you debug it? _(Docker images, containers, Compose · Docker debugging)_

4. Design a CI/CD pipeline for an ML model service: from code push to production, what stages and gates do you include? _(CI/CD pipelines · MLOps interview)_

5. How do you make a CI pipeline fast and deterministic? Talk about caching, parallelization, and isolation. _(CI/CD pipelines · Platform engineer interview)_

6. How do you implement canary or blue-green deployment in CI/CD, and how do you roll back? _(CI/CD pipelines · DevOps interview)_

7. What is Terraform state, and why must it be stored remotely and locked? _(Infrastructure as code / Terraform basics · HashiCorp-style interview)_

8. Explain terraform plan versus apply. What does plan tell you before it touches real infrastructure? _(Infrastructure as code / Terraform basics · IaC interview)_

9. How do you avoid committing secrets to Terraform or a Docker image, and how do you inject them at runtime? _(Infrastructure as code / Terraform basics · Security-focused interview)_

10. Your image scan reports a critical CVE in a base image. What is your remediation workflow? _(Container registry and image hygiene · Registry / security interview)_

11. What image tagging and retention strategy would you use to avoid 'latest' chaos and ballooning registry costs? _(Container registry and image hygiene · Registry hygiene interview)_

12. How do you guarantee that the environment your CI built is exactly what runs in production? Walk through reproducibility. _(Reproducible environment configuration · Reproducibility interview)_

13. Why pin versions and use lockfiles in a containerized Python app, and how do build args differ from runtime env vars? _(Reproducible environment configuration · Environment config interview)_

14. Explain how containers on the same Docker network resolve each other by name, and when overlay networks matter. _(Swarm and deep container networking · Docker networking interview)_

### 3.2 · Kubernetes and model serving

**Syllabus**

- **Kubernetes pods, deployments, services, ingress** — importance 5/5
  - Pods as smallest deployable unit and multi-container patterns (sidecar, init, ambassador)
  - Deployments, ReplicaSets, and declarative rollout/rollback semantics
  - Services and ClusterIP / NodePort / LoadBalancer / headless types
  - Ingress controllers, IngressClass, path and host routing, TLS termination
  - ConfigMaps, Secrets, resource requests and limits, pod lifecycle
  - Readiness, liveness, and startup probes plus graceful termination (preStop, terminationGracePeriod)
  - Namespaces, RBAC, NetworkPolicies, and multi-tenancy isolation
  - Debugging: kubectl logs/describe/events, port-forward, exec troubleshooting

- **Model serving and inference engineering** — importance 5/5
  - Serving patterns: online real-time, batch, streaming, and embedded inference
  - Model servers: Triton, vLLM, TGI, TensorFlow Serving, KServe
  - Request lifecycle: pre-processing, inference, post-processing, serialization
  - REST vs gRPC vs streaming interfaces and latency budgeting
  - GPU memory management and PagedAttention-style KV allocation
  - Concurrency, throughput vs latency trade-offs, SLO-driven serving
  - Cold start, model warm-up, and preloaded vs lazy-loaded weights
  - Serving frameworks for LLMs, diffusion, and traditional ML

- **Model registry and versioning** — importance 4/5
  - Model registry roles: storage, metadata, lineage, provenance, governance
  - Versioning strategies: semantic versions, aliases, tags, and stages
  - Tools: MLflow Model Registry, W&B Model Registry, Vertex AI Model Registry
  - Artifact storage backends and immutable model snapshots
  - Model cards, evaluation metadata, and approval workflows
  - Promotion stages: staging to canary to production

- **Batching, KV cache, quantization** — importance 4/5
  - Static vs dynamic batching and the latency-vs-throughput trade-off
  - Continuous (inflight) batching and request scheduling
  - KV cache mechanics, memory footprint, and PagedAttention
  - Prefix caching and prompt sharing to cut prefill cost
  - Quantization: INT8/FP8/FP4, GPTQ, AWQ, weight-only vs activation
  - KV cache quantization and its accuracy impact
  - Speculative decoding and token-level serving optimizations

- **GPU/accelerator scheduling** — importance 4/5
  - Node-level GPU allocation and the device plugin model
  - MIG partitioning, time-slicing, and fractional GPU sharing
  - Taints, tolerations, node selectors, and dedicated GPU node pools
  - Topology awareness, NUMA, NVLink, and multi-GPU placement
  - Cluster autoscaler vs Karpenter for GPU node scaling
  - GPU health, faults, preemption, and eviction behavior
  - Extended resources and nvidia.com/gpu requests

- **Autoscaling and rollout/rollback** — importance 4/5
  - HPA on CPU/memory/custom metrics and KEDA event-driven scaling
  - Scale-to-zero for GPU inference and cold-start latency budget
  - VPA and right-sizing for serving workloads
  - Rolling updates and maxUnavailable/maxSurge tuning
  - Blue-green and canary deployment strategies for models
  - Rollback safety, revision history, and traffic shifting (Argo Rollouts)
  - Readiness-gated rollout and health-based auto-abort

- **Multi-region serving** — importance 3/5
  - Active-active vs active-passive multi-region topologies
  - Global load balancing, GeoDNS, and latency-based routing
  - Data residency, sovereignty, and compliance placement
  - Model replication and weight distribution across regions
  - Cross-region consistency, failover, and RPO/RTO targets

- **CKA exam and deep cluster administration** — importance 2/5
  - CKA exam scope, cluster architecture, and kubectl fluency
  - etcd backup/restore and control plane maintenance
  - Kubeadm cluster upgrades and version skew policy
  - Network and CNI troubleshooting (Calico/Cilium)
  - Storage classes, PV/PVC, and CSI drivers
  - RBAC, certificate management, and cluster security hardening
  - Scheduling internals, kube-scheduler scoring, and custom schedulers

**Interview questions**

1. Walk me through the full lifecycle of a Kubernetes Deployment update, from kubectl apply to new pods receiving traffic. What happens if a new pod never becomes Ready? _(Kubernetes pods, deployments, services, ingress · Meta)_

2. Design a serving system for a 70B LLM that must hold p95 latency under 2 seconds at 100 QPS. Which serving framework, batching strategy, and GPU topology would you choose and why? _(Model serving and inference engineering · Anthropic)_

3. Explain the difference between a Service of type ClusterIP, NodePort, and LoadBalancer, and how Ingress fits in. When would you choose a headless Service? _(Kubernetes pods, deployments, services, ingress · Google)_

4. You deploy a new model version and latency spikes. How do you decide among continuous batching, larger batch size, and quantization to fix it, and what are the trade-offs? _(Batching, KV cache, quantization · OpenAI)_

5. How do you ensure a production model is reproducible from training run to deployed weights across teams and environments? Describe your registry and versioning strategy. _(Model registry and versioning · Databricks)_

6. Your GPU node pool will not schedule new pods even though GPUs show free. Walk me through your debugging process and the scheduling concepts involved. _(GPU/accelerator scheduling · NVIDIA)_

7. Design a canary rollout for a model behind a gateway with automatic rollback on p99 latency regression. Which primitives and metrics would you use? _(Autoscaling and rollout/rollback · Netflix)_

8. Compare MIG, time-slicing, and vGPU for sharing GPUs across inference workloads. When is each appropriate? _(GPU/accelerator scheduling · AWS)_

9. Explain how the KV cache works in transformer inference and why it dominates memory at long context. How does PagedAttention change serving economics? _(Batching, KV cache, quantization · Anthropic)_

10. Your service is deployed in two regions and one fails during peak traffic. Describe your failover strategy, including how you keep latency and consistency acceptable. _(Multi-region serving · Stripe)_

11. A pod keeps crash-looping only after running for 40 minutes. What probes and lifecycle signals would you use to diagnose and prevent this? _(Kubernetes pods, deployments, services, ingress · DoorDash)_

12. Compare Triton Inference Server, vLLM, and TGI for LLM serving. What are the key architectural differences and when does each win? _(Model serving and inference engineering · Scale AI)_

13. How would you upgrade a Kubernetes cluster from 1.28 to 1.30 with zero downtime for a stateful inference workload, and what is your etcd backup strategy? _(CKA exam and deep cluster administration · CKA exam)_

### 3.3 · Observability, reliability, and cost

**Syllabus**

- **Metrics, logs, traces, alerting** — importance 5/5
  - Three pillars and their use cases: metrics, logs, distributed traces
  - RED vs USE methods and the golden signals (latency, traffic, errors, saturation)
  - Prometheus architecture, metric types, and PromQL fundamentals
  - Structured logging, log aggregation, and correlation IDs
  - Distributed tracing with OpenTelemetry spans and context propagation
  - Alerting on symptoms not causes; SLO burn-rate alerts
  - Dashboards, alert routing, and on-call runbooks (Grafana)

- **Eval gates in CI** — importance 5/5
  - Offline vs online evaluation and dataset contamination concerns
  - Golden datasets, unit evals, and regression test suites for LLMs
  - Metrics: accuracy, BLEU/ROUGE, embedding similarity, LLM-as-judge
  - Gating thresholds, statistical significance, and noise control
  - CI integration: eval jobs on every PR and model change
  - Storing eval results, artifact lineage, and audit trails
  - Continuous evaluation in staging and via shadow traffic

- **LLM tracing and token/cost monitoring** — importance 5/5
  - Trace structure: spans for each LLM call, prompt, completion, latency
  - Tools: LangSmith, Langfuse, Phoenix, Weights & Biases
  - Token counting, input/output pricing, and per-request cost attribution
  - Prompt/response capture, versioning, and drift detection
  - Latency breakdown: TTFT, tokens/sec, and inter-token latency
  - Monitoring quality: hallucination, refusal, and output regressions
  - Budgeting, rate limits, and cost anomaly detection

- **Cost/GPU FinOps and capacity** — importance 5/5
  - GPU cost models: on-demand, reserved, spot, and committed use
  - Utilization metrics: GPU utilization vs memory utilization vs MFU
  - Idle resource detection, rightsizing, and autoscaling policies
  - Chargeback, showback, and cost allocation by team and model
  - Spot instance management and preemption handling
  - Capacity planning: demand forecasting and headroom
  - Multi-cloud/hybrid arbitrage and workload placement

- **SLOs, p95/p99, incident response, postmortems** — importance 4/5
  - SLOs, SLIs, SLAs, and error budgets defined
  - Percentiles: p50/p95/p99 vs mean and why tails matter
  - Choosing SLIs and setting realistic SLO targets
  - Burn rate alerts and error budget policy
  - Incident response: severity, roles, comms, blameless culture
  - Postmortems: timeline, root cause, action items, follow-up

- **Data/eval pipelines (Airflow)** — importance 4/5
  - Workflow orchestration: DAGs, tasks, dependencies, scheduling
  - Airflow architecture: scheduler, workers, metadata DB, executors
  - Data pipelines for feature engineering and dataset refresh
  - Eval pipelines: nightly and on-demand evaluation runs
  - Retries, backfill, idempotency, and data lineage
  - Airflow operators, sensors, XComs, and dynamic DAGs
  - Alternatives: Prefect, Dagster, and event-driven orchestration

- **Reliability: timeouts, queues, backpressure** — importance 4/5
  - Timeout patterns: per-call, retry budget, and deadline propagation
  - Retries with exponential backoff, jitter, and idempotency keys
  - Circuit breakers, bulkheads, and failure isolation
  - Queues and async processing; at-least-once vs at-most-once
  - Backpressure: rate limiting, load shedding, and admission control
  - Bounded queues, thread pools, and graceful degradation
  - Dead letter queues and poison message handling

- **Load testing, failure injection, rollback** — importance 4/5
  - Load testing tools: k6, Locust, JMeter, and generative load
  - Traffic shaping: ramp-up, soak, spike, and capacity tests
  - Chaos engineering: fault injection, pod/zone kills, latency injection
  - Dependency failure injection and graceful degradation validation
  - Performance regression budgets in CI
  - Rollback decision criteria and automated rollback triggers
  - Game days and disaster recovery drills

- **Advanced GPU cluster tuning** — importance 2/5
  - GPU cluster architecture: InfiniBand/RoCE and leaf-spine topology
  - NCCL tuning, ring vs tree algorithms, and all-reduce optimization
  - CUDA streams, kernel fusion, and memory bandwidth optimization
  - GPU Direct RDMA and storage-to-GPU data paths
  - Multi-node training scaling and gradient synchronization
  - Cluster-level performance profiling and bottleneck analysis

**Interview questions**

1. How do you decide what to alert on? Walk me through turning a p95 latency SLO into an actionable alerting policy. _(SLOs, p95/p99, incident response, postmortems · Google SRE)_

2. A user reports slow responses, but dashboards show average latency is fine. What is likely happening and how do you find it? _(Metrics, logs, traces, alerting · Datadog)_

3. Design an eval gate that blocks a model deploy in CI. What metrics, datasets, and thresholds avoid both regressions and false alarms? _(Eval gates in CI · OpenAI)_

4. Your LLM app's cost doubled this month but usage stayed flat. How do you trace and attribute the cost increase? _(LLM tracing and token/cost monitoring · LangChain)_

5. How do you trace a single user request through a multi-step LLM agent system, and what do you capture to debug latency and quality? _(LLM tracing and token/cost monitoring · Anthropic)_

6. GPUs show 90% utilization but your serving is over-provisioned. Explain the gap and how you would measure real efficiency. _(Cost/GPU FinOps and capacity · NVIDIA)_

7. Design an Airflow pipeline that retrains and evaluates a model nightly and promotes it only if it beats the current champion. What failure modes do you handle? _(Data/eval pipelines (Airflow) · Airbnb)_

8. Explain retries, timeouts, and circuit breakers and how they interact. Why can naive retries make an incident worse? _(Reliability: timeouts, queues, backpressure · Netflix)_

9. How would you load test a new inference endpoint before launch? Describe the test types and what thresholds would trigger a no-go. _(Load testing, failure injection, rollback · Amazon)_

10. Describe how you would run a chaos experiment against a production inference service without causing a real outage. What do you measure? _(Load testing, failure injection, rollback · Gremlin)_

11. What is the difference between an SLO and an SLA? Give an example where meeting your SLA still means you are failing your users. _(SLOs, p95/p99, incident response, postmortems · Google SRE)_

12. How does continuous batching affect your latency metrics, and which percentile would you watch for token generation vs first token? _(Metrics, logs, traces, alerting · Together AI)_

13. You need to cut GPU spend 30% without degrading p99 latency. What levers do you pull and in what order? _(Cost/GPU FinOps and capacity · Scale AI)_

14. What does MFU mean, and how would you diagnose a training cluster running at 20% MFU? _(Advanced GPU cluster tuning · NVIDIA)_

### 4.1 · Architecture, security, and governance

**Syllabus**

- **LLM/GenAI architecture and reference architectures** — importance 5/5
  - Transformer fundamentals: tokenization, attention, decoding strategies
  - Prompting patterns: few-shot, chain-of-thought, ReAct, tool calling
  - RAG reference architecture: ingestion, indexing, retrieval, generation
  - Agentic architecture patterns: planner-executor, multi-agent orchestration
  - Model serving: vLLM/TGI, batching, KV cache, quantization
  - Enterprise GenAI reference architecture: gateway, guardrails, observability plane
  - Context engineering and long-context strategies
  - Decision framework: prompting vs RAG vs fine-tuning

- **Customer-facing/pre-sales technical work** — importance 5/5
  - Discovery meetings and requirements elicitation techniques
  - Demo building and storytelling with customer data
  - Scoping a technical proof-of-concept with success criteria
  - Handling objections and competitive positioning
  - Whiteboarding and live solution sketching
  - RFI/RFP technical responses and scoring rubrics
  - Pre-sales effort estimation and delivery handoff

- **Cloud architecture (one cloud deep)** — importance 5/5
  - Cloud fundamentals: compute, storage, networking, IAM
  - AWS deep dive: EC2, S3, Lambda, SageMaker, Bedrock
  - Networking: VPC, subnets, routing, peering, PrivateLink, endpoints
  - Managed AI services: Bedrock, SageMaker endpoints, model hosting
  - Infrastructure as Code with Terraform and CloudFormation
  - Cost optimization, autoscaling, high availability, disaster recovery
  - Landing zones and multi-account governance
  - Observability: CloudWatch, X-Ray, Cost Explorer

- **Security/GRC, IAM/RBAC, SSO/OIDC/SCIM** — importance 5/5
  - Shared responsibility model and defense in depth
  - IAM: roles, policies, least privilege, attribute-based access
  - RBAC vs ABAC vs ReBAC design patterns
  - SSO protocols: SAML, OIDC, OAuth 2.0 flows
  - SCIM provisioning and deprovisioning
  - Data security: encryption at rest and in transit, KMS, key management
  - AI-specific security: prompt injection, data exfiltration, model access
  - GRC frameworks and security control mapping

- **Evaluation methodology and success metrics** — importance 5/5
  - Offline vs online evaluation distinction
  - LLM eval metrics: faithfulness, relevance, precision, recall
  - Human evaluation and LLM-as-a-judge
  - Building golden datasets and eval harnesses
  - Business KPIs and ROI measurement
  - A/B testing and canary rollout for models
  - Guardrail and safety evaluation
  - Defining success criteria before the PoC starts

- **Executive communication and workshops** — importance 5/5
  - Executive storytelling and value framing
  - Building a business case and ROI narrative
  - Executive whiteboarding and workshop facilitation
  - Presenting architecture to the C-suite without jargon
  - Communicating technical risk clearly
  - Art-of-the-possible workshops and vision setting
  - Steering committee status reporting
  - Stakeholder mapping and influence

- **Discovery → qualification → go/no-go** — importance 5/5
  - Discovery frameworks: MEDDIC, BANT, SPIN
  - Requirements elicitation techniques
  - Technical feasibility assessment
  - Qualification criteria and scoring model
  - Building go/no-go decision templates
  - Risk assessment and mitigation identification
  - Identifying champions, blockers, and decision makers
  - Documenting assumptions and constraints

- **SOW/reference architecture/discovery templates** — importance 5/5
  - Statement of Work structure: scope, deliverables, assumptions
  - Reference architecture diagram standards and tools
  - Discovery questionnaire templates
  - Effort estimation and pricing models
  - Contract redlines and legal review basics
  - Architecture documentation templates: HLD and LLD
  - Reusable asset library and IP reuse
  - Acceptance criteria and exit criteria definition

- **RAG and agents in enterprise architecture** — importance 4/5
  - RAG pipeline components and enterprise architecture
  - Vector database and embedding model selection
  - Chunking strategies and hybrid search
  - Reranking and retrieval quality
  - Agent frameworks: tool use, planning, memory
  - Multi-agent orchestration patterns
  - Integrating agents with existing enterprise systems
  - Guardrails and human-in-the-loop for agents

- **Python prototyping** — importance 4/5
  - Python data structures and standard library essentials
  - LLM SDKs: OpenAI, Anthropic, LangChain, LlamaIndex
  - Building an end-to-end RAG prototype
  - API integration and error handling
  - Scripting an evaluation harness
  - Notebooks for demos and PoCs
  - Streaming, async, and batching patterns
  - Packaging and reproducibility with venv and requirements

- **Vertical domain compliance (HIPAA, financial, model risk)** — importance 4/5
  - HIPAA compliance for GenAI in healthcare
  - PHI handling, BAAs, and data de-identification
  - Financial model risk management (SR 11-7)
  - SOX, GLBA, and PCI DSS for AI systems
  - AI-specific regulation: EU AI Act, NIST AI RMF
  - Data residency and sovereignty requirements
  - Auditability and model documentation
  - Mapping compliance requirements to architecture controls

- **Certifications and PhD** — importance 2/5
  - AWS Certified Solutions Architect (Associate and Professional)
  - Cloud AI certifications: Bedrock, Azure AI Engineer
  - Security certifications: CISSP, CCSP, CISA
  - TOGAF and enterprise architecture certification
  - PhD relevance: research depth vs industry impact
  - Choosing the right certification path for an AI architect

**Interview questions**

1. Walk me through how you would design an enterprise RAG architecture for a regulated customer. Where do guardrails, observability, and access control live? _(LLM/GenAI architecture and reference architectures · AWS SA interview)_

2. A prospect asks why they should build on your platform instead of just calling the OpenAI API directly. How do you handle that objection? _(Customer-facing/pre-sales technical work · OpenAI Solutions Architect)_

3. Design a multi-account AWS landing zone for a GenAI workload, including networking and Bedrock access. What are the key decisions? _(Cloud architecture (one cloud deep) · AWS SA loop)_

4. How would you implement SSO with OIDC and SCIM provisioning for a SaaS AI product used by a Fortune 500 customer? _(Security/GRC, IAM/RBAC, SSO/OIDC/SCIM · Enterprise SA interview)_

5. How do you define success for a GenAI proof-of-concept, and which offline and online metrics would you track? _(Evaluation methodology and success metrics · Anthropic solutions interview)_

6. Explain to a CFO in plain language why this GenAI initiative costs a given amount and how you will measure its ROI. _(Executive communication and workshops · Consulting SA interview)_

7. Discovery shows a client has poor data quality and a high-risk use case. Walk me through your go/no-go decision. _(Discovery → qualification → go/no-go · Deloitte AI Architect)_

8. What belongs in a Statement of Work for an AI build engagement, and how do you protect against scope creep? _(SOW/reference architecture/discovery templates · Consulting engagement lead)_

9. Describe the components of a production RAG system and where retrieval quality typically breaks down. _(RAG and agents in enterprise architecture · Microsoft SA interview)_

10. Prototype a simple RAG pipeline in Python that ingests a PDF, chunks it, embeds it, and answers a query with citations. _(Python prototyping · Live-coding SA loop)_

11. How do HIPAA and model risk management (SR 11-7) change the architecture of a GenAI solution? _(Vertical domain compliance (HIPAA, financial, model risk) · Regulated-industry SA interview)_

12. Which certifications do you hold, and how have they shaped a specific architecture decision you made? _(Certifications and PhD · Partner SA screening)_

### 4.2 · Cost, operating model, and delivery

**Syllabus**

- **TCO and capacity planning** — importance 5/5
  - TCO components: compute, storage, tokens, labor
  - GPU vs managed API cost modeling
  - Token economics and pricing model comparison
  - Capacity planning: throughput, latency, concurrency
  - Cost optimization levers: caching, quantization, routing
  - FinOps practices and cost allocation with tagging
  - ROI and unit economics of GenAI features
  - Scaling headroom and burst capacity planning

- **Architecture decision records and stakeholder communication** — importance 5/5
  - ADR purpose and structure: context, decision, consequences
  - Writing ADRs with templates such as MADR
  - Decision framing: options, trade-offs, constraints
  - Communicating decisions to technical stakeholders
  - Managing dissent and building consensus
  - ADR lifecycle and versioning
  - Architecture review boards and governance
  - Documenting rationale for future teams

- **Operating model, monitoring, support** — importance 4/5
  - Target operating model design: roles and RACI
  - MLOps/LLMOps lifecycle management
  - LLM observability, quality, and drift monitoring
  - Incident management and runbooks for AI
  - Support tiers and SLAs
  - Model retraining and refresh cycles
  - Cost and usage monitoring dashboards
  - Continuous evaluation in production

- **Build vs buy and integration** — importance 4/5
  - Build vs buy decision framework
  - Evaluating vendor vs open-source vs in-house
  - API-first vs self-hosted model trade-offs
  - Integration patterns: APIs, webhooks, event-driven
  - Middleware and orchestration layer selection
  - Vendor lock-in and exit strategy
  - Licensing and open-source compliance
  - Total cost of ownership in build vs buy

- **Rollout, migration, rollback** — importance 4/5
  - Phased rollout: canary, blue-green, feature flags
  - Migration planning and data migration
  - Rollback and forward-fix strategies
  - Model versioning and promotion workflows
  - Cutover planning and communications
  - Testing in production: shadow and dark launch
  - User training and adoption
  - Post-migration validation and stabilization

- **Post-sale expansion and delivery scope** — importance 3/5
  - Land-and-expand strategy
  - Identifying expansion opportunities
  - Delivery scope management and change control
  - Account health and success metrics
  - Upsell and cross-sell technical discovery
  - Building referenceable success stories
  - Renewal and QBR technical support

- **Multiple certifications** — importance 1/5
  - Stacking cloud and security certifications
  - Certification roadmap for AI architects
  - Balancing breadth vs depth of certifications
  - Maintaining certifications and CPE credits
  - Leveraging certifications for pre-sales credibility

**Interview questions**

1. Estimate the TCO of a fine-tuned model served on GPUs versus a managed API for ten million requests a month, and when would you choose each? _(TCO and capacity planning · AWS SA interview)_

2. Show me an Architecture Decision Record you have written. What made the decision hard, and what did you document? _(Architecture decision records and stakeholder communication · Enterprise architecture interview)_

3. Design the operating model for running a GenAI application in production. Who owns model quality, incidents, and cost? _(Operating model, monitoring, support · Microsoft SA loop)_

4. Build vs buy: a customer wants a custom fine-tuned model but could use a managed foundation model with RAG. How do you decide? _(Build vs buy and integration · Anthropic solutions interview)_

5. You are migrating a legacy search system to GenAI. Describe your rollout and rollback strategy. _(Rollout, migration, rollback · Consulting delivery interview)_

6. After a successful PoC, how do you expand into a broader account while protecting delivery scope? _(Post-sale expansion and delivery scope · Pre-sales to delivery SA)_

7. Which certifications are worth pursuing for an AI Architect, and in what order? _(Multiple certifications · Partner screening)_

8. A vendor's managed service would accelerate delivery but creates lock-in. Walk me through your trade-off analysis. _(Build vs buy and integration · Enterprise SA interview)_

9. How do you capacity-plan for a GenAI feature that may go viral, and what monitoring triggers scaling or rollback? _(TCO and capacity planning · AWS SA loop)_

10. How would you communicate a cost overrun or missed SLA to a steering committee without losing trust? _(Architecture decision records and stakeholder communication · Consulting engagement lead)_

11. What does your monitoring and incident response look like when LLM outputs drift or produce harmful responses in production? _(Operating model, monitoring, support · OpenAI SA interview)_
