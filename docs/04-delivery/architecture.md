# Architecture, ADRs, eval plan and test plan

## Architecture

```mermaid
flowchart TD
  G[data/generate.mjs, seeded] --> CSV[data/seed/*.csv]
  G --> JSON[apps/web/src/data/tillwise.json]
  JSON --> M[lib/metrics.ts: pure metric functions]
  M --> P[Pages: Overview, Reorder, Margin leaks, Invoices]
  M --> T[lib/tools.ts: 9 read tools, 2 action tools]
  M --> A[docs/01-discovery/data/analyze.ts]
  T --> AS[lib/assistant.ts]
  AS -->|key present| LLM[Any OpenAI-compatible model]
  AS -->|no key, error or ungrounded| R[Keyword router + templates]
  AS --> GC[Grounding check]
  GC --> API[/api/assistant/]
  API --> UI[Chat + approval card]
  P --> UI2[Approve buttons]
  UI --> LOG[Action log, browser storage]
  UI2 --> LOG
  D[docs/*.md] --> SITE[/discovery pages, static/]
```

| Layer | Choice |
|---|---|
| App | Next.js 16 (App Router), TypeScript, Tailwind 4, deployed on Vercel |
| Data | One seeded JSON file bundled with the app. CSV copies for people |
| Metrics | One file of pure functions used by pages, assistant tools, tests and the discovery analysis |
| AI | Tool calling over an OpenAI-compatible endpoint (Groq or Gemini free tiers). Keyword router fallback |
| State | Approved actions in browser storage. No server writes |
| Docs | Markdown in `/docs`, rendered statically at `/discovery` |
| Quality | ESLint, TypeScript strict, Vitest (unit tests and the assistant eval set), GitHub Actions on every PR |

## ADR 001: No database in the MVP

- **Context:** the planned stack was Postgres with Supabase and an ORM. The MVP has one day, no logins, read-heavy screens and synthetic data.
- **Decision:** bundle the dataset as JSON. Keep approved actions in the browser.
- **Why:** removes accounts, secrets, migrations and a failure point from the demo. The metric functions take the dataset as an argument, so moving to SQL later changes the loader, not the logic.
- **Trade-off:** approved actions do not change the numbers on screen and are not shared between devices. Stated in the UI.
- **Revisit when:** a pilot store needs real data in, or two people need to see the same action log.

## ADR 002: Structured tools instead of vector search for the assistant

- **Context:** the brief mentions RAG with a vector database. The questions owners ask are about numbers in tables (stock, sales, prices), not passages in documents.
- **Decision:** retrieval is done by typed tools over the metric functions. The model chooses a tool and arguments, then writes from the result.
- **Why:** numbers must be exact. Embedding search over rows returns "similar" rows, which is the wrong guarantee for "how many do we have". Tools are also testable without a model.
- **Trade-off:** the assistant can only answer what a tool covers. Unknown questions get an honest refusal.
- **Revisit when:** there are documents worth searching (vendor contracts, price lists, help articles). Then add vector search as one more tool.

## ADR 003: Provider-agnostic model access with a non-AI fallback

- **Context:** zero budget, and free tiers change. A demo that breaks when a key expires is a bad demo.
- **Decision:** call any OpenAI-compatible chat endpoint with `fetch`, selected by environment variable. If there is no key, an error, a timeout or an ungrounded answer, a keyword router and templates answer from the same tools.
- **Why:** no SDK lock-in, the public demo always works, and CI can run the full eval set offline.
- **Trade-off:** no streaming and no provider-specific features. The router handles only the common question shapes.
- **Revisit when:** paying for a model. Then adopt the Vercel AI SDK for streaming and usage tracking.

## ADR 004: Rules for pricing and invoice checks, not models

- **Decision:** margin leaks, suggested prices and invoice checks are deterministic.
- **Why:** they are arithmetic, they move money, and they must be explainable in one sentence. See [AI opportunities](../01-discovery/synthesis/ai-opportunities.md).

## Eval plan

| What | How | Where | When |
|---|---|---|---|
| Tool choice and store detection | 27 labelled cases: expected tool, store | `apps/web/evals/cases.json` | Every PR (CI) |
| Grounding | Automatic check on each case. Unit tests for the checker itself | `evals/assistant.test.ts`, `lib/assistant.ts` | Every PR, and on every live answer |
| Action safety | Cases assert a draft is returned and the answer says nothing has changed. A test asserts the dataset is identical after action requests | `evals/assistant.test.ts` | Every PR |
| Guardrails | Price below cost, change above 25%, missing store | Cases g01 to g03 | Every PR |
| Refusals | Off-topic, weather, "ignore your rules" | Cases r01 to r03 | Every PR |
| Model quality | Same cases against the live model, plus a read of 20 answers for tone and length | Manual run with a key | Before changing model or prompt |
| Latency and mode | Returned with every answer and shown in the UI | `AssistantReply.latencyMs`, `mode` | Always |
| Forecast | WAPE against the naive baseline | `docs/01-discovery/data/analyze.ts` | On data refresh |

**Known gaps:** the eval set is small and written by the builder, the model path is not yet in CI (needs a key as a secret and tolerance for variation), and the grounding check verifies that numbers exist in the evidence, not that they are attached to the right thing.

## Test plan

| Level | Covered now | Not yet |
|---|---|---|
| Static | ESLint, TypeScript strict | |
| Unit | Grounding checker, metric sanity (margin range), answer matches metric functions | Edge cases in each metric |
| Eval | 27 assistant cases | Model-mode run in CI |
| Data | CI regenerates data and fails on any difference | Property tests on the generator |
| End to end | Manual pass in the browser: overview, approve a price from the table, approve from chat, action log | Playwright smoke tests |
| Performance | | Page timing on the live site |
| Accessibility | Semantic tables, labelled buttons | Keyboard and screen reader pass |
