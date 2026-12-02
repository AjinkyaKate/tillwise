# Decision log

One line per decision: what, why, what else was considered.

| Date | Decision | Reason | Alternatives considered |
|---|---|---|---|
| 2026-12-02 | Name the project Tillwise | Short, says what it is about, chosen by Ajinkya from 5 options | Backcounter, Cornerbook, Pumpside, Daybook |
| 2026-12-02 | Compress the 6-week plan into one day and drop the approval gates between phases | Hard deadline set by Ajinkya | Keep the 6-week plan |
| 2026-12-02 | Generic framing. No vendor named as the inspiration | Keeps the project clearly independent. Competitor profiles use public information only | A line crediting past experience |
| 2026-12-02 | Balanced scope: sourced desk research plus one working MVP | Shows the whole cycle in the time available | Docs-heavy, build-heavy |
| 2026-12-02 | Report the first voice-of-customer pass at 144 rows against a gate of 150 | Several sites blocked automated access. Padding would break the "no invented evidence" rule | Lower the gate quietly, or pad |
| 2026-12-02 | Mark interviews as not done and all user findings as lower confidence | Interviews cannot be run in a day or by an AI | Simulated interviews (rejected: invented evidence) |
| 2026-12-02 | Target 2 to 10 store operators first | Pain multiplies with stores, buyer has time, one sale covers several stores | Single-store owners, chains |
| 2026-12-02 | Lead with margin leaks from cost changes | Clear dollars, weak competitor coverage, simple rules | Lead with ordering, or with the assistant |
| 2026-12-02 | Rules, not models, for prices and invoice checks | Arithmetic, moves money, must be explainable | Model-generated price suggestions |
| 2026-12-02 | Build the assistant in the MVP despite a low RICE score (7.5) | Shares tools with other modules (about 1 week of added effort) and shows safe AI design. Recorded as an override | Follow the score and defer it |
| 2026-12-02 | No database in the MVP ([ADR 001](../04-delivery/architecture.md)) | One day, no logins, synthetic data | Supabase Postgres as in the default stack |
| 2026-12-02 | Structured tools, not vector search ([ADR 002](../04-delivery/architecture.md)) | Numeric questions need exact answers | pgvector RAG |
| 2026-12-02 | Provider-agnostic model calls with a non-AI fallback ([ADR 003](../04-delivery/architecture.md)) | Zero budget, demo must always work, CI needs no key | Vercel AI SDK with a single provider |
| 2026-12-02 | npm instead of pnpm, hand-written components instead of shadcn/ui, no Playwright yet | Fewer moving parts in one day. Each is easy to add later | The default stack as written |
| 2026-12-02 | Fuel, lottery and accounting are non-goals | Incumbents are strong there and the wedge does not need them | A full back-office suite |
| 2026-12-02 | Replace the legacy c-store vendor profiles with a modern AI-first comparison set: Toast, YC startups, Dubai and Gulf startups | Ajinkya's call. The product is positioned against where the market is going, not against incumbent suites | Keep both sets side by side |
| 2026-12-02 | Rework market docs and voice-of-customer data around the modern set. Add 138 rows about modern players (282 total), keep the 132 legacy-tool rows without vendor names | Ajinkya's call to drop legacy vendors. The legacy rows stay because they are real c-store operators describing their pain | Delete the legacy rows (rejected: loses the only c-store owner evidence) |
