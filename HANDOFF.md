# Session Handoff — Claude Code context backup

> Purpose: a backup of our conversation context in case `claude --resume` /
> `claude --continue` does not pick up the right session. If you're in a fresh
> session, say "read HANDOFF.md" to get me up to speed.

_Date: 2026-06-22_

## The big picture
Two separate projects, two separate Git repos (kept fully independent):

1. **`C:\Users\alwyn\Projects\GitHub Learning`** — the hands-on Git/GitHub
   learning lab (this folder). Where this conversation lives.
2. **`C:\Users\alwyn\Projects\uigen`** — a **Next.js** app being built as part of
   the Anthropic **"Claude Code in Action"** course (Skilljar). Currently the
   active work.

## The course context
- Following Anthropic's "Claude Code in Action" course, **GitHub integration**
  section: https://anthropic.skilljar.com/claude-code-in-action/303240
- That section is about the **Claude GitHub App** — installed via the
  `/install-github-app` command. It lets you tag `@claude` in PRs/issues and run
  automated code reviews (adds a GitHub Actions workflow to the chosen repo).

## Key thing we figured out about `/install-github-app`
- The command is **per-repository**: it asks which GitHub repo to wire up, and
  it adds a workflow file into that repo.
- It defaulted to `AlwynT-Dev/GitHub-Learning` only because Claude Code was
  running in the GitHub Learning folder — that is NOT the repo we want.
- "Enter a different repository" only works for repos that **already exist on
  GitHub**. `uigen` is not on GitHub yet, so the app can't be installed on it
  yet.
- **Correct order:** push uigen to GitHub first, THEN re-run
  `/install-github-app` → "Enter a different repository" → `AlwynT-Dev/uigen`.

## uigen Git status (where we paused)
- `git init` is **done** (branch `main`, no commits yet).
- `.gitignore` was verified **safe**: `.env`, `node_modules/`, `.next/`, and
  `prisma/dev.db` are all correctly ignored (confirmed they did NOT appear in
  `git status`). Secrets are protected. ✅
- Suggested cleanup before committing — add to `.gitignore`:
  - `.DS_Store`
  - `.playwright-mcp/`
  - (optional) `*.png` — the `pricing-*.png` / `pricingcard-code.png` course
    screenshots; user's choice whether to keep them.

## Remaining steps for uigen (the plan)
1. Add the cleanup lines to `uigen/.gitignore`, re-run `git status` to confirm
   `.DS_Store` and `.playwright-mcp/` disappear.
2. First commit:
   ```
   git add .
   git commit -m "Initial commit: uigen project"
   ```
3. Publish to GitHub:
   ```
   gh repo create
   ```
   (then push), creating `AlwynT-Dev/uigen`.
4. Re-run `/install-github-app` → "Enter a different repository" →
   `AlwynT-Dev/uigen`.

## Teaching style reminder
Beginner, hands-on learner. Go slowly, one step at a time, explain Git output in
plain language, verify each step worked before moving on. The user prefers to run
the Git commands themselves.
