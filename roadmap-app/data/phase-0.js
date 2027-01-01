window.registerRoadmapPhase({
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
});
