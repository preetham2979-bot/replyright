# Usability Testing (Phase 5)

Goal: test with 5–8 users, ideally from your original interview pool (Phase 1) — they already understand the problem, so you skip re-explaining and go straight to reactions.

## What you're testing

You have a working extension (Phase 4). The test isn't "does it work technically" — it's "does the interaction feel helpful or intrusive, and does the tone-flagging feel accurate." You're validating the design decisions from Phase 3, not the code.

## Setup before each session

1. Load the unpacked extension in the tester's browser (or screen-share yours — screen-share is easier logistically and still gives you real reactions)
2. Have 2–3 realistic draft messages ready to type — a mix of a peer message and a manager message, including at least one that should trigger a flag and one that shouldn't
3. If you have an earlier popup-style version (or can mock one in 10 minutes), test that version with the same messages *first*, then the underline version — this is what generates your before/after pivot story. If you never built a popup version, skip this and note in the case study that the pivot was from concept/wireframe stage rather than a tested prior build.

## Test script

### Task 1 — cold reaction
"Type this message as if you were about to send it: [give them a manager message with an intentional risk phrase]." Watch, don't help. Let the underline appear. Say nothing until they react or ask.

- Did they notice the underline unprompted?
- What did they do first — hover, click, ignore, keep typing?

### Task 2 — the tooltip
Once they interact with the flag: "Talk me through what you're seeing."

- Did the tone note make sense, or feel judgmental/confusing?
- Did they trust the rewrite? Would they actually use it?
- Did they want more than one option, or was one enough?

### Task 3 — a message that shouldn't flag
Have them type a neutral peer message. Confirm nothing flags.

- Ask: "Did the lack of a flag here feel right, or were you expecting something?"

### Task 4 — sensitivity setting
Show them the popup settings. Ask them to change sensitivity.

- Was the "managers only / everyone" framing clear without explanation?

### Closing questions
- "On a gut level — helpful, annoying, or something else?"
- "Would you actually keep this installed? Why or why not?"
- "What's the one thing you'd change first?"

## What to log per session

Copy this block into the log below for each tester.

```
### Tester [N]
- Background: [same as original interview if repeat participant]
- Noticed underline unprompted: [yes/no]
- Trusted the rewrite: [yes/no/mixed] — why:
- Flags-per-message observed: [count] (before tuning) → [count] (after, if you adjusted threshold)
- Gut reaction: [quote]
- Would keep installed: [yes/no/maybe] — why:
- Single biggest change requested:
```

---

## Session Log

<!-- Add tester blocks here as you go -->

---

## Metric: flags-per-message

Track this across sessions — it's your evidence for whether confidence layering (max 1–2 flags) actually held up in practice, or whether you had to tune the prompt/threshold after seeing real reactions.

| Tester | Message type | Flags shown | Felt right? |
|---|---|---|---|
| | | | |

## The Pivot Story

*This is the strongest part of the case study — write it as it happens, not retroactively.*

- What did the first version look like (popup, exhaustive flagging, red styling — whatever your actual starting point was)?
- What specific reaction or quote made you change it?
- What did you change, and what did the next round of testing show?

[Fill in as testing progresses]
