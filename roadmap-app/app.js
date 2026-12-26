(function () {
  "use strict";

  var DATA = window.ROADMAP_DATA;
  var STORAGE_KEY = "ai-roadmap-progress-v1";
  var THEME_KEY = "ai-roadmap-theme-v1";
  var state = { items: {}, notes: {} };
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
    sidebarClose: document.getElementById("sidebar-close"),
    importFile: document.getElementById("import-file")
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      state.items = parsed && parsed.items && typeof parsed.items === "object" ? parsed.items : {};
      state.notes = parsed && parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {};
    } catch (error) {
      state = { items: {}, notes: {} };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 1,
        savedAt: new Date().toISOString(),
        items: state.items,
        notes: state.notes
      }));
    } catch (error) {
      showToast("Progress could not be saved in this browser. Use Export to back it up.");
    }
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

  function allChapters() {
    var chapters = [];
    DATA.phases.forEach(function (phase) {
      phase.chapters.forEach(function (chapter) {
        chapters.push({ chapter: chapter, phase: phase });
      });
    });
    return chapters;
  }

  function findChapter(chapterId) {
    var match = null;
    DATA.phases.some(function (phase) {
      return phase.chapters.some(function (chapter) {
        if (chapter.id === chapterId) {
          match = { chapter: chapter, phase: phase };
          return true;
        }
        return false;
      });
    });
    return match;
  }

  function chapterItems(chapter) {
    return [].concat(
      (chapter.topics || []).map(function (topic) {
        return { id: topic.id, name: topic.name, score: topic.score, decision: topic.decision, type: "topic" };
      }),
      (chapter.build || []).map(function (item) {
        return { id: item.id, name: item.text, type: "build" };
      }),
      (chapter.gateItems || []).map(function (item) {
        return { id: item.id, name: item.text, type: "gate" };
      })
    );
  }

  function getStatus(item) {
    if (Object.prototype.hasOwnProperty.call(state.items, item.id)) {
      return state.items[item.id];
    }
    if (item.type === "topic" && item.score <= 1) return "skipped";
    return "todo";
  }

  function setStatus(item, status) {
    state.items[item.id] = status;
    saveState();
  }

  function statsForItems(items) {
    var done = 0;
    var skipped = 0;
    var active = 0;
    items.forEach(function (item) {
      var status = getStatus(item);
      if (status === "skipped") {
        skipped += 1;
      } else {
        active += 1;
        if (status === "done") done += 1;
      }
    });
    return {
      done: done,
      active: active,
      skipped: skipped,
      total: items.length,
      percent: active ? Math.round((done / active) * 100) : 100,
      complete: active === 0 ? items.length > 0 : done === active
    };
  }

  function chapterStats(chapter) {
    return statsForItems(chapterItems(chapter));
  }

  function phaseStats(phase) {
    var items = [];
    phase.chapters.forEach(function (chapter) {
      items = items.concat(chapterItems(chapter));
    });
    return statsForItems(items);
  }

  function overallStats() {
    var chapters = allChapters();
    var allItems = [];
    chapters.forEach(function (entry) {
      allItems = allItems.concat(chapterItems(entry.chapter));
    });
    var stats = statsForItems(allItems);
    var completeChapters = chapters.filter(function (entry) {
      return chapterStats(entry.chapter).complete;
    }).length;
    var nextChapter = null;
    for (var i = 0; i < chapters.length; i += 1) {
      if (!chapterStats(chapters[i].chapter).complete) {
        nextChapter = chapters[i];
        break;
      }
    }
    stats.chaptersComplete = completeChapters;
    stats.chaptersTotal = chapters.length;
    stats.nextChapter = nextChapter;
    return stats;
  }

  function statusLabel(stats) {
    if (stats.complete) return "Complete";
    if (stats.done > 0) return "In progress";
    return "Not started";
  }

  function statusClass(stats) {
    if (stats.complete) return "complete";
    if (stats.done > 0) return "inprogress";
    return "";
  }

  var SCORE_LABELS = {
    5: "5 / 5 · Must-have (do first)",
    4: "4 / 5 · Strong differentiator (do after 5s)",
    3: "3 / 5 · Role-specific",
    2: "2 / 5 · Optional",
    1: "1 / 5 · Skip for now"
  };

  function scoreBadge(score) {
    var s = Number(score);
    var tip = SCORE_LABELS[s] || ("Importance " + s + " of 5");
    return '<span class="importance-badge has-tooltip score-' + s + '" data-tooltip="' + esc(tip) + '">' + s + " / 5</span>";
  }

  function progressBar(percent, extraClass) {
    return '<div class="progress-track" aria-hidden="true"><span class="progress-fill ' + (extraClass || "") + '" style="width:' + Math.max(0, Math.min(100, percent)) + '%"></span></div>';
  }

  function updateGlobalProgress() {
    var overall = overallStats();
    els.topPercent.textContent = overall.percent + "%";
    els.topProgressFill.style.width = overall.percent + "%";
    els.sidebarPercent.textContent = overall.percent + "%";
    els.sidebarProgressFill.style.width = overall.percent + "%";
    els.sidebarProgressNote.textContent = overall.done + " of " + overall.active + " active items done" + (overall.skipped ? " · " + overall.skipped + " skipped" : "");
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

  function renderSidebar() {
    var query = ui.search.trim().toLowerCase();
    var html = "";
    DATA.phases.forEach(function (phase) {
      var chapters = phase.chapters.filter(function (chapter) {
        if (!query) return true;
        var searchBlob = [
          phase.code,
          phase.title,
          chapter.code,
          chapter.title,
          chapter.summary,
          (chapter.topics || []).map(function (topic) { return topic.name; }).join(" "),
          (chapter.courses || []).map(function (course) { return course.name; }).join(" ")
        ].join(" ").toLowerCase();
        return searchBlob.indexOf(query) !== -1;
      });
      if (!chapters.length) return;
      html += '<div class="nav-group"><p class="nav-group-title">Phase ' + esc(phase.code) + "<span>" + esc(phase.shortTitle) + "</span></p>";
      chapters.forEach(function (chapter) {
        var stats = chapterStats(chapter);
        var active = currentRoute.view === "chapter" && currentRoute.chapterId === chapter.id;
        html += '<a class="chapter-nav-item" href="#/chapter/' + esc(chapter.id) + '"' + (active ? ' aria-current="page"' : "") + ">";
        html += '<span class="chapter-code">' + esc(chapter.code) + "</span>";
        html += '<span class="chapter-nav-body"><span class="chapter-nav-name">' + esc(chapter.title) + '</span><span class="chapter-nav-meta">' + stats.percent + '% done</span></span>';
        html += '<span class="chapter-nav-state ' + statusClass(stats) + '" aria-hidden="true"></span>';
        html += "</a>";
      });
      html += "</div>";
    });
    els.chapterNav.innerHTML = html || '<p class="nav-empty">No chapters match that search.</p>';
    updateGlobalProgress();
  }

  function pageHead(kicker, title, lede) {
    return '<div class="page-head"><p class="page-kicker">' + esc(kicker) + '</p><h2 class="page-title">' + esc(title) + '</h2>' + (lede ? '<p class="page-lede">' + esc(lede) + "</p>" : "") + "</div>";
  }

  function renderDashboard() {
    var overall = overallStats();
    var next = overall.nextChapter;
    var nextPhase = next ? next.phase : null;
    var nextChapter = next ? next.chapter : null;
    var currentPhase = nextPhase ? "Phase " + nextPhase.code : "Complete";

    var hero = "" +
      '<div class="hero-panel panel">' +
        '<p class="hero-kicker">Roadmap overview · updated ' + esc(DATA.meta.updated) + "</p>" +
        "<h2>" + esc(next ? "Keep moving through the next gate." : "Roadmap complete. Keep shipping.") + "</h2>" +
        "<p>" + esc(DATA.meta.target) + "</p>" +
        '<div class="hero-progress">' +
          '<div class="hero-progress-row"><span>' + overall.done + " of " + overall.active + " active items done" + (overall.skipped ? " · " + overall.skipped + " skipped" : "") + "</span><strong>" + overall.percent + "%</strong></div>" +
          progressBar(overall.percent, "teal") +
        "</div>" +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><span class="hero-stat-value">' + overall.chaptersComplete + "/" + overall.chaptersTotal + '</span><span class="hero-stat-label">Chapters complete</span></div>' +
          '<div class="hero-stat"><span class="hero-stat-value">' + overall.done + '</span><span class="hero-stat-label">Active items done</span></div>' +
          '<div class="hero-stat"><span class="hero-stat-value">' + overall.skipped + '</span><span class="hero-stat-label">Items skipped</span></div>' +
          '<div class="hero-stat"><span class="hero-stat-value">' + esc(currentPhase) + '</span><span class="hero-stat-label">Current phase</span></div>' +
        "</div>" +
      "</div>";

    var nextPanel = nextChapter ? "" +
      '<aside class="next-panel panel">' +
        '<p class="next-chapter-code">Next chapter · ' + esc(nextChapter.code) + "</p>" +
        "<h2>" + esc(nextChapter.title) + "</h2>" +
        "<p>" + esc(nextChapter.summary) + "</p>" +
        '<div class="next-meta"><span class="meta-pill">Importance ' + nextChapter.importance + '/5</span><span class="meta-pill">' + esc(nextPhase.shortTitle) + "</span></div>" +
        '<a class="button primary" href="#/chapter/' + esc(nextChapter.id) + '">Open chapter</a>' +
      "</aside>" :
      '<aside class="next-panel panel"><h2>All checklists complete</h2><p>Keep applying, keep interviewing, and keep your evidence current. You can still revisit any chapter from the sidebar.</p></aside>';

    var phases = DATA.phases.map(function (phase) {
      var stats = phaseStats(phase);
      var chapterLinks = phase.chapters.map(function (chapter) {
        var cStats = chapterStats(chapter);
        return '<li><a class="chapter-list-link" href="#/chapter/' + esc(chapter.id) + '">' +
          '<span class="chapter-list-code">' + esc(chapter.code) + "</span>" +
          '<span><span class="chapter-list-title">' + esc(chapter.title) + '</span><span class="chapter-list-meta">Importance ' + chapter.importance + "/5 · " + cStats.done + "/" + cStats.active + " done</span></span>" +
          '<span class="chapter-list-percent">' + cStats.percent + "%</span>" +
          "</a></li>";
      }).join("");
      return '<article class="phase-card panel">' +
        '<div class="phase-card-head"><div><span class="phase-code">Phase ' + esc(phase.code) + "</span><h3>" + esc(phase.shortTitle) + "</h3></div>" + scoreBadge(phase.importance) + "</div>" +
        '<p class="phase-goal">' + esc(phase.goal) + "</p>" +
        '<div><div class="phase-progress-row"><span>' + stats.done + " / " + stats.active + " active items done</span><strong>" + stats.percent + "%</strong></div>" + progressBar(stats.percent) + "</div>" +
        '<ul class="chapter-list">' + chapterLinks + "</ul>" +
      "</article>";
    }).join("");

    var legend = DATA.meta.legend.map(function (item) {
      return '<div class="legend-row">' + scoreBadge(item.score) + "<div><strong>" + esc(item.label) + "</strong>" + esc(item.decision) + "</div></div>";
    }).join("");

    els.main.innerHTML = pageHead("Roadmap overview", DATA.meta.title, DATA.meta.subtitle) +
      '<div class="dashboard-grid">' + hero + nextPanel + "</div>" +
      '<div class="section-heading"><h2>Phases and chapters</h2><p>Open any chapter to see courses, importance scores, build tasks, gates, and skip lists.</p></div>' +
      '<div class="phase-grid">' + phases + "</div>" +
      '<div class="section-heading"><h2>How importance works</h2><p>Use the score to decide what to do now, what to do later, and what to skip.</p></div>' +
      '<div class="panel panel-pad"><div class="legend-grid">' + legend + "</div></div>";
  }

  function renderCourseCard(course, showChapter) {
    var orderLabel = course.order === 1 ? "First" : course.order === 2 ? "Second" : "";
    var title = course.url
      ? '<a href="' + esc(course.url) + '" target="_blank" rel="noopener">' + esc(course.name) + "</a>"
      : esc(course.name);
    var meta = [course.provider, course.cost].filter(Boolean).map(esc).join(" · ");
    var options = "";
    if (course.options && course.options.length) {
      options = '<div class="course-options"><strong>Choose one path</strong><ul>' + course.options.map(function (option) {
        return '<li><a href="' + esc(option.url) + '" target="_blank" rel="noopener">' + esc(option.name) + "</a></li>";
      }).join("") + "</ul></div>";
    }
    var study = (course.study || []).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
    var skip = (course.skip || []).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
    return '<article class="course-card">' +
      '<div class="course-card-head"><h4>' + title + "</h4>" + (orderLabel ? '<span class="order-badge">' + orderLabel + "</span>" : "") + "</div>" +
      '<p class="course-meta">' + esc(meta) + "</p>" +
      options +
      '<div class="course-lists"><div><h5>Study</h5><ul>' + study + '</ul></div><div><h5>Skip</h5><ul class="skip-list">' + skip + "</ul></div></div>" +
    "</article>";
  }

  function renderGapFillers(chapter) {
    if (!chapter.gapFillers || !chapter.gapFillers.length) return "";
    var items = chapter.gapFillers.map(function (item) {
      var name = item.url
        ? '<a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(item.name) + "</a>"
        : esc(item.name);
      return '<div class="gap-item"><h4>' + name + "</h4>" +
        (item.study ? "<p><strong>Study:</strong> " + esc(item.study) + "</p>" : "") +
        (item.skip ? "<p><strong>Skip:</strong> " + esc(item.skip) + "</p>" : "") +
        "</div>";
    }).join("");
    return '<section class="content-section"><details class="gap-details"><summary>Additional references — only if a main course misses a topic (' + chapter.gapFillers.length + ')</summary><div class="gap-list">' + items + "</div></details></section>";
  }

  function filterScore(score, filter) {
    if (filter === "5") return score === 5;
    if (filter === "4+") return score >= 4;
    if (filter === "3+") return score >= 3;
    return true;
  }

  function renderTaskPanel(title, items, type, isGate) {
    if (!items || !items.length) return "";
    var list = items.map(function (item) {
      var status = getStatus({ id: item.id, type: type });
      return '<li class="check-item ' + (status === "done" ? "done" : "") + '"><input type="checkbox" data-task-toggle="' + esc(item.id) + '"' + (status === "done" ? " checked" : "") + "><span>" + esc(item.text) + "</span></li>";
    }).join("");
    return '<div class="task-panel ' + (isGate ? "gate" : "") + '"><h3>' + esc(title) + '</h3><ul class="check-list">' + list + "</ul></div>";
  }

  function findTopicName(topicId) {
    var name = null;
    DATA.phases.some(function (phase) {
      return phase.chapters.some(function (chapter) {
        return (chapter.topics || []).some(function (topic) {
          if (topic.id === topicId) {
            name = topic.name;
            return true;
          }
          return false;
        });
      });
    });
    return name;
  }

  function renderTopicSyllabus(topic) {
    var subtopics = topic.subtopics || [];
    if (!subtopics.length) return "";
    var items = subtopics.map(function (sub) { return "<li>" + esc(sub) + "</li>"; }).join("");
    return '<details class="topic-syllabus"><summary>Syllabus — ' + subtopics.length + " subtopics</summary><ul class=\"syllabus-list\">" + items + "</ul></details>";
  }

  function renderInterviewQuestions(chapter) {
    var questions = chapter.interviewQuestions || [];
    if (!questions.length) return "";
    var items = questions.map(function (question) {
      var topicName = question.topic ? findTopicName(question.topic) : null;
      return '<li class="interview-item">' +
        '<p class="interview-q">' + esc(question.q) + "</p>" +
        '<div class="interview-meta">' +
          (topicName ? '<span class="interview-topic">' + esc(topicName) + "</span>" : "") +
          (question.source ? '<span class="interview-source">' + esc(question.source) + "</span>" : "") +
        "</div>" +
        "</li>";
    }).join("");
    return '<section class="content-section"><details class="interview-details"><summary>Interview questions asked in companies (' + questions.length + ')</summary><ul class="interview-list">' + items + "</ul></details></section>";
  }

  function renderChapter(entry) {
    var chapter = entry.chapter;
    var phase = entry.phase;
    var stats = chapterStats(chapter);
    var chapters = allChapters();
    var index = chapters.findIndex(function (item) { return item.chapter.id === chapter.id; });
    var prev = index > 0 ? chapters[index - 1] : null;
    var next = index < chapters.length - 1 ? chapters[index + 1] : null;

    var coursesHtml = "";
    if (chapter.courses && chapter.courses.length) {
      coursesHtml = '<section class="content-section"><h3>Main courses</h3><p class="sec-note">Use these in the stated order. Everything else is a gap-filler.</p><div class="course-grid">' +
        chapter.courses.map(function (course) { return renderCourseCard(course, true); }).join("") + "</div></section>";
    }

    var SVG_BLOG = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 2.5h7.5L13 5v8.5H3V2.5z"/><path d="M5.5 7h5M5.5 9.5h5M5.5 12h3"/></svg>';
    var SVG_NOTEBOOK = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2.5" y="2" width="11" height="12" rx="1.5"/><path d="M5.5 2v12M8 5.5h3.5M8 8h3.5M8 10.5h2.5"/></svg>';
    var SVG_SKIP = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="M4.2 11.8L11.8 4.2"/></svg>';

    var topics = (chapter.topics || []).filter(function (topic) {
      return filterScore(topic.score, ui.topicFilter);
    });
    var topicsHtml = "";
    if (topics.length) {
      topicsHtml = topics.map(function (topic) {
        var item = { id: topic.id, type: "topic", score: topic.score };
        var status = getStatus(item);
        var COLAB_GITHUB_BASE = "https://colab.research.google.com/github/sivaskm/ai-engineering-roadmap/blob/main/";
        var resourceLinks = "";
        if (topic.blogUrl || topic.notebookUrl) {
          var nbHref = topic.notebookUrl || "";
          if (nbHref.indexOf("../chapter-1.2/colabs/") === 0) {
            nbHref = COLAB_GITHUB_BASE + nbHref.replace("../", "");
          }
          resourceLinks = '<div class="topic-resources">' +
            (topic.blogUrl ? '<a class="topic-link-btn blog has-tooltip" href="' + esc(topic.blogUrl) + '" target="_blank" rel="noopener" data-tooltip="Open byte-sized tutorial &amp; interview Q&amp;A" aria-label="Open blog tutorial for ' + esc(topic.name) + '">' + SVG_BLOG + '<span>Blog</span></a>' : "") +
            (topic.notebookUrl ? '<a class="topic-link-btn notebook has-tooltip" href="' + esc(nbHref) + '" target="_blank" rel="noopener" data-tooltip="Open directly in Google Colab" aria-label="Open notebook in Google Colab for ' + esc(topic.name) + '">' + SVG_NOTEBOOK + '<span>Notebook</span></a>' : "") +
            "</div>";
        }
        var skipTooltip = status === "skipped" ? "Restore topic into progress tracking" : "Skip this topic (exclude from progress %)";
        return '<li class="topic-row ' + status + '">' +
          '<div class="topic-main">' +
            '<input class="topic-check" type="checkbox" data-topic-toggle="' + esc(topic.id) + '"' + (status === "done" ? " checked" : "") + ' aria-label="Mark ' + esc(topic.name) + ' done">' +
            '<span class="topic-name">' + esc(topic.name) + "</span>" +
            resourceLinks +
            scoreBadge(topic.score) +
            '<button class="skip-toggle has-tooltip ' + (status === "skipped" ? "active" : "") + '" type="button" data-topic-skip="' + esc(topic.id) + '" data-tooltip="' + skipTooltip + '" aria-label="' + skipTooltip + '">' + SVG_SKIP + (status === "skipped" ? '<span>Skipped</span>' : "") + "</button>" +
          "</div>" +
          renderTopicSyllabus(topic) +
          "</li>";
      }).join("");
    } else {
      topicsHtml = '<li class="topic-empty">No topics match this importance filter.</li>';
    }

    var topicFilterOptions = [
      { value: "all", label: "All topics" },
      { value: "5", label: "Score 5 only" },
      { value: "4+", label: "Score 4+" },
      { value: "3+", label: "Score 3+" }
    ].map(function (option) {
      return '<option value="' + option.value + '"' + (ui.topicFilter === option.value ? " selected" : "") + ">" + option.label + "</option>";
    }).join("");

    var taskPanels = "";
    if ((chapter.build && chapter.build.length) || (chapter.gateItems && chapter.gateItems.length)) {
      taskPanels = '<section class="content-section"><h3>' + (chapter.gateItems && chapter.gateItems.length ? "Build and gate checklist" : "Build checklist") + '</h3><div class="task-grid">' +
        renderTaskPanel("Build", chapter.build || [], "build", false) +
        renderTaskPanel("Gate", chapter.gateItems || [], "gate", true) +
        "</div></section>";
    }

    var skipBox = chapter.skip && chapter.skip.length
      ? '<section class="content-section"><div class="skip-box"><h3>Skip</h3><ul>' + chapter.skip.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul></div></section>"
      : "";

    var footerNav = "";
    if (prev || next) {
      footerNav = '<div class="chapter-footer-nav">' +
        (prev ? '<a class="button" href="#/chapter/' + esc(prev.chapter.id) + '"><span>Previous</span>' + esc(prev.chapter.code) + " " + esc(prev.chapter.title) + "</a>" : "<span></span>") +
        (next ? '<a class="button" href="#/chapter/' + esc(next.chapter.id) + '" style="text-align:right"><span>Next</span>' + esc(next.chapter.code) + " " + esc(next.chapter.title) + "</a>" : "<span></span>") +
        "</div>";
    }

    els.main.innerHTML = '<div class="chapter-view">' +
      '<div class="breadcrumb"><a href="#/dashboard">Dashboard</a><span>/</span><span>Phase ' + esc(phase.code) + "</span><span>/</span><span>" + esc(chapter.code) + "</span></div>" +
      '<div class="chapter-header">' +
        "<div>" +
          '<div class="chapter-title-row"><span class="chapter-number">' + esc(chapter.code) + "</span><h2>" + esc(chapter.title) + "</h2>" + scoreBadge(chapter.importance) + "</div>" +
          '<p class="chapter-summary">' + esc(chapter.summary) + "</p>" +
          (chapter.blogUrl ? '<div class="chapter-actions"><a class="button primary" href="' + esc(chapter.blogUrl) + '">Open Chapter Tutorials</a></div>' : '') +
        "</div>" +
        '<div class="chapter-progress"><strong>' + stats.percent + '%</strong><span>' + stats.done + " / " + stats.active + " done" + (stats.skipped ? " · " + stats.skipped + " skipped" : "") + "</span>" + progressBar(stats.percent) + "</div>" +
      "</div>" +
      '<div class="panel-pad" style="padding:0;border:0;background:transparent">' +
        (chapter.evidence ? '<div class="evidence-box"><strong>Job-post evidence:</strong> ' + esc(chapter.evidence) + "</div>" : "") +
        (chapter.courseSequence ? '<div class="sequence-box"><strong>Course sequence:</strong> ' + esc(chapter.courseSequence) + "</div>" : "") +
        coursesHtml +
        renderGapFillers(chapter) +
        '<section class="content-section"><div class="topic-panel">' +
          '<div class="topic-toolbar"><h3>Topic importance</h3><div class="topic-toolbar-right"><button class="button small" type="button" data-expand-syllabus>Expand syllabus</button><button class="button small has-tooltip" type="button" data-skip-low="' + esc(chapter.id) + '" data-tooltip="Mark optional 1–2 score topics as skipped">Skip 1–2</button><button class="button small ghost has-tooltip" type="button" data-reset-chapter="' + esc(chapter.id) + '" data-tooltip="Clear checklist progress for this chapter">Reset</button><select class="filter-select" id="topic-filter" aria-label="Filter topics by score" data-topic-filter>' + topicFilterOptions + "</select></div></div>" +
          '<ul class="topic-list">' + topicsHtml + "</ul>" +
        "</div></section>" +
        renderInterviewQuestions(chapter) +
        taskPanels +
        skipBox +
        '<section class="content-section notes-panel"><label for="chapter-notes">Chapter notes</label><textarea id="chapter-notes" data-note-chapter="' + esc(chapter.id) + '" placeholder="What did you build? What failed? What would you change?">' + esc(state.notes[chapter.id] || "") + "</textarea></section>" +
      "</div>" +
      footerNav +
    "</div>";
  }

  function renderTracker() {
    var rows = [];
    DATA.phases.forEach(function (phase) {
      phase.chapters.forEach(function (chapter) {
        rows.push({ phase: phase, chapter: chapter, stats: chapterStats(chapter) });
      });
    });
    var filtered = rows.filter(function (row) {
      if (ui.trackerFilter === "all") return true;
      if (ui.trackerFilter === "complete") return row.stats.complete;
      if (ui.trackerFilter === "inprogress") return !row.stats.complete && row.stats.done > 0;
      if (ui.trackerFilter === "notstarted") return row.stats.done === 0;
      return true;
    });
    var filters = [
      { value: "all", label: "All chapters" },
      { value: "inprogress", label: "In progress" },
      { value: "notstarted", label: "Not started" },
      { value: "complete", label: "Complete" }
    ].map(function (item) {
      return '<button class="button small" type="button" data-tracker-filter="' + item.value + '" aria-pressed="' + (ui.trackerFilter === item.value ? "true" : "false") + '">' + item.label + "</button>";
    }).join("");

    var tableRows = filtered.map(function (row) {
      var stats = row.stats;
      return "<tr>" +
        '<td><div class="tracker-role">' + esc(row.chapter.code) + " " + esc(row.chapter.title) + '<small>Phase ' + esc(row.phase.code) + " · " + esc(row.phase.shortTitle) + "</small></div></td>" +
        "<td>" + scoreBadge(row.chapter.importance) + "</td>" +
        '<td><div class="tracker-progress"><div class="tracker-progress-row"><span>' + stats.done + "/" + stats.active + " done</span><span>" + stats.percent + '%</span></div>' + progressBar(stats.percent) + "</div></td>" +
        '<td><span class="tracker-status"><span class="status-dot ' + statusClass(stats) + '"></span>' + statusLabel(stats) + "</span></td>" +
        '<td><a class="button small" href="#/chapter/' + esc(row.chapter.id) + '">Open</a></td>' +
        "</tr>";
    }).join("");

    els.main.innerHTML = pageHead("Progress tracker", "Tracker", "Check off topics, build tasks, and gates. Skipped topics are excluded from progress.") +
      '<div class="tracker-toolbar"><div class="pill-row" role="group" aria-label="Filter chapters">' + filters + "</div><p class=\"page-lede\" style=\"font-size:.76rem;max-width:46ch\">Scores: 5 = do first, 4 = do after 5s, 3 = role-specific, 2 = optional, 1 = skip for now.</p></div>" +
      (filtered.length
        ? '<div class="table-wrap"><table class="tracker-table"><thead><tr><th scope="col">Chapter</th><th scope="col">Importance</th><th scope="col">Progress</th><th scope="col">Status</th><th scope="col">Action</th></tr></thead><tbody>' + tableRows + "</tbody></table></div>"
        : '<div class="panel empty-state">No chapters match this filter.</div>');
  }

  function renderCourses() {
    var groups = "";
    DATA.phases.forEach(function (phase) {
      phase.chapters.forEach(function (chapter) {
        if (!chapter.courses || !chapter.courses.length) return;
        groups += '<section class="course-group"><div class="course-group-title"><h2>' + esc(chapter.code) + " " + esc(chapter.title) + "</h2><span>" + esc(phase.shortTitle) + " · " + esc(chapter.importance) + "/5</span></div><div class=\"course-grid\">" +
          chapter.courses.map(function (course) { return renderCourseCard(course, true); }).join("") + "</div></section>";
      });
    });
    els.main.innerHTML = pageHead("Course catalog", "Courses", "Main courses by chapter, with the stated order, study focus, and skip guidance. Gap-fillers live inside each chapter.") +
      '<div class="courses-view">' + groups + "</div>";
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
      var next = overallStats().nextChapter || allChapters()[0];
      history.replaceState(null, "", "#/chapter/" + next.chapter.id);
      route = { view: "chapter", chapterId: next.chapter.id };
    }

    if (route.view === "chapter" && !findChapter(route.chapterId)) {
      history.replaceState(null, "", "#/dashboard");
      route = { view: "dashboard" };
    }

    currentRoute = route;

    if (route.view === "chapter") {
      var entry = findChapter(route.chapterId);
      els.main.innerHTML = "";
      renderChapter(entry);
      els.viewTitle.textContent = entry.chapter.code + " " + entry.chapter.title;
      document.title = entry.chapter.title + " | AI Engineering Roadmap";
      updatePrimaryNav("roadmap");
    } else if (route.view === "tracker") {
      renderTracker();
      els.viewTitle.textContent = "Tracker";
      document.title = "Tracker | AI Engineering Roadmap";
      updatePrimaryNav("tracker");
    } else if (route.view === "courses") {
      renderCourses();
      els.viewTitle.textContent = "Courses";
      document.title = "Courses | AI Engineering Roadmap";
      updatePrimaryNav("courses");
    } else {
      renderDashboard();
      els.viewTitle.textContent = "Dashboard";
      document.title = "AI Engineering Roadmap";
      updatePrimaryNav("dashboard");
    }

    renderSidebar();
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
    var payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      items: state.items,
      notes: state.notes
    };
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
        var parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== "object" || !parsed.items || typeof parsed.items !== "object") {
          throw new Error("Invalid format");
        }
        state.items = parsed.items;
        state.notes = parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {};
        saveState();
        refresh({ preserveScroll: true });
        showToast("Progress imported.");
      } catch (error) {
        showToast("That file is not a valid roadmap progress export.");
      }
    };
    reader.readAsText(file);
  }

  function findChapterTopic(chapter, topicId) {
    var topic = (chapter.topics || []).filter(function (item) { return item.id === topicId; })[0];
    return topic ? { id: topic.id, type: "topic", score: topic.score } : null;
  }

  function findChapterTask(chapter, taskId) {
    var build = (chapter.build || []).filter(function (item) { return item.id === taskId; })[0];
    if (build) return { id: build.id, type: "build" };
    var gate = (chapter.gateItems || []).filter(function (item) { return item.id === taskId; })[0];
    return gate ? { id: gate.id, type: "gate" } : null;
  }

  function handleClick(event) {
    var target = event.target;
    var viewLink = target.closest("[data-view-link]");
    if (viewLink) closeSidebar();

    var navChapter = target.closest(".chapter-nav-item");
    if (navChapter) closeSidebar();

    if (target.closest("#menu-toggle")) {
      openSidebar();
      return;
    }
    if (target.closest("#sidebar-close") || target.closest("#sidebar-overlay")) {
      closeSidebar();
      return;
    }
    if (target.closest("#export-btn")) {
      exportProgress();
      return;
    }
    if (target.closest("#theme-toggle")) {
      toggleTheme();
      return;
    }
    if (target.closest("#import-btn")) {
      els.importFile.click();
      return;
    }
    if (target.closest("#reset-btn")) {
      if (window.confirm("Reset all roadmap progress and notes? This cannot be undone.")) {
        state = { items: {}, notes: {} };
        saveState();
        refresh();
        showToast("Progress reset.");
      }
      return;
    }

    var skipLowButton = target.closest("[data-skip-low]");
    if (skipLowButton) {
      var lowChapter = findChapter(skipLowButton.getAttribute("data-skip-low"));
      if (lowChapter) {
        (lowChapter.chapter.topics || []).forEach(function (topic) {
          if (topic.score <= 2) state.items[topic.id] = "skipped";
        });
        saveState();
        refresh({ preserveScroll: true });
        showToast("Skipped topics scored 1–2 in this chapter.");
      }
      return;
    }

    var resetChapterButton = target.closest("[data-reset-chapter]");
    if (resetChapterButton) {
      var resetEntry = findChapter(resetChapterButton.getAttribute("data-reset-chapter"));
      if (resetEntry && window.confirm("Reset all checklist progress for this chapter? Notes will be kept.")) {
        chapterItems(resetEntry.chapter).forEach(function (item) {
          delete state.items[item.id];
        });
        saveState();
        refresh({ preserveScroll: true });
        showToast("Chapter checklist reset.");
      }
      return;
    }

    var skipTopicButton = target.closest("[data-topic-skip]");
    if (skipTopicButton && currentRoute.view === "chapter") {
      var current = findChapter(currentRoute.chapterId);
      if (!current) return;
      var topicItem = findChapterTopic(current.chapter, skipTopicButton.getAttribute("data-topic-skip"));
      if (!topicItem) return;
      var currentStatus = getStatus(topicItem);
      setStatus(topicItem, currentStatus === "skipped" ? "todo" : "skipped");
      refresh({ preserveScroll: true });
      return;
    }

    var trackerFilterButton = target.closest("[data-tracker-filter]");
    if (trackerFilterButton) {
      ui.trackerFilter = trackerFilterButton.getAttribute("data-tracker-filter");
      refresh({ preserveScroll: true });
    }

    var expandSyllabusButton = target.closest("[data-expand-syllabus]");
    if (expandSyllabusButton) {
      var disclosureEls = document.querySelectorAll(".topic-syllabus, .interview-details");
      var allOpen = true;
      disclosureEls.forEach(function (el) { if (!el.open) allOpen = false; });
      disclosureEls.forEach(function (el) { el.open = !allOpen; });
      expandSyllabusButton.textContent = allOpen ? "Expand syllabus" : "Collapse syllabus";
      return;
    }
  }

  function handleChange(event) {
    var target = event.target;
    if (target.matches("[data-topic-toggle]") && currentRoute.view === "chapter") {
      var current = findChapter(currentRoute.chapterId);
      if (!current) return;
      var topicItem = findChapterTopic(current.chapter, target.getAttribute("data-topic-toggle"));
      if (!topicItem) return;
      setStatus(topicItem, target.checked ? "done" : "todo");
      refresh({ preserveScroll: true });
      return;
    }
    if (target.matches("[data-task-toggle]") && currentRoute.view === "chapter") {
      var currentTaskChapter = findChapter(currentRoute.chapterId);
      if (!currentTaskChapter) return;
      var taskItem = findChapterTask(currentTaskChapter.chapter, target.getAttribute("data-task-toggle"));
      if (!taskItem) return;
      setStatus(taskItem, target.checked ? "done" : "todo");
      refresh({ preserveScroll: true });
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
      renderSidebar();
      return;
    }
    if (target.matches("[data-note-chapter]")) {
      state.notes[target.getAttribute("data-note-chapter")] = target.value;
      saveState();
    }
  }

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

  function init() {
    try { applyTheme(localStorage.getItem(THEME_KEY) || "light"); } catch (e) { applyTheme("light"); }
    loadState();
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
