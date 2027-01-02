(function (global) {
  "use strict";

  global.RoadmapNotebookViewer.init({
    chapterDir: "chapter-1.2",
    ghStorageKey: "chapter-1-2-github-prefix",
    defaultNb: "colabs/01_llm_api_prompts_structured.ipynb",
    nbBlogMap: {
      "colabs/01_llm_api_prompts_structured.ipynb": "01-llm-api-integration.html",
      "colabs/02_tool_calling_and_evals.ipynb": "04-tool-calling.html",
      "colabs/03_tokens_latency_cost_caching_fallback.ipynb": "05-token-latency-cost.html",
      "colabs/04_rag_vs_finetuning_vs_deterministic.ipynb": "07-rag-vs-fine-tuning-vs-deterministic.html",
      "colabs/05_multimodal_and_frameworks_optional.ipynb": "08-multimodal-optional.html"
    }
  });
}(window));
