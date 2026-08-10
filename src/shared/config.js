// Shared config — reads user-supplied API key from chrome.storage.
// Never hardcode a key here or commit one anywhere in this repo.
// The user sets their key once via the extension popup (src/extension/popup).

const ReplyRightConfig = {
  async getApiKey() {
    const result = await chrome.storage.local.get(["anthropicApiKey"]);
    return result.anthropicApiKey || null;
  },

  async getSensitivity() {
    const result = await chrome.storage.local.get(["sensitivity"]);
    return result.sensitivity || "managers_only"; // "managers_only" | "everyone"
  },

  MODEL: "claude-sonnet-4-6",
  DEBOUNCE_MS: 1200,
  MAX_FLAGS: 2,
};
