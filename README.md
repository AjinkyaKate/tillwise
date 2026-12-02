# Tillwise

**The back office that tells a convenience store owner what to do today.**

A portfolio project that runs a full product cycle in public: discovery, delivery, distribution. Built with public sources and synthetic data only.

- **Live demo:** https://tillwise-phi.vercel.app
- **Start reading:** [Discovery summary](docs/01-discovery/synthesis/discovery-summary.md) · [Roadmap](docs/03-roadmap/roadmap.md) · [Case study](docs/05-distribution/case-study.md)

## The idea in 30 seconds

Independent convenience store operators lose margin in small, invisible ways. A vendor raises a cost on an invoice and the shelf price stays the same for weeks. Orders are placed from memory. Invoices are paid without checking. Most back-office tools respond with reports.

Tillwise turns store data into a short daily list of fixes ranked by dollars, and prepares each fix. The owner approves every change.

## What is in the repo

| Phase | What | Where |
|---|---|---|
| Discovery | Domain primer and market sizing | [docs/01-discovery/market](docs/01-discovery/market) |
| | 27 modern AI-first competitor profiles (Toast, YC, Dubai and Gulf) and a comparison matrix | [docs/01-discovery/competitors](docs/01-discovery/competitors) |
| | Personas, interview guide, 282 voice-of-customer data points | [docs/01-discovery/users](docs/01-discovery/users) |
| | Synthetic dataset analysis with charts | [docs/01-discovery/data](docs/01-discovery/data) |
| | AI opportunity assessment, JTBD, discovery summary | [docs/01-discovery/synthesis](docs/01-discovery/synthesis) |
| Strategy | Positioning, north-star metric, OKRs | [docs/02-strategy](docs/02-strategy) |
| Roadmap | RICE scoring, Now / Next / Later, 4 PRDs | [docs/03-roadmap](docs/03-roadmap) |
| Delivery | Architecture, ADRs, eval plan, test plan | [docs/04-delivery](docs/04-delivery) |
| | The app | [apps/web](apps/web) |
| | Data generator and seed files | [data](data) |
| Distribution | Launch plan, case study, demo script | [docs/05-distribution](docs/05-distribution) |
| Decisions | Decision log | [docs/decisions](docs/decisions) |

## The MVP

| Screen | What it does |
|---|---|
| Overview | A to-do list ranked by money at stake |
| Margin leaks | Cost went up, price did not. Weekly loss, suggested price, one approval |
| Reorder | What runs out before the next delivery, how much to order, and why |
| Invoices | Billed but not delivered, billed above the agreed cost |
| Ask Till | An assistant that answers from store data and asks before acting |
| Action log | Everything a person approved |

### How the assistant stays safe

1. **Tools only.** It reads data through 11 typed tools. It does not recall numbers.
2. **Grounding check.** Every number in an answer must appear in the tool results, or the answer is replaced.
3. **Draft, then approve.** Orders and price changes are prepared. A person presses Approve.
4. **Guardrails.** No price below cost, no change above 25%, no action without a store.
5. **Fallback.** No key, an error or a timeout: a keyword router answers from the same tools.
6. **Evals in CI.** 27 cases, including unsafe and off-topic requests, run on every pull request.

## Run it

```bash
cd apps/web
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests and the assistant eval set
```

The assistant works with no key. To use a real model, copy `.env.example` to `apps/web/.env.local` and add one key.

Regenerate the data and the analysis:

```bash
node data/generate.mjs
node docs/01-discovery/data/analyze.ts
```

## Honest limits

- **No user interviews yet.** Guides and outreach scripts are ready. User findings are hypotheses.
- **Synthetic data.** It shows the problems are measurable, not how large they are in real stores.
- **Voice-of-customer data is skewed.** 282 real data points, but 84% are software reviews, three quarters of the modern-player rows are about Toast, and Reddit and several review sites blocked access.
- **No database, login or register integration.** See [ADR 001](docs/04-delivery/architecture.md).

## Ground rules

Public information and synthetic data only. No code, screens, documents or customer data from any company. Not affiliated with any vendor named in the research.

## License

MIT
