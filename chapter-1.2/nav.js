(function (global) {
  "use strict";

  var Core = global.RoadmapCore;
  var ROADMAP_SECTION_URL = "../roadmap-app/index.html#/chapter/ch-1-2";

  var TOPICS = [
    { id: "index", topicId: null, file: "index.html", num: "1.2", title: "Chapter overview", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
    { id: "01", topicId: "1-2-t1", file: "01-llm-api-integration.html", num: "1.2.1", title: "LLM API & SDK integration", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
    { id: "02", topicId: "1-2-t3", file: "02-prompt-context-engineering.html", num: "1.2.2", title: "Prompt & context engineering", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
    { id: "03", topicId: "1-2-t4", file: "03-structured-outputs.html", num: "1.2.3", title: "Structured outputs & JSON schema", nb: "colabs/01_llm_api_prompts_structured.ipynb" },
    { id: "04", topicId: "1-2-t2", file: "04-tool-calling.html", num: "1.2.4", title: "Tool calling & function schemas", nb: "colabs/02_tool_calling_and_evals.ipynb" },
    { id: "05", topicId: "1-2-t5", file: "05-token-latency-cost.html", num: "1.2.5", title: "Token, latency & cost budgets", nb: "colabs/03_tokens_latency_cost_caching_fallback.ipynb" },
    { id: "06", topicId: "1-2-t6", file: "06-caching-batching-fallback.html", num: "1.2.6", title: "Caching, batching & fallbacks", nb: "colabs/03_tokens_latency_cost_caching_fallback.ipynb" },
    { id: "07", topicId: "1-2-t7", file: "07-rag-vs-fine-tuning-vs-deterministic.html", num: "1.2.7", title: "RAG vs fine-tuning vs deterministic logic", nb: "colabs/04_rag_vs_finetuning_vs_deterministic.ipynb" },
    { id: "08", topicId: "1-2-t8", file: "08-multimodal-optional.html", num: "1.2.8", title: "Multimodal features (optional)", nb: "colabs/05_multimodal_and_frameworks_optional.ipynb" },
    { id: "09", topicId: "1-2-t9", file: "09-frameworks-optional.html", num: "1.2.9", title: "Framework shortcuts (optional)", nb: "colabs/05_multimodal_and_frameworks_optional.ipynb" }
  ];

  var NOTEBOOKS = [
    { file: "colabs/01_llm_api_prompts_structured.ipynb", title: "API, prompting & structured outputs" },
    { file: "colabs/02_tool_calling_and_evals.ipynb", title: "Tool calling, schemas & agent loop" },
    { file: "colabs/03_tokens_latency_cost_caching_fallback.ipynb", title: "Tokens, cost, caching & fallback" },
    { file: "colabs/04_rag_vs_finetuning_vs_deterministic.ipynb", title: "RAG vs fine-tuning decision lab" },
    { file: "colabs/05_multimodal_and_frameworks_optional.ipynb", title: "Multimodal & framework adapters (opt.)" }
  ];

  var SVG_BACK = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5"/></svg>';
  var SVG_CHECK = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3.2 8.4l3.1 3.1 6.5-6.8"/></svg>';
  var SVG_NOTEBOOK = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="2" width="11" height="12" rx="1.5"/><path d="M5.5 2v12M8 5.5h3.5M8 8h3.5M8 10.5h2.5"/></svg>';
  var SVG_EXTERNAL = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6.5 3.5h6v6M12.5 3.5L6.5 9.5M10.5 10.5v2h-7v-7h2"/></svg>';
  var SVG_BULB = '<svg class="callout-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5.5 11.5h5M6.2 13.5h3.6M8 2a4 4 0 0 0-2.4 7.2c.5.4.9 1 .9 1.6v.2h3v-.2c0-.6.4-1.2.9-1.6A4 4 0 0 0 8 2z"/></svg>';
  var SVG_WARN = '<svg class="callout-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 2.2L1.8 13.2h12.4L8 2.2z"/><path d="M8 6.3v3.5M8 11.4h.01"/></svg>';
  var SVG_INFO = '<svg class="callout-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 7.2v4M8 4.8h.01"/></svg>';

  Core.applyTheme(Core.getSavedTheme());

  var page = document.body.getAttribute("data-page") || "index";
  var currentTopic = TOPICS.filter(function (t) { return t.id === page; })[0] || null;
  var sidebar = document.getElementById("sidebar");
  var menuBtn = document.getElementById("menu-btn");
  var overlay = document.getElementById("overlay");

  function setupTopbar() {
    var topbar = document.querySelector(".topbar");
    if (!topbar) return;
    if (page !== "notebook") {
      topbar.innerHTML =
        '<div class="topbar-left">' +
          '<a class="brand" href="index.html"><span class="brand-mark">1.2</span>LLM Fundamentals</a>' +
          '<a class="back-section-btn has-tooltip" href="' + ROADMAP_SECTION_URL + '" data-tooltip="Back to Chapter 1.2 checklist">' + SVG_BACK + "<span>Section 1.2</span></a>" +
        "</div>" +
        '<div class="topbar-right">' +
          '<button type="button" class="theme-toggle-btn has-tooltip" id="theme-toggle" data-tooltip="Switch Light / Dark mode"></button>' +
          '<button class="menu-btn" id="menu-btn" type="button" aria-controls="sidebar" aria-expanded="false">Topics</button>' +
        "</div>";
      menuBtn = document.getElementById("menu-btn");
    }
    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      Core.applyTheme(Core.getSavedTheme(), themeBtn);
      themeBtn.addEventListener("click", function () { Core.toggleTheme(themeBtn); });
    }
    if (!document.querySelector(".reading-progress")) {
      var progEl = document.createElement("div");
      progEl.className = "reading-progress";
      progEl.setAttribute("aria-hidden", "true");
      progEl.innerHTML = '<span id="reading-progress-fill"></span>';
      topbar.insertAdjacentElement("afterend", progEl);
    }
  }

  function renderSidebar() {
    if (!sidebar) return;
    var html = '<div class="side-head"><strong>LLM Application Fundamentals</strong><span>Chapter 1.2 · Interview-ready</span></div>';
    html += '<p class="side-group-label">Topics</p>';
    TOPICS.forEach(function (topic, index) {
      if (index === 1) html += '<p class="side-group-label">Core topics</p>';
      if (index === 8) html += '<p class="side-group-label">Optional</p>';
      var done = Core.isTopicDone(topic.topicId);
      html += '<a class="side-link' + (page === topic.id ? " active" : "") + '" href="' + topic.file + '"' + (page === topic.id ? ' aria-current="page"' : "") + ">" +
        '<span class="side-num">' + topic.num + "</span>" +
        '<span><span class="side-title">' + topic.title + "</span></span>" +
        (topic.topicId ? '<span class="side-done-dot' + (done ? " done" : "") + '" title="' + (done ? "Completed in tracker" : "Not marked done yet") + '"></span>' : "<span></span>") +
        "</a>";
    });
    html += '<p class="side-group-label">Colab notebooks</p>';
    NOTEBOOKS.forEach(function (notebook) {
      var colabHref = Core.colabUrlFor("chapter-1.2/" + notebook.file);
      html += '<a class="side-link has-tooltip" href="' + colabHref + '" target="_blank" rel="noopener" data-tooltip="Open directly in Google Colab"><span class="side-num">colab</span><span><span class="side-title">' + notebook.title + "</span></span><span></span></a>";
    });
    html += '<p class="side-foot">Notebooks 1–2 use <span class="mono">OPENAI_API_KEY</span> in Colab Secrets; Notebooks 3–5 run pure Python with no key.</p>';
    sidebar.innerHTML = html;
  }

  function ensureRightRail() {
    var layoutEl = document.querySelector(".layout");
    var rail = document.getElementById("right-rail");
    if (layoutEl && !rail && page !== "notebook") {
      rail = document.createElement("aside");
      rail.id = "right-rail";
      rail.className = "right-rail";
      rail.setAttribute("aria-label", "Topic navigation and actions");
      layoutEl.appendChild(rail);
    }
    return rail;
  }

  var rightRail = ensureRightRail();

  function buildBlogRail() {
    if (!rightRail || page === "notebook") return;
    var headings = Array.prototype.slice.call(document.querySelectorAll("#main h2"));
    var tocHtml = headings.map(function (h, i) {
      if (!h.id) h.id = "sec-" + (i + 1);
      return '<li><a href="#' + h.id + '">' + Core.escapeHtml(h.textContent) + "</a></li>";
    }).join("");

    var nbHref = currentTopic ? Core.colabUrlFor("chapter-1.2/" + currentTopic.nb) : "https://colab.research.google.com/";
    var done = currentTopic && currentTopic.topicId ? Core.isTopicDone(currentTopic.topicId) : false;

    rightRail.innerHTML =
      '<div class="rail-card">' +
        '<p class="rail-title">Actions</p>' +
        '<div class="rail-actions">' +
          (currentTopic && currentTopic.topicId
            ? '<button type="button" class="mark-done-btn has-tooltip' + (done ? " done" : "") + '" id="rail-done-btn" data-tooltip="Sync completion status with Roadmap Tracker">' + SVG_CHECK + "<span>" + (done ? "Completed" : "Mark Done") + "</span></button>"
            : "") +
          '<a class="colab-btn small-btn has-tooltip" href="' + nbHref + '" target="_blank" rel="noopener" data-tooltip="Open directly in Google Colab">' + SVG_NOTEBOOK + "<span>Open in Colab</span></a>" +
        "</div>" +
      "</div>" +
      (tocHtml ? '<div class="rail-card"><p class="rail-title">On this page</p><ul class="rail-toc" id="rail-toc">' + tocHtml + "</ul></div>" : "");

    var doneBtn = document.getElementById("rail-done-btn");
    if (doneBtn && currentTopic && currentTopic.topicId) {
      doneBtn.addEventListener("click", function () {
        var nowDone = Core.toggleTopicDone(currentTopic.topicId);
        document.querySelectorAll(".mark-done-btn").forEach(function (btn) {
          btn.classList.toggle("done", nowDone);
          btn.querySelector("span").textContent = nowDone ? "Completed" : "Mark Done";
        });
        renderSidebar();
      });
    }
  }

  global.buildNotebookRail = function (tocItems) {
    if (!rightRail) return;
    var tocHtml = (tocItems || []).map(function (item) {
      return '<li><a href="#' + item.id + '">' + Core.escapeHtml(item.label) + "</a></li>";
    }).join("");
    rightRail.innerHTML =
      '<div class="rail-card">' +
        '<p class="rail-title">Notebook actions</p>' +
        '<div class="rail-actions">' +
          '<a class="back-section-btn has-tooltip" style="justify-content:center;" href="' + ROADMAP_SECTION_URL + '" data-tooltip="Back to Chapter 1.2 checklist">' + SVG_BACK + "<span>Back to Section 1.2</span></a>" +
          '<a class="colab-btn secondary small-btn" href="index.html"><span>Chapter 1.2 Overview</span></a>' +
        "</div>" +
      "</div>" +
      (tocHtml ? '<div class="rail-card"><p class="rail-title">Notebook sections</p><ul class="rail-toc" id="rail-toc">' + tocHtml + "</ul></div>" : "");
  };

  function setupScrollSpy() {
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
  }

  function buildPrevNext() {
    var prevNext = document.getElementById("prevnext");
    if (!prevNext) return;
    var idx = TOPICS.findIndex(function (topic) { return topic.id === page; });
    var prev = idx > 0 ? TOPICS[idx - 1] : null;
    var next = idx >= 0 && idx < TOPICS.length - 1 ? TOPICS[idx + 1] : null;
    prevNext.innerHTML =
      (prev ? '<a href="' + prev.file + '"><span>Previous</span>' + prev.num + " " + prev.title + "</a>" : "<span></span>") +
      (next ? '<a class="next" href="' + next.file + '"><span>Next</span>' + next.num + " " + next.title + "</a>" : "");
  }

  function decorateCalloutsAndQa() {
    document.querySelectorAll(".callout").forEach(function (box) {
      if (box.querySelector(".callout-icon")) return;
      var icon = box.classList.contains("warn") ? SVG_WARN : box.classList.contains("blue") ? SVG_INFO : SVG_BULB;
      box.innerHTML = icon + '<div class="callout-body">' + box.innerHTML + "</div>";
    });

    var firstQa = document.querySelector("details.qa");
    if (!firstQa || !firstQa.parentNode) return;
    var allQas = document.querySelectorAll("details.qa");
    var bar = document.createElement("div");
    bar.className = "qa-controls";
    bar.innerHTML = '<span class="small">' + allQas.length + " interview questions — try answering out loud before revealing</span>" +
      '<button type="button" class="qa-toggle-btn has-tooltip" data-tooltip="Expand or collapse all interview answers">Expand all answers</button>';
    firstQa.parentNode.insertBefore(bar, firstQa);
    var toggleBtn = bar.querySelector(".qa-toggle-btn");
    toggleBtn.addEventListener("click", function () {
      var anyClosed = Array.prototype.some.call(allQas, function (el) { return !el.open; });
      allQas.forEach(function (el) { el.open = anyClosed; });
      toggleBtn.textContent = anyClosed ? "Collapse all answers" : "Expand all answers";
    });
  }

  function normalizeColabButtons() {
    document.querySelectorAll(".colab-btn").forEach(function (btn) {
      var href = btn.getAttribute("href") || "";
      if (href.indexOf("colabs/") === 0 && href.indexOf(".ipynb") !== -1) {
        btn.setAttribute("href", Core.colabUrlFor("chapter-1.2/" + href));
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener");
        btn.removeAttribute("download");
        btn.setAttribute("data-tooltip", "Open directly in Google Colab");
        btn.textContent = btn.textContent.replace(/^(Download|Open)\s+/i, "Open in Colab: ");
      }
      if (!btn.querySelector("svg")) {
        var isColab = (btn.getAttribute("href") || "").indexOf("colab.research.google.com") !== -1;
        btn.classList.add("has-tooltip");
        if (!btn.getAttribute("data-tooltip")) {
          btn.setAttribute("data-tooltip", isColab ? "Open directly in Google Colab" : "Open tutorial");
        }
        btn.innerHTML = (isColab ? SVG_EXTERNAL : SVG_NOTEBOOK) + "<span>" + btn.textContent + "</span>";
      }
    });
  }

  function setupMobileDrawer() {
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
  }

  setupTopbar();
  renderSidebar();
  buildBlogRail();
  setupScrollSpy();
  buildPrevNext();
  decorateCalloutsAndQa();
  normalizeColabButtons();
  if (global.enhanceCodeBlocks) global.enhanceCodeBlocks(document);
  setupMobileDrawer();
}(window));
