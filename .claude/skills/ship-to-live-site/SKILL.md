---
name: ship-to-live-site
description: Routine for verifying, committing, pushing and deploying D5 WebTool changes to the live site on Hostinger (branch, PR, merge to main, confirm the Hostinger deploy workflow). Use when finishing a feature in this repo or when the user asks to deploy or put something live.
---

# Ship to the live site

The live site is https://webtools.emilisvastakas.co.uk (sign-in required), deployed over FTP by `.github/workflows/deploy-hostinger.yml` on every push to `main`. The GitHub Pages copy is retired (`deploy.yml` only publishes a placeholder page).

## Before starting new work

The session branch is reused across features. If its last pull request was merged, restart the branch from `main`:

```bash
git fetch -q origin main && git checkout -q -B <session-branch> origin/main
```

## Verify

```bash
npx tsc -b && npm test && npm run build
```

Then follow the `verify-in-browser` skill (pages behind the sign-in need the local full stack, `server/dev/start.sh`, or a test that bypasses the gate): desktop and 390px phone, no console errors, screenshots. Send the screenshots to the user.

## Commit and push

- Update `PLAN.md` (tick the items) and `README.md` (features list) as part of the change.
- Write a commit message with a short title and bullet details. End it with the attribution lines the harness provides, and never mention a model name.
- `git push -u origin <session-branch>`. Retry network errors with backoff.

## Deploy: always ask first

Ask with one question ("Merge and deploy (Recommended)" / "Not yet"). Earlier approval doesn't carry over. On yes:

The GitHub MCP tools are retired in these sessions; use `gh api` (REST). `gh pr …` and other porcelain fail because GraphQL is refused.

1. Create the PR (bullets of what changed + test count, ending with the PR attribution lines):
   `gh api repos/emilisv-a11y/Colour-Pallete-Generator-for-Web/pulls -f title='…' -f head=<session-branch> -f base=main -f body="$(cat body.md)" --jq .number`
2. Merge it: `gh api -X PUT repos/emilisv-a11y/Colour-Pallete-Generator-for-Web/pulls/<n>/merge -f merge_method=merge`
3. The deploy takes about a minute (queued → in_progress → completed). Wait with an until-loop on a deadline (plain `sleep` is blocked), then:
   `gh api "repos/emilisv-a11y/Colour-Pallete-Generator-for-Web/actions/workflows/deploy-hostinger.yml/runs?per_page=1" --jq '.workflow_runs[0] | [.display_title,.status,.conclusion] | @tsv'`
   Expect your merge title, `completed`, `success`. If it isn't finished yet, say so honestly and check again on the next turn.
4. If it failed: list jobs with `gh api repos/emilisv-a11y/Colour-Pallete-Generator-for-Web/actions/runs/<run_id>/jobs` and read the failing job's log with `gh api repos/emilisv-a11y/Colour-Pallete-Generator-for-Web/actions/jobs/<job_id>/logs`.
5. "Update it" / "deploy it" / "put it live" from the owner counts as the go-ahead for the change just made.

The sandbox can't open the owner's domain (proxy 403), so confirm deploys through the workflow status and its log ("Sync complete"). If the owner sees an old version, suggest a hard refresh, then purging Hostinger's CDN/cache in hPanel.

## Tell the user

- The link to the new page, plus "hard-refresh with Ctrl/⌘+Shift+R".
- What's new, written for a designer rather than a developer.
- Anything untested, e.g. a real Divi import or an API key flow.
