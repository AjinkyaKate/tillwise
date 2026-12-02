# Setup checklist (Step 0)

| Item | Status | Evidence |
|---|---|---|
| Public repo with README, MIT licence, .gitignore, CONTRIBUTING | Done | https://github.com/AjinkyaKate/tillwise |
| Conventional Commits | Done | https://github.com/AjinkyaKate/tillwise/commits/main |
| Issue templates (research, feature, bug) and PR template | Done | https://github.com/AjinkyaKate/tillwise/tree/main/.github |
| Milestones M0 to M4 | Done | https://github.com/AjinkyaKate/tillwise/milestones |
| Issues created from PRDs and open research tasks | Done | https://github.com/AjinkyaKate/tillwise/issues |
| CI: lint, typecheck, tests, evals, data reproducibility | Done, passing | https://github.com/AjinkyaKate/tillwise/actions |
| Repo structure for docs, app and data | Done | https://github.com/AjinkyaKate/tillwise |
| Vercel production deploy | Done | https://tillwise-phi.vercel.app |
| Landing page with problem, status and links | Done | https://tillwise-phi.vercel.app |
| `/discovery` renders the Markdown docs | Done | https://tillwise-phi.vercel.app/discovery |
| `.env.example`, no secrets committed | Done | https://github.com/AjinkyaKate/tillwise/blob/main/.env.example |
| Vision doc | Done, from the master prompt and 4 answered questions | [00-vision](00-vision/README.md) |
| Vercel Analytics | Code added. **Needs one click** to enable in the Vercel dashboard | Project settings, Analytics |
| GitHub Project board with 6 columns | **Not done.** The GitHub login on this machine lacks the project permission | Run `gh auth refresh -s project,read:project`, then ask again |
| Branch protection on `main` | **Not done.** Left off so the first day's commits could land directly | Repo settings, Branches |
| Work through feature branches and PRs | **Not followed on day one.** All commits went to main to meet the one-day deadline. Applies from the next change | |
| Model key for the assistant | **Needs Ajinkya.** Demo mode is live without it | Add `GROQ_API_KEY` or `GEMINI_API_KEY` in Vercel |
| Custom domain | Later | |

## Deviations from the default stack

| Planned | Used | Why |
|---|---|---|
| pnpm | npm | Not installed. One less thing on a one-day build |
| shadcn/ui | Hand-written Tailwind components | Six small components did not justify the setup |
| Postgres with Supabase, auth | Bundled JSON, no login | See ADR 001 |
| Vercel AI SDK, pgvector | Plain fetch to an OpenAI-compatible endpoint, typed tools | See ADR 002 and 003 |
| Playwright | Manual browser pass | Open issue |
