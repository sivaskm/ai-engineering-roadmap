window.registerRoadmapPhase({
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
});
