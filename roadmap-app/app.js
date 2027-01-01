(function () {
  "use strict";

  var Core = window.RoadmapCore;
  var Store = window.RoadmapState;
  var Views = window.RoadmapViews;

  var ui = { topicFilter: "all", trackerFilter: "all", search: "" };
  var currentRoute = { view: "dashboard" };
  var toastTimer = null;

  var els = {
    main: document.getElementById("main"),
    sidebar: document.getElementById("sidebar"),
    overlay: document.getElementById("sidebar-overlay"),
    chapterNav: document.getElementById("chapter-nav"),
    viewTitle: document.getElementById("view-title"),
    topPercent: document.getElementById("top-percent"),
    topProgressFill: document.getElementById("top-progress-fill"),
    sidebarPercent: document.getElementById("sidebar-percent"),
    sidebarProgressFill: document.getElementById("sidebar-progress-fill"),
    sidebarProgressNote: document.getElementById("sidebar-progress-note"),
    search: document.getElementById("chapter-search"),
    toast: document.getElementById("toast"),
    menuToggle: document.getElementById("menu-toggle"),
    importFile: document.getElementById("import-file")
  };

  function notifySaveFailure() {
    showToast("Progress could not be saved in this browser. Use Export to back it up.");
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      els.toast.classList.remove("visible");
    }, 3200);
  }

  function updateGlobalProgress() {
    var overall = Store.overallStats();
    els.topPercent.textContent = overall.percent + "%";
    els.topProgressFill.style.width = overall.percent + "%";
    els.sidebarPercent.textContent = overall.percent + "%";
    els.sidebarProgressFill.style.width = overall.percent + "%";
    els.sidebarProgressNote.textContent = overall.done + " of " + overall.active + " active items done" +
      (overall.skipped ? " · " + overall.skipped + " skipped" : "");
  }

  function updatePrimaryNav(view) {
    document.querySelectorAll("[data-view-link]").forEach(function (link) {
      if (link.getAttribute("data-view-link") === view) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function syncSidebar() {
    els.chapterNav.innerHTML = Views.renderSidebar(currentRoute, ui.search);
    updateGlobalProgress();
  }

  function parseRoute() {
    var raw = location.hash.replace(/^#\/?/, "");
    var parts = raw.split("/");
    if (parts[0] === "chapter" && parts[1]) return { view: "chapter", chapterId: parts[1] };
    if (parts[0] === "roadmap") return { view: "roadmap" };
    if (parts[0] === "tracker") return { view: "tracker" };
    if (parts[0] === "courses") return { view: "courses" };
    return { view: "dashboard" };
  }

  function refresh(options) {
    var preserveScroll = options && options.preserveScroll;
    var previousScroll = window.scrollY;
    var route = parseRoute();

    if (route.view === "roadmap") {
      var next = Store.overallStats().nextChapter || Store.allChapters()[0];
      history.replaceState(null, "", "#/chapter/" + next.chapter.id);
      route = { view: "chapter", chapterId: next.chapter.id };
    }

    if (route.view === "chapter" && !Store.findChapter(route.chapterId)) {
      history.replaceState(null, "", "#/dashboard");
      route = { view: "dashboard" };
    }

    currentRoute = route;

    if (route.view === "chapter") {
      var entry = Store.findChapter(route.chapterId);
      els.main.innerHTML = Views.renderChapter(entry, ui.topicFilter);
      els.viewTitle.textContent = entry.chapter.code + " " + entry.chapter.title;
      document.title = entry.chapter.title + " | AI Engineering Roadmap";
      updatePrimaryNav("roadmap");
    } else if (route.view === "tracker") {
      els.main.innerHTML = Views.renderTracker(ui.trackerFilter);
      els.viewTitle.textContent = "Tracker";
      document.title = "Tracker | AI Engineering Roadmap";
      updatePrimaryNav("tracker");
    } else if (route.view === "courses") {
      els.main.innerHTML = Views.renderCourses();
      els.viewTitle.textContent = "Courses";
      document.title = "Courses | AI Engineering Roadmap";
      updatePrimaryNav("courses");
    } else {
      els.main.innerHTML = Views.renderDashboard();
      els.viewTitle.textContent = "Dashboard";
      document.title = "AI Engineering Roadmap";
      updatePrimaryNav("dashboard");
    }

    syncSidebar();
    if (preserveScroll) {
      window.requestAnimationFrame(function () { window.scrollTo(0, previousScroll); });
    } else {
      window.scrollTo(0, 0);
    }
  }

  function openSidebar() {
    els.sidebar.classList.add("open");
    els.overlay.hidden = false;
    els.menuToggle.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    els.sidebar.classList.remove("open");
    els.overlay.hidden = true;
    els.menuToggle.setAttribute("aria-expanded", "false");
  }

  function exportProgress() {
    var payload = Store.buildExportPayload();
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "ai-roadmap-progress.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
    showToast("Progress exported.");
  }

  function importProgress(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        Store.importJsonText(reader.result, notifySaveFailure);
        refresh({ preserveScroll: true });
        showToast("Progress imported.");
      } catch (err) {
        showToast("That file is not a valid roadmap progress export.");
      }
    };
    reader.readAsText(file);
  }

  function handleClick(event) {
    var target = event.target;
    if (target.closest("[data-view-link]") || target.closest(".chapter-nav-item")) closeSidebar();

    if (target.closest("#menu-toggle")) return openSidebar();
    if (target.closest("#sidebar-close") || target.closest("#sidebar-overlay")) return closeSidebar();
    if (target.closest("#export-btn")) return exportProgress();
    if (target.closest("#theme-toggle")) return Core.toggleTheme();
    if (target.closest("#import-btn")) return els.importFile.click();

    if (target.closest("#reset-btn")) {
      if (window.confirm("Reset all roadmap progress and notes? This cannot be undone.")) {
        Store.resetAll(notifySaveFailure);
        refresh();
        showToast("Progress reset.");
      }
      return;
    }

    var skipLowBtn = target.closest("[data-skip-low]");
    if (skipLowBtn && Store.skipLowScoreTopics(skipLowBtn.getAttribute("data-skip-low"), notifySaveFailure)) {
      refresh({ preserveScroll: true });
      showToast("Skipped topics scored 1–2 in this chapter.");
      return;
    }

    var resetChapterBtn = target.closest("[data-reset-chapter]");
    if (resetChapterBtn && window.confirm("Reset all checklist progress for this chapter? Notes will be kept.")) {
      Store.resetChapter(resetChapterBtn.getAttribute("data-reset-chapter"), notifySaveFailure);
      refresh({ preserveScroll: true });
      showToast("Chapter checklist reset.");
      return;
    }

    var skipTopicBtn = target.closest("[data-topic-skip]");
    if (skipTopicBtn && currentRoute.view === "chapter") {
      var current = Store.findChapter(currentRoute.chapterId);
      var topicItem = current ? Store.findChapterTopic(current.chapter, skipTopicBtn.getAttribute("data-topic-skip")) : null;
      if (topicItem) {
        Store.setStatus(topicItem, Store.getStatus(topicItem) === "skipped" ? "todo" : "skipped", notifySaveFailure);
        refresh({ preserveScroll: true });
      }
      return;
    }

    var trackerBtn = target.closest("[data-tracker-filter]");
    if (trackerBtn) {
      ui.trackerFilter = trackerBtn.getAttribute("data-tracker-filter");
      refresh({ preserveScroll: true });
      return;
    }

    var expandBtn = target.closest("[data-expand-syllabus]");
    if (expandBtn) {
      var disclosures = document.querySelectorAll(".topic-syllabus, .interview-details");
      var allOpen = Array.prototype.every.call(disclosures, function (el) { return el.open; });
      disclosures.forEach(function (el) { el.open = !allOpen; });
      expandBtn.textContent = allOpen ? "Expand syllabus" : "Collapse syllabus";
    }
  }

  function handleChange(event) {
    var target = event.target;
    if (target.matches("[data-topic-toggle]") && currentRoute.view === "chapter") {
      var current = Store.findChapter(currentRoute.chapterId);
      var topicItem = current ? Store.findChapterTopic(current.chapter, target.getAttribute("data-topic-toggle")) : null;
      if (topicItem) {
        Store.setStatus(topicItem, target.checked ? "done" : "todo", notifySaveFailure);
        refresh({ preserveScroll: true });
      }
      return;
    }
    if (target.matches("[data-task-toggle]") && currentRoute.view === "chapter") {
      var entry = Store.findChapter(currentRoute.chapterId);
      var taskItem = entry ? Store.findChapterTask(entry.chapter, target.getAttribute("data-task-toggle")) : null;
      if (taskItem) {
        Store.setStatus(taskItem, target.checked ? "done" : "todo", notifySaveFailure);
        refresh({ preserveScroll: true });
      }
      return;
    }
    if (target.matches("[data-topic-filter]")) {
      ui.topicFilter = target.value;
      refresh({ preserveScroll: true });
      return;
    }
    if (target === els.importFile && target.files && target.files[0]) {
      importProgress(target.files[0]);
      target.value = "";
    }
  }

  function handleInput(event) {
    var target = event.target;
    if (target.id === "chapter-search") {
      ui.search = target.value;
      syncSidebar();
      return;
    }
    if (target.matches("[data-note-chapter]")) {
      Store.setNote(target.getAttribute("data-note-chapter"), target.value, notifySaveFailure);
    }
  }

  function init() {
    Core.applyTheme(Core.getSavedTheme());
    Store.loadState();
    if (els.search) els.search.value = "";
    document.addEventListener("click", handleClick);
    document.addEventListener("change", handleChange);
    document.addEventListener("input", handleInput);
    window.addEventListener("hashchange", function () { refresh(); });
    window.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeSidebar();
    });
    if (!location.hash) history.replaceState(null, "", "#/dashboard");
    refresh();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}());
