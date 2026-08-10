# Design Decisions (Phase 3)

*Every decision here should answer "why," not just "what" — this is the section reviewers read closest.*

## Why inline underlines, not popups

Popups interrupt — they force a modal decision mid-sentence, and their framing ("Warning!", "Error detected") imports the anxiety this tool is trying to remove. An inline underline sits quietly in the text, visible but not blocking. It respects that the user is mid-thought and lets them finish writing before circling back. This mirrors how spell-check already works — familiar, low-friction, ignorable if you're confident.

## Why amber, not red

Red is coded as *error* — it tells the brain "you did something wrong." Tone is not a correctness problem; there's no single right answer, only a risk level. Amber/muted-gold reads as *caution, worth a glance* without shame. This matters specifically for the target user: someone already anxious about sounding wrong in a second language doesn't need another red mark reinforcing that anxiety. The color is a deliberate anti-Grammarly choice.

## Why one rewrite, not three

Offering 3+ options re-introduces the exact indecision this tool exists to remove — someone already unsure how their message lands will now agonize over which suggested version is "most correct," which is a worse experience than the underline never having appeared. One confident, best-guess rewrite treats the tool as an assistant with a point of view, not a menu. If the user doesn't like it, dismissing costs one tap.

## Why confidence layering (max 1–2 flags per message)

Exhaustive flagging (every mildly-informal word, every contraction) trains the user to ignore the tool within a week — it becomes visual noise, like a spell-checker that flags every proper noun. Capping flags forces the model to only surface the highest-risk phrase(s), which keeps each flag meaningful. This also directly reflects research: [tie back to research-notes.md finding once available — e.g. "users wanted the single biggest risk, not a full audit"].

## Why a two-tier sensitivity setting, not granular controls

"Managers only" vs. "Everyone" is deliberately coarse. A settings screen with per-recipient tone thresholds would be more powerful but adds setup friction the target user doesn't have time for — they want the tool to work on install, not require configuration. Coarse hierarchy-awareness (the differentiator from Grammarly) is enough to be useful; anything finer is v2 scope, not v1.

## Interaction flow (compose box → underline → tooltip → resolution)

1. User types in Slack/Gmail compose box (debounced — check fires on pause, not per keystroke)
2. AI layer returns at most 1–2 flagged spans + tone label + one rewrite each
3. Flagged phrase gets amber wavy underline — no icon, no color change to surrounding text
4. Tap/click the underline → tooltip shows: flagged phrase, one-line tone note, one rewrite
5. User taps "Use rewrite" (replaces phrase inline) or "Dismiss" (underline disappears, doesn't reappear for that exact phrase in that message)

## Open questions for usability testing (Phase 5)

- Does tapping the underline feel discoverable, or do users miss it entirely?
- Does "no exceptions" as an example risk phrase land as a believable flag, or does it feel arbitrary?
- Is two-tier sensitivity enough, or do users immediately ask for more granularity?
