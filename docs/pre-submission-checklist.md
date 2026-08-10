# Pre-Submission Self-Check

Go through this before pushing/submitting. Be honest — a placeholder you forgot to fill in is worse discovered by a reviewer than by you.

- [ ] Is the problem narrow and specific, not generic? *(Check: does `case-study.md`'s opening still read like a template, or like your actual finding?)*
- [ ] Is the AI doing one clear job, not bolted on for buzzword value? *(The prompt in `src/ai/prompt-templates.md` should still read as single-purpose — no scope creep into chat/multi-turn.)*
- [ ] Is there evidence of real research (quotes, interview count)? *(`docs/research-notes.md` — are the quotes real, or still bracketed placeholders?)*
- [ ] Is there an iteration/pivot story backed by testing, not just aesthetic preference? *(`tests/usability-test-notes.md` → "The Pivot Story" — filled in or still blank?)*
- [ ] Are the screens restrained and intentional, not over-designed? *(`docs/screens/` — real exports, matching the amber/no-red/one-rewrite decisions?)*
- [ ] Does the README/case study explain *why*, not just *what*? *(This one's mostly done — `docs/design-decisions.md` carries the rationale.)*

## Known placeholders still in this repo as of the last build step

- `docs/research-notes.md` — interview log empty
- `docs/problem-framing.md` — problem statement and "why not X" bullets are drafted from the brief, not sourced from interviews
- `docs/case-study.md` — Research, Pivot, and Screens sections are templated
- `tests/usability-test-notes.md` — session log and pivot story empty
- `docs/screens/` — no actual screenshots yet
- `design/figma-link.md` — no link added

None of these block you from having a working extension — they block you from having a *submittable case study*. Prioritize research + testing quotes over more code polish at this point.
