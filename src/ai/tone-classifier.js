// AI layer — single-purpose call: message text + recipient tag in,
// flagged phrases + tone notes + rewrites out. No chat, no multi-turn.
// See src/ai/prompt-templates.md for the prompt design and rationale.

const SYSTEM_PROMPT = `You are a workplace tone-risk detector, not a grammar checker. You are shown a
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

For each flagged phrase, return the exact substring, a one-sentence
non-judgmental tone note, and exactly one rewrite of that phrase (not the
whole message).

Respond ONLY with JSON, no preamble, no markdown fences:
{"flags": [{"phrase": "...", "tone_note": "...", "rewrite": "..."}]}

If nothing qualifies, return {"flags": []}. Most short, neutral messages
should return zero flags — do not manufacture a flag just to have output.`;

async function classifyTone(messageText, recipientTag = "unspecified") {
  const apiKey = await ReplyRightConfig.getApiKey();
  if (!apiKey) {
    console.warn("ReplyRight: no API key set. Open the extension popup to add one.");
    return { flags: [] };
  }

  if (!messageText || messageText.trim().length < 8) {
    return { flags: [] }; // too short to carry meaningful tone risk
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        // Required for direct browser/extension calls — without this header
        // the API rejects the CORS preflight. This intentionally exposes the
        // API key client-side, which is fine for a personal prototype but
        // not for anything with real users (see "What I'd Do Next" in the
        // case study — move behind a backend proxy before shipping).
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: ReplyRightConfig.MODEL,
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: "user",
            content: `Recipient context: ${recipientTag}\nMessage:\n"""\n${messageText}\n"""`,
          },
        ],
      }),
    });

    if (!response.ok) {
      console.error("ReplyRight: API error", response.status);
      return { flags: [] };
    }

    const data = await response.json();
    const textBlock = data.content?.find((b) => b.type === "text");
    if (!textBlock) return { flags: [] };

    const cleaned = textBlock.text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    // Enforce the confidence-layering cap client-side too, in case the model overshoots
    parsed.flags = (parsed.flags || []).slice(0, ReplyRightConfig.MAX_FLAGS);
    return parsed;
  } catch (err) {
    console.error("ReplyRight: classification failed", err);
    return { flags: [] };
  }
}
