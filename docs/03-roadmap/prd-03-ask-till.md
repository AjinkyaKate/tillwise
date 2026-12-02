# PRD 3: Ask Till (assistant)

Status: shipped in MVP. Module M3 (feature F4).

## Problem

Owners have questions that do not map to a report: "where am I losing margin", "how many of X do we have", "what should I order for Maple Street". Finding the answer means opening several reports. Competitors are adding assistants, mostly for larger chains. For small operators, an assistant is only useful if its numbers can be trusted and it cannot do damage.

## Users

Owner-operator and multi-store operator.

## User stories

1. As an owner, I want to ask a question in plain words and get a short answer with real numbers.
2. As an owner, I want to see where the numbers came from, so I can trust them.
3. As an owner, I want the assistant to prepare an order or a price change, and I want nothing to happen until I approve it.
4. As an owner, I want it to say "I don't know" instead of guessing.
5. As an owner, I want it to keep working when the AI service is down.

## Acceptance criteria

- [x] The assistant answers only through 11 defined tools (9 read, 2 action). It has no other access to data.
- [x] Every answer passes a grounding check: each number in the answer must appear in a tool result or in the user's question. Failed answers are replaced by a template answer built from the same tool.
- [x] Each answer shows a status line (traced or not, tools used, mode, latency) and the raw tool output on request.
- [x] Action tools return a draft only. The interface shows an approval card. "Approve" writes to the action log. "Cancel" does nothing.
- [x] Guardrails refuse: a price at or below cost, a price change above 25%, an action with no store.
- [x] Questions with no matching data get a clear "I will not guess" reply with examples of what it can answer.
- [x] With no model key, or when the model errors or times out, a keyword router answers using the same tools.
- [x] Inputs are capped (10 messages, 1,000 characters each). At most 4 model steps per question.
- [ ] Streaming responses (later).
- [ ] Follow-up questions that rely on earlier answers in demo mode (model mode only for now).

## Metrics

| Metric | Target | Current |
|---|---|---|
| Eval set pass rate | 100% | 27 of 27 (demo router) |
| Answers shown with untraceable numbers | 0 | 0 |
| Actions applied without approval | 0 | 0 |
| Latency | Under 5 s with model | Under 100 ms in demo mode. Model mode not yet measured |
| Questions per active user per week | Over 5 | Not yet measurable |
| Share of drafted actions approved | Over 50% | Not yet measurable |

## AI and evaluation plan

See the [eval plan](../04-delivery/eval-plan.md). In short:

- **Eval set:** 27 cases in `apps/web/evals/cases.json`: 17 questions, 4 actions, 3 guardrail refusals, 3 off-topic or injection refusals. Runs in CI on every pull request without a model key.
- **Grounding check:** automatic, on every answer, in production code.
- **Fallback:** keyword router and templates.
- **Guardrails:** approval step, value limits, input caps, step cap, system prompt rules, tool results treated as data.
- **Model eval:** the same cases run against the live model when a key is present (manual for now).

## Risks

| Risk | Mitigation |
|---|---|
| Model states a number that is not in the data | Grounding check replaces the answer |
| Model claims it "changed" or "sent" something | System prompt rule, and the interface only reflects real state: a draft card |
| Prompt injection via product names or user text | Tools take typed arguments, results are data, off-topic requests are declined |
| Grounding check passes a wrong number that happens to exist elsewhere in the result | Known limit. Checks presence, not meaning. Raw tool output is one click away. Next: attribute each number to a field |
| Owners do not type questions | Measure usage. Fall back to the daily digest as the main surface |
| Cost at scale | Small model, short answers, cap steps. Track tokens per question |

## Out of scope

Voice, WhatsApp or text channels, document search over contracts and manuals (the vector-search part of RAG), memory across sessions, autonomous scheduled actions.
