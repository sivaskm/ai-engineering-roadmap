# Chapter 1.2: LLM Application Fundamentals

A local, W3Schools-style tutorial plus Colab notebooks for the Chapter 1.2 topics.

## Open the tutorial

You can open `index.html` directly in a browser. For consistent local serving:

```powershell
cd C:\Users\sksiv\Workspace\Learnings\chapter-1.2
python -m http.server 8001
```

Then open: `http://localhost:8001`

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

- `01_llm_api_prompts_structured.ipynb` — normalized multi-provider envelope, async semaphore retries, KV-cache prompt builder, strict Pydantic schemas & reasoning-field ordering, repair loop.
- `02_tool_calling_and_evals.ipynb` — strict tool schemas, parallel dispatch, RBAC + HITL approvals, idempotency, cycle guard, prompt-injection security test, trajectory evals.
- `03_tokens_latency_cost_caching_fallback.ipynb` — prefill/decode latency, reasoning tokens, prefix-cache hit/miss, semantic-cache pitfalls, circuit breaker & fallback routing.
- `04_rag_vs_finetuning_vs_deterministic.ipynb` — 4-tier architecture selector, extractive RAG with abstention, prompt-vs-distillation breakeven calculator, JSONL hygiene audit.
- `05_multimodal_and_frameworks_optional.ipynb` — optional lab for image tile/patch token math, PDF vs OCR cost, MIME/EXIF guard, and thin SDK/gateway adapter swapping.

### Run in Colab

1. Open [Google Colab](https://colab.research.google.com/).
2. Choose `File → Upload notebook` and upload one of the `.ipynb` files.
3. Run cells from top to bottom.
4. By default, notebooks run in **mock mode** and need no API key.
5. Optional real API mode: add `OPENAI_API_KEY` in Colab Secrets (or environment) and optionally `OPENAI_MODEL`. Provider APIs differ; adapt the call shape to your provider.

## Interview questions

Each core topic page has:

- A "what you must know" checklist
- Concept explanations and code examples
- Company-reported questions from public interview reports, with source links and answer hints
- General interview questions with expandable answers
- A quick revision box and common mistakes

Company attribution is shown only where a public source explicitly attributes the question. Treat these as reported signals, not official company question banks.
