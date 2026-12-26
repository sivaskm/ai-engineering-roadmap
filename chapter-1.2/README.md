# Chapter 1.2: LLM Application Fundamentals

A local, W3Schools-style tutorial plus Colab notebooks for the Chapter 1.2 topics.

## Open the tutorial

Serve from the repository root so links back to the Roadmap Tracker (`../roadmap-app/`) work cleanly:

```powershell
cd C:\Users\sksiv\Workspace\Learnings\ai-engineering-roadmap
python -m http.server 8001
```

Then open:
- Roadmap App: `http://localhost:8001/roadmap-app/`
- Chapter 1.2 Hub: `http://localhost:8001/chapter-1.2/`

## Topics

1. 1.2.1 LLM API & SDK integration — 5/5
2. 1.2.2 Prompt & context engineering — 4/5
3. 1.2.3 Structured outputs & JSON schema validation — 4/5
4. 1.2.4 Tool calling & function schemas — 5/5
5. 1.2.5 Token, latency & cost budgets — 4/5
6. 1.2.6 Caching, batching & fallback models — 4/5
7. 1.2.7 RAG vs fine-tuning vs deterministic logic — 4/5
8. 1.2.8 Multimodal features (optional) — 2/5
9. 1.2.9 Framework shortcuts (optional) — 2/5

## Colab notebooks

Located in `colabs/`:

- `01_llm_api_prompts_structured.ipynb` — `responses.create` + transient retry guard, streaming deltas, `<context>` tag escaping + budget packing, strict Pydantic parsing (`evidence_summary` first), and bounded fence stripping + repair.
- `02_tool_calling_and_evals.ipynb` — strict tool schemas, tenant RBAC + HITL approvals, idempotency deduplication, safe JSON/cycle guards, final-step `tool_choice="none"`, and prompt-injection trajectory evals.
- `03_tokens_latency_cost_caching_fallback.ipynb` — cached + reasoning + Batch API costs, TTFT/TPOT p95 latency, tenant-isolated TTL cache store, semantic negation trap, batch `custom_id` recovery, and circuit-breaker failover.
- `04_rag_vs_finetuning_vs_deterministic.ipynb` — 4-tier architecture selector, ACL-filtered extractive RAG with abstention, prefix-cached prompt vs. distillation breakeven, and JSONL leakage audit.
- `05_multimodal_and_frameworks_optional.ipynb` — optional lab for image tile/patch token math, PDF/video token budgets, upload MIME/size guard, and runnable `LLMGateway` adapter swapping.

### Run in Colab

1. Open [Google Colab](https://colab.research.google.com/) (or click **Notebook** in the roadmap app).
2. Run cells from top to bottom.
3. Notebooks 1–2 use `OPENAI_API_KEY` in Colab Secrets; Notebooks 3–5 are pure Python and require no API key.

## Interview questions

Each core topic page has:

- A "what you must know" checklist
- Concept explanations and code examples
- Company-reported questions from public interview reports, with source links and answer hints
- General interview questions with expandable answers
- A quick revision box and common mistakes

Company attribution is shown only where a public source explicitly attributes the question. Treat these as reported signals, not official company question banks.
