# Case study: Tillwise

*Draft for the portfolio site. Lines marked [[fill]] need Ajinkya's own words or facts and should not be published until he has written them.*

## The short version

I spent a few months working on back-office software for convenience stores and gas stations. I wanted to show how I would take a product in that space from a blank page to something you can click, using only public information and made-up data.

Tillwise is the result: a small back office that tells a store owner what to fix today, in dollars, and lets them approve the fix. It includes an assistant that answers from store data and asks before it changes anything.

[[fill: one or two sentences in your own words on why this problem stuck with you. A real moment works best.]]

## The problem

A convenience store owner makes money in small amounts. A drink that costs $1.84 sells for $2.99. When the distributor raises the cost to $1.97, that shows up as one line on an invoice. If nobody changes the shelf price, the store keeps selling at the old price and earns less on every can. Nobody notices, because nothing breaks.

The same goes for ordering from memory and paying invoices without checking them. Each miss is small. Together they add up, and most back-office tools answer with more reports.

## Discovery

I set three rules. Every claim needs a source. If there is no source, it gets labelled as an assumption. And nothing confidential from anywhere I have worked.

What I did:

- **Market.** About 152,000 convenience stores in the US, and 63% belong to companies with 10 stores or fewer. Fuel is most of the sales and a minority of the profit. The money is made inside the store.
- **Competitors.** I profiled 27 modern, AI-first players: Toast, Y Combinator startups, and companies from Dubai and the Gulf. Most build for restaurants or grocers, most need you to switch registers, and their assistants either only report or are sold on full automation.
- **Voice of customer.** 282 public data points: 132 about the older tools stores use today, 126 about the modern players, the rest from trade press. It is skewed. Three quarters of the modern rows are about Toast, and several sites block automated reading, so I say that in the docs.
- **Data.** I wrote a generator for a fake 3-store business with realistic problems baked in, then checked whether simple metrics could find them.

## What surprised me

**The loudest complaints were not about the problem I planned to solve.** Owners writing reviews complain about support, fees and contracts, and setup. That holds for the older tools and for the modern ones. Almost nobody writes about missed price changes, and not one review mentions an AI feature. That makes sense, since you do not complain about a loss you cannot see. But it also means my main bet is not proven by what owners say in public. I wrote that down as the top risk instead of hiding it.

**Three of the four biggest problems did not need AI.** Catching a cost increase is a comparison. Checking an invoice is arithmetic. A reorder list is an average. What was missing was not intelligence. It was someone doing the math every day and turning it into a button.

## Decisions I made

| Decision | Why |
|---|---|
| Lead with margin leaks | Clear dollar figure, weak competitor coverage, simple to build |
| Rules for prices, a model only for language | A wrong price costs money. Arithmetic should stay arithmetic |
| The assistant can only draft | It prepares an order or a price change. A person presses Approve |
| Check every answer against the data | If a number in the answer is not in the data it used, the answer is thrown away and replaced |
| Works without an AI key | A demo that dies when a free tier changes is not a product |
| No database for now | One day, no logins, synthetic data. I wrote down when that should change |
| Build the assistant even though it scored low | It reused the same building blocks, and I wanted to show how I would make AI safe. I recorded it as an override, not as what the scoring said |

## What I built

- A home screen with three items ranked by money at stake.
- Margin leaks: cost before and after, weekly loss, a suggested price, one approval.
- Reorder suggestions grouped by vendor, each with a one-line reason.
- Invoice checks: billed but not delivered, billed above the agreed cost.
- Ask Till: questions in plain words, answers traced to data, actions that wait for approval.
- A test set of 27 questions that runs on every change, including attempts to make it do something unsafe.

## What I would do next

1. Talk to five owners before writing more code. The guide and outreach messages are ready.
2. If the pain is real, build the easy start and invoice photo capture, because those are what a real store needs first.
3. Run it with one store for four weeks and measure one thing: days from a cost change to the shelf price.

## What I learned

[[fill: 3 to 4 sentences in your own words. Possible prompts: What did you believe at the start that turned out wrong? What was hardest to cut? What would you tell another PM starting a project like this?]]

## Honest limits

- No interviews yet. User findings are hypotheses.
- All data is synthetic. It shows the problems can be measured, not how big they are in real stores.
- Compressed into one working day with AI assistance for research and code. I directed the scope, made the decisions above and reviewed the output.

## Links

- Live demo: https://tillwise-phi.vercel.app
- Repo: https://github.com/AjinkyaKate/tillwise
- Start with: [discovery summary](../01-discovery/synthesis/discovery-summary.md), [roadmap](../03-roadmap/roadmap.md), [AI opportunities](../01-discovery/synthesis/ai-opportunities.md)

Tags: Product discovery, Roadmapping, AI assistant, Tool calling, Evals, Next.js, TypeScript
