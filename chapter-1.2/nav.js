(function (global) {
  "use strict";

  global.RoadmapChapterNav.init({
    chapterCode: "1.2",
    chapterId: "ch-1-2",
    chapterDir: "chapter-1.2",
    chapterTitle: "Chapter 1.2",
    brandTitle: "LLM Fundamentals",
    sideHeadTitle: "LLM Application Fundamentals",
    sideHeadSubtitle: "Chapter 1.2 · Interview-ready",
    sectionLabel: "Section 1.2",
    topics: [
      { id: "index", topicId: null, file: "index.html", num: "1.2", title: "Chapter overview", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
      { id: "01", topicId: "1-2-t1", file: "01-llm-api-integration.html", num: "1.2.1", title: "LLM API & SDK integration", nb: "colabs/01_llm_api_prompts_structured.ipynb", groupLabel: "Core topics" },
      { id: "02", topicId: "1-2-t3", file: "02-prompt-context-engineering.html", num: "1.2.2", title: "Prompt & context engineering", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
      { id: "03", topicId: "1-2-t4", file: "03-structured-outputs.html", num: "1.2.3", title: "Structured outputs & JSON schema", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
      { id: "04", topicId: "1-2-t2", file: "04-tool-calling.html", num: "1.2.4", title: "Tool calling & function schemas", nb: "colabs/02_tool_calling_and_evals.ipynb" },
      { id: "05", topicId: "1-2-t5", file: "05-token-latency-cost.html", num: "1.2.5", title: "Token, latency & cost budgets", nb: "colabs/03_tokens_latency_cost_caching_fallback.ipynb" },
      { id: "06", topicId: "1-2-t6", file: "06-caching-batching-fallback.html", num: "1.2.6", title: "Caching, batching & fallbacks", nb: "colabs/03_tokens_latency_cost_caching_fallback.ipynb" },
      { id: "07", topicId: "1-2-t7", file: "07-rag-vs-fine-tuning-vs-deterministic.html", num: "1.2.7", title: "RAG vs fine-tuning vs deterministic logic", nb: "colabs/04_rag_vs_finetuning_vs_deterministic.ipynb" },
      { id: "08", topicId: "1-2-t8", file: "08-multimodal-optional.html", num: "1.2.8", title: "Multimodal features (optional)", nb: "colabs/05_multimodal_and_frameworks_optional.ipynb", groupLabel: "Optional" },
      { id: "09", topicId: "1-2-t9", file: "09-frameworks-optional.html", num: "1.2.9", title: "Framework shortcuts (optional)", nb: "colabs/05_multimodal_and_frameworks_optional.ipynb" }
    ],
    notebooks: [
      { file: "colabs/01_llm_api_prompts_structured.ipynb", title: "API, prompting & structured outputs" },
      { file: "colabs/02_tool_calling_and_evals.ipynb", title: "Tool calling, schemas & agent loop" },
      { file: "colabs/03_tokens_latency_cost_caching_fallback.ipynb", title: "Tokens, cost, caching & fallback" },
      { file: "colabs/04_rag_vs_finetuning_vs_deterministic.ipynb", title: "RAG vs fine-tuning decision lab" },
      { file: "colabs/05_multimodal_and_frameworks_optional.ipynb", title: "Multimodal & framework adapters (opt.)" }
    ],
    sideFootHtml: 'Notebooks 1–2 use <span class="mono">OPENAI_API_KEY</span> in Colab Secrets; Notebooks 3–5 run pure Python with no key.'
  });
}(window));
