# Contributing

This is a solo portfolio project, but it follows team rules so the history is readable.

## Branches
- `main` is always deployable. Vercel deploys it to production.
- Work happens on `feat/*`, `docs/*`, `research/*` or `fix/*` branches and lands through a pull request with a short description. Every PR gets a Vercel preview URL.

## Commits
Conventional Commits: `feat:`, `fix:`, `docs:`, `research:`, `chore:`, `test:`.

## Before you open a PR
```bash
cd apps/web
npm run lint
npm run typecheck
npm test
```
CI runs the same three checks on every PR.

## Research rules
- Public sources and synthetic data only. No confidential material from any company.
- Every finding records: claim, evidence, source link and date, confidence (high, medium, low).
- If there is no evidence, label it ASSUMPTION and add a validation task.

## Decisions
Anything that changes scope, stack or direction gets one line in `docs/decisions/decision-log.md`. Bigger technical choices get an ADR in `docs/04-delivery`.
