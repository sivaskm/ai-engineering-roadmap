(function (global) {
  "use strict";

  global.RoadmapNotebookViewer.init({
    chapterDir: "chapter-1.1",
    ghStorageKey: "chapter-1-1-github-prefix",
    defaultNb: "colabs/01_fastapi_pydantic_foundations.ipynb",
    nbBlogMap: {
      "colabs/01_fastapi_pydantic_foundations.ipynb": "01-fastapi-typed-endpoints.html",
      "colabs/02_testing_fastapi_and_llm_mocks.ipynb": "03-unit-integration-tests.html",
      "colabs/03_async_streaming_retries_ratelimit.ipynb": "04-async-streaming-timeouts.html",
      "colabs/04_secrets_logging_and_docker_configs.ipynb": "06-api-keys-secrets.html",
      "colabs/05_asyncio_internals_and_k8s_optional.ipynb": "09-deep-asyncio-internals.html"
    }
  });
}(window));
