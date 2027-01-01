window.registerRoadmapPhase({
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
});
