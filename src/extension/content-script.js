// Content script — detects the compose box on Gmail/Slack, debounces on
// pause, calls the AI layer, and renders amber underline spans with a
// tooltip. Kept intentionally simple: this targets the general
// contenteditable pattern both Gmail and Slack use for their compose boxes.
//
// NOTE: Gmail and Slack's actual DOM structure changes over time and is
// more deeply nested than this selector list assumes. For a production
// version, these selectors need periodic verification against the live
// sites — this is a portfolio-scope implementation, not hardened for
// every DOM variant.

const COMPOSE_SELECTORS = [
  'div[aria-label="Message Body"]', // Gmail
  'div[data-qa="message_input"] div[contenteditable="true"]', // Slack
];

let debounceTimer = null;
let activeTooltip = null;

function findComposeBoxes() {
  return COMPOSE_SELECTORS.flatMap((sel) => Array.from(document.querySelectorAll(sel)));
}

function inferRecipientTag(composeEl) {
  // Heuristic placeholder — a real implementation would read the actual
  // recipient field / DM header and cross-reference an org chart or
  // user-tagged contact list. For now, defaults to the sensitivity setting.
  return "unspecified";
}

function clearFlags(composeEl) {
  composeEl.querySelectorAll(".replyright-flag").forEach((span) => {
    const parent = span.parentNode;
    parent.replaceChild(document.createTextNode(span.textContent), span);
    parent.normalize();
  });
}

function renderFlags(composeEl, flags) {
  clearFlags(composeEl);
  if (!flags.length) return;

  const walker = document.createTreeWalker(composeEl, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  flags.forEach((flag) => {
    for (const node of textNodes) {
      const idx = node.textContent.indexOf(flag.phrase);
      if (idx === -1) continue;

      const range = document.createRange();
      range.setStart(node, idx);
      range.setEnd(node, idx + flag.phrase.length);

      const span = document.createElement("span");
      span.className = "replyright-flag";
      span.dataset.tone = flag.tone_note;
      span.dataset.rewrite = flag.rewrite;
      span.dataset.phrase = flag.phrase;

      try {
        range.surroundContents(span);
        span.addEventListener("click", onFlagClick);
      } catch (e) {
        // Range spans multiple nodes — skip rather than corrupt the DOM
      }
      break;
    }
  });
}

function onFlagClick(e) {
  e.stopPropagation();
  closeTooltip();

  const span = e.currentTarget;
  const tooltip = document.createElement("div");
  tooltip.className = "replyright-tooltip";
  tooltip.innerHTML = `
    <p class="replyright-tone-note">${span.dataset.tone}</p>
    <p class="replyright-rewrite">Try: "${span.dataset.rewrite}"</p>
    <div class="replyright-actions">
      <button class="replyright-dismiss">Dismiss</button>
      <button class="replyright-accept">Use rewrite</button>
    </div>
  `;

  const rect = span.getBoundingClientRect();
  tooltip.style.position = "fixed";
  tooltip.style.top = `${rect.bottom + 6}px`;
  tooltip.style.left = `${rect.left}px`;

  tooltip.querySelector(".replyright-dismiss").addEventListener("click", () => {
    span.classList.add("replyright-dismissed");
    closeTooltip();
  });

  tooltip.querySelector(".replyright-accept").addEventListener("click", () => {
    span.textContent = span.dataset.rewrite;
    span.classList.remove("replyright-flag");
    closeTooltip();
  });

  document.body.appendChild(tooltip);
  activeTooltip = tooltip;
}

function closeTooltip() {
  if (activeTooltip) {
    activeTooltip.remove();
    activeTooltip = null;
  }
}

document.addEventListener("click", closeTooltip);

async function handleComposeInput(composeEl) {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(async () => {
    const text = composeEl.innerText || composeEl.textContent || "";
    const recipientTag = inferRecipientTag(composeEl);
    const result = await classifyTone(text, recipientTag);
    renderFlags(composeEl, result.flags || []);
  }, ReplyRightConfig.DEBOUNCE_MS);
}

function attachListeners() {
  findComposeBoxes().forEach((composeEl) => {
    if (composeEl.dataset.replyrightAttached) return;
    composeEl.dataset.replyrightAttached = "true";
    composeEl.addEventListener("input", () => handleComposeInput(composeEl));
  });
}

// Gmail/Slack render compose boxes asynchronously — observe for them
const observer = new MutationObserver(() => attachListeners());
observer.observe(document.body, { childList: true, subtree: true });
attachListeners();
