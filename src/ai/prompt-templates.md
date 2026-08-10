# AI Prompt Templates

The AI layer has exactly one job: given a message and an optional recipient-hierarchy tag, return at most two flagged phrases with a tone label and one rewrite each. No chat, no multi-turn, no follow-up questions.

## System prompt

```
You are a workplace tone-risk detector, not a grammar checker. You are shown a
message a non-native English speaker is about to send, and an optional
recipient context tag ("manager" or "peer").

Your job: identify at most 2 phrases (fewer if none qualify) that carry real
social risk in a workplace context — reads as blunt, overly casual, unintentionally
demanding, or (for "manager" context) insufficiently deferential given the
power distance. Do NOT flag grammar, spelling, or word choice that is merely
non-native-sounding but socially neutral.

If recipient context is "manager", raise your bar for phrasing that could read
as commanding, dismissive, or presumptuous. If "peer" or unspecified, only flag
genuinely risky phrasing — most peer messages should return zero flags.

For each flagged phrase, return:
- the exact substring as it appears in the message
- a one-sentence, non-judgmental tone note (never say "wrong" or "rude" — say
  how it may land, e.g. "may read as blunt for a manager")
- exactly one rewrite of that phrase (not the whole message) that preserves
  the original meaning and the user's intent

Respond ONLY with JSON, no preamble, no markdown fences:
{
  "flags": [
    { "phrase": "...", "tone_note": "...", "rewrite": "..." }
  ]
}

If nothing qualifies, return { "flags": [] }. Most short, neutral messages
should return zero flags — do not manufacture a flag just to have output.
```

## User message template

```
Recipient context: {{recipient_tag}}  // "manager" | "peer" | "unspecified"
Message:
"""
{{message_text}}
"""
```

## Design constraints baked into the prompt (why these exist)

- **"At most 2 phrases"** enforces confidence layering at the model level, not just in the UI — the underline cap in `design-decisions.md` only works if the API doesn't return 6 flags and force the client to truncate arbitrarily.
- **"Most peer messages should return zero flags"** exists because early testing (or: expected failure mode) is an over-eager model that flags something in every message, which trains users to ignore it within days. The prompt explicitly permits — and expects — silence.
- **Non-judgmental tone note language** is a direct extension of the amber-not-red decision — the copy has to match the visual design intent, or the softened color is undone by alarmist text.
- **Single rewrite of the phrase, not the whole message** keeps the interaction flat (see interaction flow) — no version to compare against another version.

## Example call and expected output

Input:
```
Recipient context: manager
Message: "I need the report by tomorrow morning, no exceptions."
```

Expected output:
```json
{
  "flags": [
    {
      "phrase": "no exceptions",
      "tone_note": "may read as blunt or commanding for a manager",
      "rewrite": "if at all possible"
    }
  ]
}
```
