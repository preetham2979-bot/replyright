# Problem Framing & Differentiation (Phase 2)

*Draft based on the initial project brief. Replace bracketed placeholders with real interview quotes once available — a sourced problem statement is stronger than an assumed one.*

---

## Problem Statement

Language proficiency and tone confidence are not the same skill. A non-native English speaker can be fluent, grammatically precise, and still have no reliable sense of how a message *lands* — because tone is heard, not read, and you can't easily hear your own tone in a second language. The result isn't broken English; it's second-guessing: re-reading a message five times, still unsure if it sounds too blunt, too passive, or unintentionally rude, with no way to check except asking a colleague after the fact.

> [Replace with your strongest interview quote — ideally one that captures "I knew something was off but couldn't name it."]

This is a confidence problem wearing a language problem's clothes. Existing tools solve the wrong layer.

---

## Why Existing Tools Fall Short

- **Grammarly** — optimizes for grammatical and stylistic correctness (passive voice, wordiness, clarity). It has no model of workplace hierarchy or social risk: a grammatically perfect sentence to your manager can still land as curt or presumptuous, and Grammarly won't flag that.
- **ChatGPT (copy-paste workflow)** — can rewrite tone if you ask it to, but requires the user to already suspect a problem, leave their compose box, paste into a separate tool, and manually reintegrate the output. It's reactive and effortful, not ambient — and it invites over-editing (asking for "3 versions," then agonizing over which one).
- **DeepL / translation tools** — solve a different problem entirely (cross-language meaning), not tone-within-English. Irrelevant for users who are already fluent but tone-uncertain.

*[Update each bullet with what interviewees actually said these tools catch/miss — see `docs/research-notes.md`.]*

---

## Scope Boundaries — What ReplyRight Is NOT

Being explicit about scope is part of the pitch — it signals restraint and a specific point of view, not a kitchen-sink tool.

- **Not a grammar checker.** No spelling/grammar correction. If it's grammatically fine but socially risky, that's the only thing in scope.
- **Not a translator.** Assumes the user is already writing in English; doesn't touch cross-language meaning.
- **Not a chat interface.** No multi-turn conversation with an AI, no "explain why" thread. One flag, one rewrite, dismiss or accept — flat interaction, not a conversation.
- **Not exhaustive.** Deliberately caps flags per message (see Phase 3 confidence layering) — the goal is signal, not a red-inked essay.
- **Not a formality maximizer.** Doesn't push every message toward maximum politeness — a message to a peer that reads as "too formal" is also a flag-worthy tone risk, not just bluntness.

---

## One-Line Positioning

*Grammarly checks if your English is correct. ReplyRight checks if your tone is safe.*
