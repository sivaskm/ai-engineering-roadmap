# Chapter 1.1: Production API & Backend Hardening

A progressive, interview-focused tutorial series and five runnable Colab notebooks covering Chapter 1.1.

## Open the tutorial

Serve from the repository root so links back to the Roadmap Tracker (`../roadmap-app/`) work cleanly:

```powershell
cd C:\Users\sksiv\Workspace\Learnings\ai-engineering-roadmap
python -m http.server 8001
```

Then open:
- Roadmap App: `http://localhost:8001/roadmap-app/`
- Chapter 1.1 Hub: `http://localhost:8001/chapter-1.1/`

## Topics

1. `1.1.1` Python + FastAPI typed endpoints — 5/5
2. `1.1.2` Pydantic / request-response validation — 5/5
3. `1.1.3` Unit and integration tests — 4/5
4. `1.1.4` Async, streaming, timeouts — 4/5
5. `1.1.5` Error handling, retries, rate limiting — 4/5
6. `1.1.6` API keys and secrets handling — 4/5
7. `1.1.7` Structured logs with request IDs — 4/5
8. `1.1.8` Docker images, Compose, containers — 4/5
9. `1.1.9` Deep asyncio / event-loop internals (optional) — 2/5
10. `1.1.10` Microservices and Kubernetes at this stage (skip for now) — 1/5

## Colab notebooks

Located in `colabs/` — all five run with zero paid API keys:

- `01_fastapi_pydantic_foundations.ipynb` — Typed FastAPI CRUD + `Depends`/`lifespan`, OpenAPI schema check, Pydantic v2 constraints, discriminated unions, custom validators, custom validation errors, and serialization modes.
- `02_testing_fastapi_and_llm_mocks.ipynb` — `pytest` unit tests, `@pytest.mark.parametrize`, FastAPI `TestClient` + `dependency_overrides`, `respx` HTTP mocks, async `httpx.AsyncClient(transport=ASGITransport(...))` failure-path tests.
- `03_async_streaming_retries_ratelimit.ipynb` — Event-loop concurrency vs blocking sleep, `StreamingResponse` SSE streaming + cancellation, granular `httpx.Timeout`, custom exception hierarchy, jittered exponential backoff, and token-bucket rate limiter.
- `04_secrets_logging_and_docker_configs.ipynb` — `pydantic-settings` + `SecretStr` validation & masking, `contextvars` request-ID middleware + structured JSON log redaction, and building/validating hardened multi-stage `Dockerfile` + `compose.yaml` configs.
- `05_asyncio_internals_and_k8s_optional.ipynb` — Blocking call lag detection + `asyncio.to_thread`, `TaskGroup` vs `gather` cancellation, `asyncio` debug mode slow-callback logs, and Kubernetes probe/resource manifest checks.
