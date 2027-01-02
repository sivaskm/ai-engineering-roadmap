(function (global) {
  "use strict";

  global.RoadmapChapterNav.init({
    chapterCode: "1.1",
    chapterId: "ch-1-1",
    chapterDir: "chapter-1.1",
    chapterTitle: "Chapter 1.1",
    brandTitle: "Backend Hardening",
    sideHeadTitle: "Production API & Backend Hardening",
    sideHeadSubtitle: "Chapter 1.1 · Interview-ready",
    sectionLabel: "Section 1.1",
    topics: [
      { id: "index", topicId: null, file: "index.html", num: "1.1", title: "Chapter overview", nb: "colabs/01_fastapi_pydantic_foundations.ipynb" },
      { id: "01", topicId: "1-1-t1", file: "01-fastapi-typed-endpoints.html", num: "1.1.1", title: "Python + FastAPI typed endpoints", nb: "colabs/01_fastapi_pydantic_foundations.ipynb", groupLabel: "Core topics" },
      { id: "02", topicId: "1-1-t2", file: "02-pydantic-validation.html", num: "1.1.2", title: "Pydantic v2 validation & schemas", nb: "colabs/01_fastapi_pydantic_foundations.ipynb" },
      { id: "03", topicId: "1-1-t3", file: "03-unit-integration-tests.html", num: "1.1.3", title: "Unit & integration testing", nb: "colabs/02_testing_fastapi_and_llm_mocks.ipynb" },
      { id: "04", topicId: "1-1-t4", file: "04-async-streaming-timeouts.html", num: "1.1.4", title: "Async, streaming & timeouts", nb: "colabs/03_async_streaming_retries_ratelimit.ipynb" },
      { id: "05", topicId: "1-1-t5", file: "05-errors-retries-ratelimits.html", num: "1.1.5", title: "Errors, retries & rate limiting", nb: "colabs/03_async_streaming_retries_ratelimit.ipynb" },
      { id: "06", topicId: "1-1-t6", file: "06-api-keys-secrets.html", num: "1.1.6", title: "API keys & secrets handling", nb: "colabs/04_secrets_logging_and_docker_configs.ipynb" },
      { id: "07", topicId: "1-1-t7", file: "07-structured-logs-request-ids.html", num: "1.1.7", title: "Structured logs & request IDs", nb: "colabs/04_secrets_logging_and_docker_configs.ipynb" },
      { id: "08", topicId: "1-1-t8", file: "08-docker-compose-containers.html", num: "1.1.8", title: "Docker images & Compose", nb: "colabs/04_secrets_logging_and_docker_configs.ipynb" },
      { id: "09", topicId: "1-1-t9", file: "09-deep-asyncio-internals.html", num: "1.1.9", title: "Deep asyncio internals (optional)", nb: "colabs/05_asyncio_internals_and_k8s_optional.ipynb", groupLabel: "Optional / Skip for now" },
      { id: "10", topicId: "1-1-t10", file: "10-microservices-kubernetes-optional.html", num: "1.1.10", title: "Microservices & Kubernetes (skip)", nb: "colabs/05_asyncio_internals_and_k8s_optional.ipynb" }
    ],
    notebooks: [
      { file: "colabs/01_fastapi_pydantic_foundations.ipynb", title: "FastAPI & Pydantic v2 foundations" },
      { file: "colabs/02_testing_fastapi_and_llm_mocks.ipynb", title: "Pytest, TestClient & respx mocks" },
      { file: "colabs/03_async_streaming_retries_ratelimit.ipynb", title: "Async SSE, retries & rate limits" },
      { file: "colabs/04_secrets_logging_and_docker_configs.ipynb", title: "Secrets, JSON logs & Dockerfiles" },
      { file: "colabs/05_asyncio_internals_and_k8s_optional.ipynb", title: "Asyncio internals & K8s (opt.)" }
    ],
    sideFootHtml: "All 5 notebooks run pure Python, FastAPI, Pydantic, and pytest in Google Colab with zero API keys required."
  });
}(window));
