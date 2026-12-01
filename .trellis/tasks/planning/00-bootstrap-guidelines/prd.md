# Bootstrap Task: Fill Project Development Guidelines

**You (the AI) are running this task. The developer does not read this file.**

The developer just ran `trellis init` on this project for the first time.
`.trellis/` now contains indexes and general thinking guides, not validated project conventions. This bootstrap task
exists under `.trellis/tasks/`. When they want to work on it, they should start
this task from a session that provides Trellis session identity.

**Your job**: help them populate `.trellis/spec/` with the team's real
coding conventions. Future AI sessions use these conventions during implementation and review.
Task JSONL manifests are optional context references, not execution authority.

Don't dump instructions. Open with a short greeting, figure out if the repo
has any existing convention docs (CLAUDE.md, .cursorrules, etc.), and drive
the rest conversationally.

---

## Status (update the checkboxes as you complete each item)

- [ ] Establish applicable project guidelines
- [ ] Add source-backed examples and verification

---

## Spec files to populate

Read and populate `.trellis/spec/index.md`; add only evidence-backed topics.


### Thinking guides (already populated)

`.trellis/spec/guides/` contains general thinking guides pre-filled with
best practices. Customize only if something clearly doesn't fit this project.

---

## How to fill the spec

Use `trellis-spec-bootstrap` to derive applicable package/layer guidelines
from the actual source. The tables are candidate topics, not files that must
all exist. Omit irrelevant layers and technologies; create database or framework
guidelines only when the project actually uses them. Follow the project's
language rules, preserve existing custom specs, and cite concrete source paths.
For a new project without source, record only confirmed boundaries and add
examples as implementation supplies evidence. Do not invent existing patterns.

### Step 1: Import from existing convention files first (preferred)

Search the repo for existing convention docs. If any exist, read them and
extract the relevant rules into the matching `.trellis/spec/` files —
usually much faster than documenting from scratch.

| File / Directory | Tool |
|------|------|
| `CLAUDE.md` / `CLAUDE.local.md` | Claude Code |
| `AGENTS.md` | Codex / Claude Code / agent-compatible tools |
| `.cursorrules` | Cursor |
| `.cursor/rules/*.mdc` | Cursor (rules directory) |
| `.windsurfrules` | Windsurf |
| `.clinerules` | Cline |
| `.roomodes` | Roo Code |
| `.github/copilot-instructions.md` | GitHub Copilot |
| `.vscode/settings.json` → `github.copilot.chat.codeGeneration.instructions` | VS Code Copilot |
| `CONVENTIONS.md` / `.aider.conf.yml` | aider |
| `CONTRIBUTING.md` | General project conventions |
| `.editorconfig` | Editor formatting rules |

### Step 2: Analyze the codebase for anything not covered by existing docs

Scan real code to discover patterns. Before writing each spec file:
- Find 2-3 real examples of each pattern in the codebase.
- Reference real file paths (not hypothetical ones).
- Document anti-patterns the team clearly avoids.

### Step 3: Document reality, not ideals

**Critical**: write what the code *actually does*, not what it should do.
AI sessions follow the spec, so describe existing patterns accurately.

If the team has known tech debt, document the current state — improvement
is a separate conversation, not a bootstrap concern.

---

## Quick explainer of the runtime (share when they ask "why do we need spec at all")

- The main session implements and verifies the authorized contract.
- Tasks may have optional `implement.jsonl` / `check.jsonl` context manifests.
- Supported hooks inject current task and phase context. Without hook
  context, explicitly read those references and the applicable spec indexes;
  inspect the current phase with `task.py phase show <task>`.
- Source of truth: `.trellis/spec/`. That's why filling it well now pays
  off forever.

---

## Completion

When the developer confirms the checklist items above are done with real
examples (not placeholders), review and close the delivery in Delivery Review and On-Site Closeout Phase:

```bash
python3 ./.trellis/scripts/task.py complete 00-bootstrap-guidelines
```

Complete this task only after the Delivery Review and On-Site Closeout Phase accepts the delivery. The task record
remains under `.trellis/tasks/`.

---

## Suggested opening line

"Welcome to Trellis! Your init just set me up to help you fill the project
spec — a one-time setup so every future AI session follows the team's
conventions instead of writing generic code. Before we start, do you have
any existing convention docs (CLAUDE.md, .cursorrules, CONTRIBUTING.md,
etc.) I can pull from, or should I scan the codebase from scratch?"
