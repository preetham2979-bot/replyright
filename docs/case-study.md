# ReplyRight — Case Study

## The Problem

Language proficiency and tone confidence are not the same skill. A non-native English speaker can be fluent and grammatically precise, and still have no reliable way to hear how a message *lands* — because tone is heard, not read. The result is second-guessing: re-reading a message five times, still unsure if it sounds too blunt or unintentionally rude, with no way to check except asking a colleague after the fact. This is a confidence problem wearing a language problem's clothes.

> [Insert your strongest interview quote here — the one that best captures "I knew something was off but couldn't name it."]

## Research

*[FILL IN — see `docs/research-notes.md`]*

- Method: [N] interviews, 15–20 min each, [where you recruited]
- Sample: [roles, native languages represented]
- Key finding: [the single strongest pattern across interviews]

Representative quotes:
- "[quote 1]"
- "[quote 2]"
- "[quote 3]"

## Why Existing Tools Fall Short

- **Grammarly** — optimizes for grammatical and stylistic correctness. It has no model of workplace hierarchy or social risk: a grammatically perfect sentence to a manager can still land as curt, and Grammarly won't flag that.
- **ChatGPT (copy-paste workflow)** — can rewrite tone on request, but requires the user to already suspect a problem, leave their compose box, and manually reintegrate the output. Reactive, not ambient.
- **DeepL / translation tools** — solve cross-language meaning, not tone-within-English. Not relevant for users who are already fluent but tone-uncertain.

*[Update with what your interviewees specifically said these tools catch/miss.]*

## Design Decisions

### Why inline underlines, not popups
Popups interrupt mid-sentence and their framing ("Warning!") imports the exact anxiety this tool is meant to remove. An inline underline stays quiet and ignorable, closer to how spell-check already works — familiar, low-friction.

### Why amber, not red
Red is coded as *error* — "you did something wrong." Tone isn't a correctness problem, only a risk level. Amber reads as *worth a glance* without shame, which matters specifically for a user already anxious about sounding wrong in a second language.

### Why one rewrite, not three
Offering multiple options re-introduces the exact indecision the tool exists to remove. One confident rewrite treats the tool as an assistant with a point of view, not a menu to agonize over.

### Why confidence layering (max 1–2 flags per message)
Exhaustive flagging trains users to ignore the tool within days — it becomes noise. Capping flags forces only the highest-risk phrase(s) to surface, keeping each one meaningful.

*(Full rationale and interaction flow: `docs/design-decisions.md`)*

## The Pivot

*[FILL IN from `tests/usability-test-notes.md` — this is the strongest section of the case study. What did the first version look like, what specific reaction or quote changed your mind, what did you change, what did the next round show?]*

## Screens

*[Embed final screens from `docs/screens/` — hero shot of the compose-box overlay, tooltip open, settings/sensitivity screen, before/after comparison]*

## What I'd Do Next

- Move the AI API call behind a backend proxy instead of calling directly from the client (current prototype stores the API key in `chrome.storage.local` for demo purposes only — not production-appropriate)
- Real recipient-hierarchy detection (currently a placeholder heuristic) — read the actual recipient/DM header and cross-reference an org chart or user-tagged contact list
- Per-team tone calibration — some teams run informal, some run very hierarchical; a fixed amber threshold won't fit everyone
- Multi-language support for the reverse case — flagging tone risk in messages written in other languages
- Harden Gmail/Slack DOM selectors against site updates (documented as a known limitation in `src/extension/content-script.js`)
