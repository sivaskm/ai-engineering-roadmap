(function () {
  "use strict";

  var STORAGE_KEY = "ai-roadmap-progress-v1";
  var THEME_KEY = "ai-roadmap-theme-v1";
  var ROADMAP_SECTION_URL = "../roadmap-app/index.html#/chapter/ch-1-2";
  var COLAB_BASE = "https://colab.research.google.com/github/sivaskm/ai-engineering-roadmap/blob/main/chapter-1.2/";

  var SVG_MOON = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M13.2 9.8A5.5 5.5 0 0 1 6.2 2.8a5.5 5.5 0 1 0 7 7z"/></svg>';
  var SVG_SUN = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="8" r="3"/><path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1"/></svg>';

  function applyTheme(theme) {
    var mode = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = (mode === "dark" ? SVG_SUN : SVG_MOON) + "<span>" + (mode === "dark" ? "Light" : "Dark") + "</span>";
      btn.setAttribute("data-tooltip", mode === "dark" ? "Switch to crisp Light mode" : "Switch to Dark mode");
    }
  }

  function toggleTheme() {
    var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    var next = cur === "dark" ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    applyTheme(next);
  }

  try { applyTheme(localStorage.getItem(THEME_KEY) || "light"); } catch (e) { applyTheme("light"); }

  var topics = [
    { id: "index", topicId: null, file: "index.html", num: "1.2", title: "Chapter overview", score: "", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
    { id: "01", topicId: "1-2-t1", file: "01-llm-api-integration.html", num: "1.2.1", title: "LLM API & SDK integration", score: "5/5", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
    { id: "02", topicId: "1-2-t3", file: "02-prompt-context-engineering.html", num: "1.2.2", title: "Prompt & context engineering", score: "4/5", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
    { id: "03", topicId: "1-2-t4", file: "03-structured-outputs.html", num: "1.2.3", title: "Structured outputs & JSON schema", score: "4/5", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
    { id: "04", topicId: "1-2-t2", file: "04-tool-calling.html", num: "1.2.4", title: "Tool calling & function schemas", score: "5/5", nb: "colabs/02_tool_calling_and_evals.ipynb" },
    { id: "05", topicId: "1-2-t5", file: "05-token-latency-cost.html", num: "1.2.5", title: "Token, latency & cost budgets", score: "4/5", nb: "colabs/03_tokens_latency_cost_caching_fallback.ipynb" },
    { id: "06", topicId: "1-2-t6", file: "06-caching-batching-fallback.html", num: "1.2.6", title: "Caching, batching & fallbacks", score: "4/5", nb: "colabs/03_tokens_latency_cost_caching_fallback.ipynb" },
    { id: "07", topicId: "1-2-t7", file: "07-rag-vs-fine-tuning-vs-deterministic.html", num: "1.2.7", title: "RAG vs fine-tuning vs deterministic logic", score: "4/5", nb: "colabs/04_rag_vs_finetuning_vs_deterministic.ipynb" },
    { id: "08", topicId: "1-2-t8", file: "08-multimodal-optional.html", num: "1.2.8", title: "Multimodal features (optional)", score: "2/5", nb: "colabs/05_multimodal_and_frameworks_optional.ipynb" },
    { id: "09", topicId: "1-2-t9", file: "09-frameworks-optional.html", num: "1.2.9", title: "Framework shortcuts (optional)", score: "2/5", nb: "colabs/05_multimodal_and_frameworks_optional.ipynb" }
  ];

  var notebooks = [
    { file: "colabs/01_llm_api_prompts_structured.ipynb", blog: "01-llm-api-integration.html", title: "API, prompting & structured outputs" },
    { file: "colabs/02_tool_calling_and_evals.ipynb", blog: "04-tool-calling.html", title: "Tool calling, schemas & agent loop" },
    { file: "colabs/03_tokens_latency_cost_caching_fallback.ipynb", blog: "05-token-latency-cost.html", title: "Tokens, cost, caching & fallback" },
    { file: "colabs/04_rag_vs_finetuning_vs_deterministic.ipynb", blog: "07-rag-vs-fine-tuning-vs-deterministic.html", title: "RAG vs fine-tuning decision lab" },
    { file: "colabs/05_multimodal_and_frameworks_optional.ipynb", blog: "08-multimodal-optional.html", title: "Multimodal & framework adapters (opt.)" }
  ];

  var SVG_BACK = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5"/></svg>';
  var SVG_CHECK = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3.2 8.4l3.1 3.1 6.5-6.8"/></svg>';
  var SVG_NOTEBOOK = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="2" width="11" height="12" rx="1.5"/><path d="M5.5 2v12M8 5.5h3.5M8 8h3.5M8 10.5h2.5"/></svg>';
  var SVG_EXTERNAL = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6.5 3.5h6v6M12.5 3.5L6.5 9.5M10.5 10.5v2h-7v-7h2"/></svg>';
  var SVG_COPY = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="8" height="9" rx="1.2"/><path d="M3 11V3.5A1.5 1.5 0 0 1 4.5 2H11"/></svg>';
  var SVG_BULB = '<svg class="callout-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5.5 11.5h5M6.2 13.5h3.6M8 2a4 4 0 0 0-2.4 7.2c.5.4.9 1 .9 1.6v.2h3v-.2c0-.6.4-1.2.9-1.6A4 4 0 0 0 8 2z"/></svg>';
  var SVG_WARN = '<svg class="callout-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 2.2L1.8 13.2h12.4L8 2.2z"/><path d="M8 6.3v3.5M8 11.4h.01"/></svg>';
  var SVG_INFO = '<svg class="callout-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 7.2v4M8 4.8h.01"/></svg>';

  var page = document.body.getAttribute("data-page") || "index";
  var currentTopic = topics.filter(function (t) { return t.id === page; })[0] || null;
  var sidebar = document.getElementById("sidebar");
  var menuBtn = document.getElementById("menu-btn");
  var overlay = document.getElementById("overlay");

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && parsed.items && typeof parsed.items === "object" ? parsed : { version: 1, items: {}, notes: {} };
    } catch (e) {
      return { version: 1, items: {}, notes: {} };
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
    state.savedAt = new Date().toISOString();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    return next === "done";
  }

  // Clean, clutter-free topbar: Brand + "Section 1.2" back button on left, Theme toggle on right
  var topbar = document.querySelector(".topbar");
  if (topbar && page !== "notebook") {
    topbar.innerHTML =
      '<div class="topbar-left">' +
        '<a class="brand" href="index.html"><span class="brand-mark">1.2</span>LLM Fundamentals</a>' +
        '<a class="back-section-btn has-tooltip" href="' + ROADMAP_SECTION_URL + '" data-tooltip="Back to Chapter 1.2 checklist">' + SVG_BACK + '<span>Section 1.2</span></a>' +
      '</div>' +
      '<div class="topbar-right">' +
        '<button type="button" class="theme-toggle-btn has-tooltip" id="theme-toggle" data-tooltip="Switch Light / Dark mode"></button>' +
        '<button class="menu-btn" id="menu-btn" type="button" aria-controls="sidebar" aria-expanded="false">Topics</button>' +
      "</div>";
    menuBtn = document.getElementById("menu-btn");
  }
  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    try { applyTheme(localStorage.getItem(THEME_KEY) || "light"); } catch (e) { applyTheme("light"); }
    themeBtn.addEventListener("click", toggleTheme);
  }

  if (topbar && !document.querySelector(".reading-progress")) {
    var progEl = document.createElement("div");
    progEl.className = "reading-progress";
    progEl.setAttribute("aria-hidden", "true");
    progEl.innerHTML = '<span id="reading-progress-fill"></span>';
    topbar.insertAdjacentElement("afterend", progEl);
  }

  function renderSidebar() {
    if (!sidebar) return;
    var html = '<div class="side-head"><strong>LLM Application Fundamentals</strong><span>Chapter 1.2 · Interview-ready</span></div>';
    html += '<p class="side-group-label">Topics</p>';
    topics.forEach(function (topic, index) {
      if (index === 1) html += '<p class="side-group-label">Core topics</p>';
      if (index === 8) html += '<p class="side-group-label">Optional</p>';
      var done = isTopicDone(topic.topicId);
      html += '<a class="side-link' + (page === topic.id ? " active" : "") + '" href="' + topic.file + '"' + (page === topic.id ? ' aria-current="page"' : "") + ">" +
        '<span class="side-num">' + topic.num + "</span>" +
        '<span><span class="side-title">' + topic.title + "</span></span>" +
        (topic.topicId ? '<span class="side-done-dot' + (done ? " done" : "") + '" title="' + (done ? "Completed in tracker" : "Not marked done yet") + '"></span>' : "<span></span>") +
        "</a>";
    });
    html += '<p class="side-group-label">Colab notebooks</p>';
    notebooks.forEach(function (notebook) {
      var colabHref = COLAB_BASE + notebook.file;
      html += '<a class="side-link has-tooltip" href="' + colabHref + '" target="_blank" rel="noopener" data-tooltip="Open directly in Google Colab"><span class="side-num">colab</span><span><span class="side-title">' + notebook.title + "</span></span><span></span></a>";
    });
    html += '<p class="side-foot">Default notebooks run in mock mode without an API key. Add <span class="mono">OPENAI_API_KEY</span> in Colab to switch to a real LLM.</p>';
    sidebar.innerHTML = html;
  }
  renderSidebar();

  // Ensure layout has a right sticky study rail so wide screens have zero empty right void
  var layoutEl = document.querySelector(".layout");
  var mainEl = document.getElementById("main");
  var rightRail = document.getElementById("right-rail");
  if (layoutEl && !rightRail && page !== "notebook") {
    rightRail = document.createElement("aside");
    rightRail.id = "right-rail";
    rightRail.className = "right-rail";
    rightRail.setAttribute("aria-label", "Topic navigation and actions");
    layoutEl.appendChild(rightRail);
  }

  function syncDoneButtons(done) {
    document.querySelectorAll(".mark-done-btn").forEach(function (btn) {
      btn.classList.toggle("done", done);
      btn.querySelector("span").textContent = done ? "Completed" : "Mark Done";
    });
  }

  function buildBlogRail() {
    if (!rightRail || page === "notebook") return;
    var headings = Array.prototype.slice.call(document.querySelectorAll("#main h2"));
    var tocHtml = headings.map(function (h, i) {
      if (!h.id) h.id = "sec-" + (i + 1);
      return '<li><a href="#' + h.id + '">' + h.textContent + "</a></li>";
    }).join("");

    var nbHref = currentTopic ? (COLAB_BASE + currentTopic.nb) : "https://colab.research.google.com/";
    var done = currentTopic && currentTopic.topicId ? isTopicDone(currentTopic.topicId) : false;

    rightRail.innerHTML =
      '<div class="rail-card">' +
        '<p class="rail-title">Actions</p>' +
        '<div class="rail-actions">' +
          (currentTopic && currentTopic.topicId
            ? '<button type="button" class="mark-done-btn has-tooltip' + (done ? " done" : "") + '" id="rail-done-btn" data-tooltip="Sync completion status with Roadmap Tracker">' + SVG_CHECK + '<span>' + (done ? "Completed" : "Mark Done") + "</span></button>"
            : "") +
          '<a class="colab-btn small-btn has-tooltip" href="' + nbHref + '" target="_blank" rel="noopener" data-tooltip="Open directly in Google Colab">' + SVG_NOTEBOOK + '<span>Open in Colab</span></a>' +
        "</div>" +
      "</div>" +
      (tocHtml ? '<div class="rail-card"><p class="rail-title">On this page</p><ul class="rail-toc" id="rail-toc">' + tocHtml + "</ul></div>" : "");

    var doneBtn = document.getElementById("rail-done-btn");
    if (doneBtn && currentTopic && currentTopic.topicId) {
      doneBtn.addEventListener("click", function () {
        var nowDone = toggleTopicDone(currentTopic.topicId);
        syncDoneButtons(nowDone);
        renderSidebar();
      });
    }
  }
  buildBlogRail();

  window.buildNotebookRail = function (tocItems, nbPath) {
    if (!rightRail) return;
    var tocHtml = (tocItems || []).map(function (item) {
      return '<li><a href="#' + item.id + '">' + item.label + "</a></li>";
    }).join("");
    rightRail.innerHTML =
      '<div class="rail-card">' +
        '<p class="rail-title">Notebook actions</p>' +
        '<div class="rail-actions">' +
          '<a class="back-section-btn has-tooltip" style="justify-content:center;" href="' + ROADMAP_SECTION_URL + '" data-tooltip="Back to Chapter 1.2 checklist">' + SVG_BACK + '<span>Back to Section 1.2</span></a>' +
          '<a class="colab-btn secondary small-btn" href="index.html"><span>Chapter 1.2 Overview</span></a>' +
        "</div>" +
      "</div>" +
      (tocHtml ? '<div class="rail-card"><p class="rail-title">Notebook sections</p><ul class="rail-toc" id="rail-toc">' + tocHtml + "</ul></div>" : "");
  };

  // Scroll spy + Reading progress bar
  var progressFill = document.getElementById("reading-progress-fill");
  function updateScrollState() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressFill && docHeight > 0) {
      progressFill.style.width = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) + "%";
    }
    var tocLinks = document.querySelectorAll("#rail-toc a");
    if (!tocLinks.length) return;
    var activeId = null;
    tocLinks.forEach(function (link) {
      var target = document.querySelector(link.getAttribute("href"));
      if (target && target.getBoundingClientRect().top <= 130) {
        activeId = link.getAttribute("href");
      }
    });
    tocLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === activeId);
    });
  }
  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // Prev/next navigation
  var prevNext = document.getElementById("prevnext");
  if (prevNext) {
    var idx = topics.findIndex(function (topic) { return topic.id === page; });
    var prev = idx > 0 ? topics[idx - 1] : null;
    var next = idx >= 0 && idx < topics.length - 1 ? topics[idx + 1] : null;
    var navHtml = "";
    if (prev) {
      navHtml += '<a href="' + prev.file + '"><span>Previous</span>' + prev.num + " " + prev.title + "</a>";
    } else {
      navHtml += "<span></span>";
    }
    if (next) {
      navHtml += '<a class="next" href="' + next.file + '"><span>Next</span>' + next.num + " " + next.title + "</a>";
    }
    prevNext.innerHTML = navHtml;
  }

  // Upgrade Callout Boxes with crisp SVG icons
  document.querySelectorAll(".callout").forEach(function (box) {
    if (box.querySelector(".callout-icon")) return;
    var icon = SVG_BULB;
    if (box.classList.contains("warn")) icon = SVG_WARN;
    else if (box.classList.contains("blue")) icon = SVG_INFO;
    var inner = box.innerHTML;
    box.innerHTML = icon + '<div class="callout-body">' + inner + "</div>";
  });

  // Add Expand/Collapse All toggle button above Interview Q&A lists
  var firstQa = document.querySelector("details.qa");
  if (firstQa) {
    var allQas = document.querySelectorAll("details.qa");
    var bar = document.createElement("div");
    bar.className = "qa-controls";
    bar.innerHTML = '<span class="small">' + allQas.length + ' interview questions — try answering out loud before revealing</span>' +
      '<button type="button" class="qa-toggle-btn has-tooltip" data-tooltip="Expand or collapse all interview answers">Expand all answers</button>';
    firstQa.parentNode.insertBefore(bar, firstQa);
    var toggleBtn = bar.querySelector(".qa-toggle-btn");
    toggleBtn.addEventListener("click", function () {
      var anyClosed = Array.prototype.some.call(allQas, function (el) { return !el.open; });
      allQas.forEach(function (el) { el.open = anyClosed; });
      toggleBtn.textContent = anyClosed ? "Collapse all answers" : "Expand all answers";
    });
  }

  // Declutter hero meta-row: keep only the primary importance badge on topic pages
  if (page !== "index" && page !== "notebook") {
    document.querySelectorAll(".meta-row .badge").forEach(function (b, i) {
      if (i > 0) b.style.display = "none";
    });
  }

  // Route blog notebook buttons directly to Google Colab via GitHub
  document.querySelectorAll(".colab-btn").forEach(function (btn) {
    var href = btn.getAttribute("href") || "";
    if (href.indexOf("colab.research.google.com") !== -1 && btn.closest(".btn-row")) {
      btn.style.display = "none";
      return;
    }
    if (href.indexOf("colabs/") === 0 && href.indexOf(".ipynb") !== -1) {
      btn.setAttribute("href", COLAB_BASE + href);
      btn.setAttribute("target", "_blank");
      btn.setAttribute("rel", "noopener");
      btn.removeAttribute("download");
      btn.setAttribute("data-tooltip", "Open directly in Google Colab");
      btn.textContent = btn.textContent.replace(/^(Download|Open)\s+/i, "Open in Colab: ");
    }
    if (!btn.querySelector("svg")) {
      var isColabSite = (btn.getAttribute("href") || "").indexOf("colab.research.google.com") !== -1;
      var icon = isColabSite ? SVG_EXTERNAL : SVG_NOTEBOOK;
      btn.classList.add("has-tooltip");
      if (!btn.getAttribute("data-tooltip")) {
        btn.setAttribute("data-tooltip", isColabSite ? "Open directly in Google Colab" : "Open tutorial");
      }
      btn.innerHTML = icon + "<span>" + btn.textContent + "</span>";
    }
  });

  // Single-pass VS Code Dark+ syntax highlighter
  function escHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  var CTRL_WORDS = {
    "import": 1, "from": 1, "as": 1, "return": 1, "yield": 1, "if": 1, "elif": 1, "else": 1,
    "for": 1, "in": 1, "while": 1, "break": 1, "continue": 1, "pass": 1, "try": 1, "except": 1,
    "finally": 1, "raise": 1, "with": 1, "async": 1, "await": 1
  };
  var KW_WORDS = {
    "def": 1, "class": 1, "lambda": 1, "True": 1, "False": 1, "None": 1, "true": 1, "false": 1,
    "null": 1, "and": 1, "or": 1, "not": 1, "is": 1, "global": 1, "nonlocal": 1, "assert": 1, "del": 1
  };
  var TYPE_WORDS = {
    "str": 1, "int": 1, "float": 1, "bool": 1, "dict": 1, "list": 1, "tuple": 1, "set": 1,
    "object": 1, "Exception": 1, "ValueError": 1, "TimeoutError": 1, "ValidationError": 1,
    "BaseModel": 1, "Field": 1, "Literal": 1, "Protocol": 1, "Any": 1, "Optional": 1,
    "dataclass": 1, "asyncio": 1, "httpx": 1, "json": 1, "OpenAI": 1, "AsyncOpenAI": 1,
    "Anthropic": 1, "AsyncAnthropic": 1, "genai": 1, "types": 1, "Counter": 1, "re": 1,
    "hashlib": 1, "time": 1, "random": 1, "math": 1
  };

  function highlightCode(source) {
    var tokenRe = /(#[^\n]*)|((?:f|r|b|fr|rf)?"""[\s\S]*?"""|(?:f|r|b|fr|rf)?'''[\s\S]*?''')|((?:f|r|b|fr|rf)?"(?:\\.|[^"\\\n])*"|(?:f|r|b|fr|rf)?'(?:\\.|[^'\\\n])*')|(@[A-Za-z_][A-Za-z0-9_\.]*)|\b(\d+(?:_\d+)*(?:\.\d+)?)\b|\b([A-Za-z_][A-Za-z0-9_]*)\b/g;
    var out = "";
    var last = 0;
    var match;

    while ((match = tokenRe.exec(source)) !== null) {
      if (match.index > last) out += escHtml(source.slice(last, match.index));
      var cmt = match[1], tri = match[2], str = match[3], dec = match[4], num = match[5], word = match[6];
      var nextChar = source.charAt(tokenRe.lastIndex);
      var rest = source.slice(tokenRe.lastIndex);

      if (cmt) out += '<span class="tok-cmt">' + escHtml(cmt) + "</span>";
      else if (tri) out += '<span class="tok-str">' + escHtml(tri) + "</span>";
      else if (str) out += '<span class="' + (/^\s*:/.test(rest) ? "tok-key" : "tok-str") + '">' + escHtml(str) + "</span>";
      else if (dec) out += '<span class="tok-dec">' + escHtml(dec) + "</span>";
      else if (num) out += '<span class="tok-num">' + escHtml(num) + "</span>";
      else if (word) {
        if (CTRL_WORDS[word]) out += '<span class="tok-ctrl">' + escHtml(word) + "</span>";
        else if (KW_WORDS[word]) out += '<span class="tok-kw">' + escHtml(word) + "</span>";
        else if (TYPE_WORDS[word] || /^[A-Z][A-Za-z0-9_]+$/.test(word)) out += '<span class="tok-type">' + escHtml(word) + "</span>";
        else if (nextChar === "(") out += '<span class="tok-fn">' + escHtml(word) + "</span>";
        else if (/^=[^=]/.test(rest) && last > 0 && /[(,\n]\s*$/.test(source.slice(Math.max(0, match.index - 12), match.index))) {
          out += '<span class="tok-key">' + escHtml(word) + "</span>";
        } else out += escHtml(word);
      }
      last = tokenRe.lastIndex;
    }
    if (last < source.length) out += escHtml(source.slice(last));
    return out;
  }

  window.enhanceCodeBlocks = function (rootNode) {
    (rootNode || document).querySelectorAll("pre > code").forEach(function (codeEl) {
      if (codeEl.dataset.highlighted) return;
      codeEl.dataset.highlighted = "1";
      var rawText = codeEl.textContent || "";
      codeEl.innerHTML = highlightCode(rawText);

      var pre = codeEl.parentElement;
      var label = pre.previousElementSibling;
      if (label && label.classList.contains("code-label")) {
        var spans = label.querySelectorAll("span");
        var titleText = spans[0] ? spans[0].textContent : "Python";
        var tagText = spans[1] ? spans[1].textContent : "";
        label.innerHTML =
          '<span class="code-label-left"><span class="vscode-dots" aria-hidden="true"><span></span><span></span><span></span></span><span>' + escHtml(titleText) + '</span></span>' +
          '<span class="code-label-right">' + (tagText ? '<span class="code-tag">' + escHtml(tagText) + '</span>' : "") +
          '<button type="button" class="copy-btn has-tooltip" data-tooltip="Copy snippet to clipboard">' + SVG_COPY + '<span>Copy</span></button></span>';

        var copyBtn = label.querySelector(".copy-btn");
        copyBtn.addEventListener("click", function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(rawText).catch(function () {});
          }
          copyBtn.classList.add("copied");
          copyBtn.querySelector("span").textContent = "Copied";
          window.setTimeout(function () {
            copyBtn.classList.remove("copied");
            copyBtn.querySelector("span").textContent = "Copy";
          }, 1600);
        });
      }
    });
  };
  window.enhanceCodeBlocks(document);

  function close() {
    if (sidebar) sidebar.classList.remove("open");
    if (overlay) overlay.classList.remove("open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = !sidebar.classList.contains("open");
      sidebar.classList.toggle("open", open);
      if (overlay) overlay.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }
  if (overlay) overlay.addEventListener("click", close);
  document.addEventListener("click", function (event) {
    if (event.target.closest(".side-link")) close();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") close();
  });
}());
