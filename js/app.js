(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Change one thing later to make this a real AI chatbot:
   * replace the body of getBotReply() with your API call.
   * No API keys or network calls are used in this foundation.
   * ------------------------------------------------------------------ */

  const MESSAGES_KEY = "ai-chatbot.messages";
  const THEME_KEY = "ai-chatbot.theme";
  const BOT_DELAY_MS = 1000;
  const MAX_INPUT_HEIGHT = 128;

  const el = {
    messages: document.getElementById("messages"),
    emptyState: document.getElementById("empty-state"),
    typing: document.getElementById("typing-indicator"),
    form: document.getElementById("chat-form"),
    input: document.getElementById("message-input"),
    sendButton: document.getElementById("send-button"),
    clearButton: document.getElementById("clear-chat"),
    themeButton: document.getElementById("theme-toggle")
  };

  let messages = loadMessages();
  let botThinking = false;
  let replyTimer = null;

  /* ------------------------------ Storage ---------------------------- */

  function loadMessages() {
    try {
      const saved = localStorage.getItem(MESSAGES_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (m) {
        return m && (m.role === "user" || m.role === "bot") && typeof m.text === "string";
      });
    } catch (error) {
      return [];
    }
  }

  function saveMessages() {
    try {
      localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
    } catch (error) {
      // Storage can be unavailable (e.g. private browsing); chat still works.
    }
  }

  /* ------------------------------ Rendering --------------------------- */

  function formatTime(timestamp) {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function createMessageElement(message) {
    const row = document.createElement("div");
    row.className = "message " + message.role;

    const meta = document.createElement("span");
    meta.className = "message-meta";
    meta.textContent = (message.role === "user" ? "You" : "Bot") + " · " + formatTime(message.time || Date.now());

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = message.text; // textContent keeps user input safely escaped

    row.append(meta, bubble);
    return row;
  }

  function renderAll() {
    el.messages.querySelectorAll(".message:not(#typing-indicator)").forEach(function (node) {
      node.remove();
    });

    messages.forEach(function (message) {
      el.messages.appendChild(createMessageElement(message));
    });

    el.emptyState.hidden = messages.length > 0;
    scrollToBottom(false);
  }

  function appendMessage(message) {
    el.messages.appendChild(createMessageElement(message));
    el.emptyState.hidden = true;
    scrollToBottom(true);
  }

  function scrollToBottom(smooth) {
    el.messages.scrollTo({
      top: el.messages.scrollHeight,
      behavior: smooth ? "smooth" : "auto"
    });
  }

  /* --------------------------- Bot placeholder ------------------------ */

  function getBotReply(message) {
    // TODO: swap this out for a real AI response in a later step.
    return "This is a test reply";
  }

  /* ------------------------------ Chat logic -------------------------- */

  function showTyping(visible) {
    if (visible) {
      // Keep the indicator next to the newest message, at the bottom.
      el.messages.appendChild(el.typing);
      scrollToBottom(true);
    }
    el.typing.hidden = !visible;
  }

  function setSendEnabled(enabled) {
    el.sendButton.disabled = !enabled;
  }

  function resizeInput() {
    el.input.style.height = "auto";
    el.input.style.height = Math.min(el.input.scrollHeight, MAX_INPUT_HEIGHT) + "px";
  }

  function sendMessage() {
    const text = el.input.value.trim();
    if (!text || botThinking) return;

    const userMessage = { role: "user", text: text, time: Date.now() };
    messages.push(userMessage);
    appendMessage(userMessage);
    saveMessages();

    el.input.value = "";
    resizeInput();
    botThinking = true;
    setSendEnabled(false);
    showTyping(true);

    // Placeholder "thinking" delay. Keeping it here makes the swap easy later.
    replyTimer = setTimeout(function () {
      replyTimer = null;

      const replyMessage = {
        role: "bot",
        text: getBotReply(text),
        time: Date.now()
      };

      messages.push(replyMessage);
      appendMessage(replyMessage);
      saveMessages();

      showTyping(false);
      botThinking = false;
      setSendEnabled(true);
      el.input.focus();
    }, BOT_DELAY_MS);
  }

  /* ------------------------------- Theme ------------------------------ */

  function applyTheme(theme) {
    const dark = theme === "dark";
    document.documentElement.setAttribute("data-theme", theme);
    el.themeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
    el.themeButton.setAttribute("aria-label", el.themeButton.title);
  }

  function initTheme() {
    let stored = null;
    try {
      stored = localStorage.getItem(THEME_KEY);
    } catch (error) {
      // Ignore unavailable storage.
    }

    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(stored === "light" || stored === "dark" ? stored : (prefersDark ? "dark" : "light"));
  }

  /* ------------------------------- Events ----------------------------- */

  el.form.addEventListener("submit", function (event) {
    event.preventDefault();
    sendMessage();
  });

  el.input.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault(); // Enter sends; Shift+Enter inserts a newline
      sendMessage();
    }
  });

  el.input.addEventListener("input", resizeInput);

  el.clearButton.addEventListener("click", function () {
    if (replyTimer !== null) {
      clearTimeout(replyTimer);
      replyTimer = null;
    }
    botThinking = false;
    setSendEnabled(true);
    showTyping(false);

    messages = [];
    saveMessages();
    renderAll();
    el.input.focus();
  });

  el.themeButton.addEventListener("click", function () {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (error) {
      // Ignore unavailable storage.
    }
  });

  /* -------------------------------- Init ------------------------------ */

  initTheme();
  renderAll();
  resizeInput();
})();
