const apiKeyInput = document.getElementById("api-key");
const managersBtn = document.getElementById("sensitivity-managers");
const everyoneBtn = document.getElementById("sensitivity-everyone");
const saveBtn = document.getElementById("save");
const status = document.getElementById("status");

let sensitivity = "managers_only";

function setSensitivity(value) {
  sensitivity = value;
  managersBtn.classList.toggle("active", value === "managers_only");
  everyoneBtn.classList.toggle("active", value === "everyone");
}

managersBtn.addEventListener("click", () => setSensitivity("managers_only"));
everyoneBtn.addEventListener("click", () => setSensitivity("everyone"));

async function loadSettings() {
  const stored = await chrome.storage.local.get(["anthropicApiKey", "sensitivity"]);
  if (stored.anthropicApiKey) apiKeyInput.value = stored.anthropicApiKey;
  setSensitivity(stored.sensitivity || "managers_only");
}

saveBtn.addEventListener("click", async () => {
  await chrome.storage.local.set({
    anthropicApiKey: apiKeyInput.value.trim(),
    sensitivity,
  });
  status.textContent = "Saved.";
  setTimeout(() => (status.textContent = ""), 1500);
});

loadSettings();
