(function (global) {
  "use strict";

  var STORAGE_KEY = "ai-roadmap-progress-v1";
  var THEME_KEY = "ai-roadmap-theme-v1";
  var GITHUB_PREFIX = "sivaskm/ai-engineering-roadmap/blob/main";
  var COLAB_GITHUB_BASE = "https://colab.research.google.com/github/" + GITHUB_PREFIX + "/";

  var SVG_MOON = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M13.2 9.8A5.5 5.5 0 0 1 6.2 2.8a5.5 5.5 0 1 0 7 7z"/></svg>';
  var SVG_SUN = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="8" r="3"/><path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1"/></svg>';

  var HTML_ESCAPE_MAP = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  /** Escape untrusted text before interpolating into HTML templates. */
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return HTML_ESCAPE_MAP[ch];
    });
  }

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { version: 1, items: {}, notes: {} };
      var parsed = JSON.parse(raw);
      return {
        version: 1,
        items: parsed && parsed.items && typeof parsed.items === "object" ? parsed.items : {},
        notes: parsed && parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {}
      };
    } catch (err) {
      return { version: 1, items: {}, notes: {} };
    }
  }

  function saveProgress(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 1,
        savedAt: new Date().toISOString(),
        items: state.items || {},
        notes: state.notes || {}
      }));
      return true;
    } catch (err) {
      return false;
    }
  }

  function isTopicDone(topicId) {
    if (!topicId) return false;
    return loadProgress().items[topicId] === "done";
  }

  function toggleTopicDone(topicId) {
    if (!topicId) return false;
    var state = loadProgress();
    var next = state.items[topicId] === "done" ? "todo" : "done";
    state.items[topicId] = next;
    saveProgress(state);
    return next === "done";
  }

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
    } catch (err) {
      return "light";
    }
  }

  function applyTheme(theme, buttonEl) {
    var mode = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
    var btn = buttonEl || document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = (mode === "dark" ? SVG_SUN : SVG_MOON) +
        "<span>" + (mode === "dark" ? "Light" : "Dark") + "</span>";
      btn.setAttribute("data-tooltip", mode === "dark" ? "Switch to crisp Light mode" : "Switch to Dark mode");
    }
  }

  function toggleTheme(buttonEl) {
    var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    var next = cur === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, next); } catch (err) {}
    applyTheme(next, buttonEl);
    return next;
  }

  function colabUrlFor(repoRelativePath, customPrefix) {
    var prefix = (customPrefix || GITHUB_PREFIX).replace(/^\/+|\/+$/g, "");
    var cleanPath = String(repoRelativePath || "").replace(/^\.\.\//, "").replace(/^\/+/, "");
    return "https://colab.research.google.com/github/" + prefix + "/" + cleanPath;
  }

  global.RoadmapCore = {
    STORAGE_KEY: STORAGE_KEY,
    THEME_KEY: THEME_KEY,
    GITHUB_PREFIX: GITHUB_PREFIX,
    COLAB_GITHUB_BASE: COLAB_GITHUB_BASE,
    escapeHtml: escapeHtml,
    loadProgress: loadProgress,
    saveProgress: saveProgress,
    isTopicDone: isTopicDone,
    toggleTopicDone: toggleTopicDone,
    getSavedTheme: getSavedTheme,
    applyTheme: applyTheme,
    toggleTheme: toggleTheme,
    colabUrlFor: colabUrlFor
  };
}(window));
