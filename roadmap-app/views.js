(function (global) {
  "use strict";

  var DATA = global.ROADMAP_DATA;
  var Core = global.RoadmapCore;
  var Store = global.RoadmapState;
  var esc = Core.escapeHtml;

  var SCORE_LABELS = {
    5: "5 / 5 · Must-have (do first)",
    4: "4 / 5 · Strong differentiator (do after 5s)",
    3: "3 / 5 · Role-specific",
    2: "2 / 5 · Optional",
    1: "1 / 5 · Skip for now"
  };

  var SVG_BLOG = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 2.5h7.5L13 5v8.5H3V2.5z"/><path d="M5.5 7h5M5.5 9.5h5M5.5 12h3"/></svg>';
  var SVG_NOTEBOOK = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2.5" y="2" width="11" height="12" rx="1.5"/><path d="M5.5 2v12M8 5.5h3.5M8 8h3.5M8 10.5h2.5"/></svg>';
  var SVG_SKIP = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="M4.2 11.8L11.8 4.2"/></svg>';

  var TOPIC_FILTER_OPTIONS = [
    { value: "all", label: "All topics" },
    { value: "5", label: "Score 5 only" },
    { value: "4+", label: "Score 4+" },
    { value: "3+", label: "Score 3+" }
  ];

  var TRACKER_FILTER_OPTIONS = [
    { value: "all", label: "All chapters" },
    { value: "inprogress", label: "In progress" },
    { value: "notstarted", label: "Not started" },
    { value: "complete", label: "Complete" }
  ];

  function scoreBadge(score) {
    var s = Number(score);
    var tip = SCORE_LABELS[s] || ("Importance " + s + " of 5");
    return '<span class="importance-badge has-tooltip score-' + s + '" data-tooltip="' + esc(tip) + '">' + s + " / 5</span>";
  }

  function progressBar(percent, extraClass) {
    var width = Math.max(0, Math.min(100, percent));
    return '<div class="progress-track" aria-hidden="true"><span class="progress-fill ' + (extraClass || "") + '" style="width:' + width + '%"></span></div>';
  }

  function pageHead(kicker, title, lede) {
    return '<div class="page-head"><p class="page-kicker">' + esc(kicker) + '</p><h2 class="page-title">' + esc(title) + "</h2>" +
      (lede ? '<p class="page-lede">' + esc(lede) + "</p>" : "") + "</div>";
  }

  function renderSidebar(currentRoute, searchQuery) {
    var query = (searchQuery || "").trim().toLowerCase();
    var html = "";
    DATA.phases.forEach(function (phase) {
      var chapters = phase.chapters.filter(function (chapter) {
        if (!query) return true;
        var blob = [
          phase.code, phase.title, chapter.code, chapter.title, chapter.summary,
          (chapter.topics || []).map(function (t) { return t.name; }).join(" "),
          (chapter.courses || []).map(function (c) { return c.name; }).join(" ")
        ].join(" ").toLowerCase();
        return blob.indexOf(query) !== -1;
      });
      if (!chapters.length) return;
      html += '<div class="nav-group"><p class="nav-group-title">Phase ' + esc(phase.code) + "<span>" + esc(phase.shortTitle) + "</span></p>";
      chapters.forEach(function (chapter) {
        var stats = Store.chapterStats(chapter);
        var active = currentRoute.view === "chapter" && currentRoute.chapterId === chapter.id;
        html += '<a class="chapter-nav-item" href="#/chapter/' + esc(chapter.id) + '"' + (active ? ' aria-current="page"' : "") + ">" +
          '<span class="chapter-code">' + esc(chapter.code) + "</span>" +
          '<span class="chapter-nav-body"><span class="chapter-nav-name">' + esc(chapter.title) + '</span><span class="chapter-nav-meta">' + stats.percent + "% done</span></span>" +
          '<span class="chapter-nav-state ' + Store.statusClass(stats) + '" aria-hidden="true"></span>' +
          "</a>";
      });
      html += "</div>";
    });
    return html || '<p class="nav-empty">No chapters match that search.</p>';
  }

  function renderDashboard() {
    var overall = Store.overallStats();
    var next = overall.nextChapter;
    var nextPhase = next ? next.phase : null;
    var nextChapter = next ? next.chapter : null;
    var currentPhase = nextPhase ? "Phase " + nextPhase.code : "Complete";

    var hero =
      '<div class="hero-panel panel">' +
        '<p class="hero-kicker">Roadmap overview · updated ' + esc(DATA.meta.updated) + "</p>" +
        "<h2>" + esc(next ? "Keep moving through the next gate." : "Roadmap complete. Keep shipping.") + "</h2>" +
        "<p>" + esc(DATA.meta.target) + "</p>" +
        '<div class="hero-progress">' +
          '<div class="hero-progress-row"><span>' + overall.done + " of " + overall.active + " active items done" +
            (overall.skipped ? " · " + overall.skipped + " skipped" : "") + "</span><strong>" + overall.percent + "%</strong></div>" +
          progressBar(overall.percent, "teal") +
        "</div>" +
        '<div class="hero-stats">' +
          '<div class="hero-stat"><span class="hero-stat-value">' + overall.chaptersComplete + "/" + overall.chaptersTotal + '</span><span class="hero-stat-label">Chapters complete</span></div>' +
          '<div class="hero-stat"><span class="hero-stat-value">' + overall.done + '</span><span class="hero-stat-label">Active items done</span></div>' +
          '<div class="hero-stat"><span class="hero-stat-value">' + overall.skipped + '</span><span class="hero-stat-label">Items skipped</span></div>' +
          '<div class="hero-stat"><span class="hero-stat-value">' + esc(currentPhase) + '</span><span class="hero-stat-label">Current phase</span></div>' +
        "</div>" +
      "</div>";

    var nextPanel = nextChapter
      ? '<aside class="next-panel panel">' +
          '<p class="next-chapter-code">Next chapter · ' + esc(nextChapter.code) + "</p>" +
          "<h2>" + esc(nextChapter.title) + "</h2>" +
          "<p>" + esc(nextChapter.summary) + "</p>" +
          '<div class="next-meta"><span class="meta-pill">Importance ' + nextChapter.importance + '/5</span><span class="meta-pill">' + esc(nextPhase.shortTitle) + "</span></div>" +
          '<a class="button primary" href="#/chapter/' + esc(nextChapter.id) + '">Open chapter</a>' +
        "</aside>"
      : '<aside class="next-panel panel"><h2>All checklists complete</h2><p>Keep applying, keep interviewing, and keep your evidence current. You can still revisit any chapter from the sidebar.</p></aside>';

    var phases = DATA.phases.map(function (phase) {
      var stats = Store.phaseStats(phase);
      var chapterLinks = phase.chapters.map(function (chapter) {
        var cStats = Store.chapterStats(chapter);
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

    return pageHead("Roadmap overview", DATA.meta.title, DATA.meta.subtitle) +
      '<div class="dashboard-grid">' + hero + nextPanel + "</div>" +
      '<div class="section-heading"><h2>Phases and chapters</h2><p>Open any chapter to see courses, importance scores, build tasks, gates, and skip lists.</p></div>' +
      '<div class="phase-grid">' + phases + "</div>" +
      '<div class="section-heading"><h2>How importance works</h2><p>Use the score to decide what to do now, what to do later, and what to skip.</p></div>' +
      '<div class="panel panel-pad"><div class="legend-grid">' + legend + "</div></div>";
  }

  function renderCourseCard(course) {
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
      var name = item.url ? '<a href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(item.name) + "</a>" : esc(item.name);
      return '<div class="gap-item"><h4>' + name + "</h4>" +
        (item.study ? "<p><strong>Study:</strong> " + esc(item.study) + "</p>" : "") +
        (item.skip ? "<p><strong>Skip:</strong> " + esc(item.skip) + "</p>" : "") +
        "</div>";
    }).join("");
    return '<section class="content-section"><details class="gap-details"><summary>Additional references — only if a main course misses a topic (' + chapter.gapFillers.length + ')</summary><div class="gap-list">' + items + "</div></details></section>";
  }

  function renderTaskPanel(title, items, type, isGate) {
    if (!items || !items.length) return "";
    var list = items.map(function (item) {
      var status = Store.getStatus({ id: item.id, type: type });
      return '<li class="check-item ' + (status === "done" ? "done" : "") + '"><input type="checkbox" data-task-toggle="' + esc(item.id) + '"' + (status === "done" ? " checked" : "") + "><span>" + esc(item.text) + "</span></li>";
    }).join("");
    return '<div class="task-panel ' + (isGate ? "gate" : "") + '"><h3>' + esc(title) + '</h3><ul class="check-list">' + list + "</ul></div>";
  }

  function renderTopicSyllabus(topic) {
    var subtopics = topic.subtopics || [];
    if (!subtopics.length) return "";
    var items = subtopics.map(function (sub) { return "<li>" + esc(sub) + "</li>"; }).join("");
    return '<details class="topic-syllabus"><summary>Syllabus — ' + subtopics.length + ' subtopics</summary><ul class="syllabus-list">' + items + "</ul></details>";
  }

  function renderInterviewQuestions(chapter) {
    var questions = chapter.interviewQuestions || [];
    if (!questions.length) return "";
    var items = questions.map(function (question) {
      var topicName = question.topic ? Store.findTopicName(question.topic) : null;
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

  function renderTopicResources(topic) {
    if (!topic.blogUrl && !topic.notebookUrl) return "";
    var nbHref = topic.notebookUrl || "";
    if (/^\.\.\/chapter-[^/]+\/colabs\/.+\.ipynb$/.test(nbHref)) {
      nbHref = Core.colabUrlFor(nbHref);
    }
    return '<div class="topic-resources">' +
      (topic.blogUrl ? '<a class="topic-link-btn blog has-tooltip" href="' + esc(topic.blogUrl) + '" target="_blank" rel="noopener" data-tooltip="Open byte-sized tutorial &amp; interview Q&amp;A" aria-label="Open blog tutorial for ' + esc(topic.name) + '">' + SVG_BLOG + "<span>Blog</span></a>" : "") +
      (topic.notebookUrl ? '<a class="topic-link-btn notebook has-tooltip" href="' + esc(nbHref) + '" target="_blank" rel="noopener" data-tooltip="Open directly in Google Colab" aria-label="Open notebook in Google Colab for ' + esc(topic.name) + '">' + SVG_NOTEBOOK + "<span>Notebook</span></a>" : "") +
      "</div>";
  }

  function renderChapter(entry, topicFilter) {
    var chapter = entry.chapter;
    var phase = entry.phase;
    var stats = Store.chapterStats(chapter);
    var chapters = Store.allChapters();
    var index = chapters.findIndex(function (item) { return item.chapter.id === chapter.id; });
    var prev = index > 0 ? chapters[index - 1] : null;
    var next = index < chapters.length - 1 ? chapters[index + 1] : null;

    var coursesHtml = (chapter.courses && chapter.courses.length)
      ? '<section class="content-section"><h3>Main courses</h3><p class="sec-note">Use these in the stated order. Everything else is a gap-filler.</p><div class="course-grid">' +
        chapter.courses.map(renderCourseCard).join("") + "</div></section>"
      : "";

    var filteredTopics = (chapter.topics || []).filter(function (topic) {
      return Store.filterScore(topic.score, topicFilter);
    });
    var topicsHtml = filteredTopics.length
      ? filteredTopics.map(function (topic) {
        var status = Store.getStatus({ id: topic.id, type: "topic", score: topic.score });
        var skipTooltip = status === "skipped" ? "Restore topic into progress tracking" : "Skip this topic (exclude from progress %)";
        return '<li class="topic-row ' + status + '">' +
          '<div class="topic-main">' +
            '<input class="topic-check" type="checkbox" data-topic-toggle="' + esc(topic.id) + '"' + (status === "done" ? " checked" : "") + ' aria-label="Mark ' + esc(topic.name) + ' done">' +
            '<span class="topic-name">' + esc(topic.name) + "</span>" +
            renderTopicResources(topic) +
            scoreBadge(topic.score) +
            '<button class="skip-toggle has-tooltip ' + (status === "skipped" ? "active" : "") + '" type="button" data-topic-skip="' + esc(topic.id) + '" data-tooltip="' + skipTooltip + '" aria-label="' + skipTooltip + '">' + SVG_SKIP + (status === "skipped" ? "<span>Skipped</span>" : "") + "</button>" +
          "</div>" +
          renderTopicSyllabus(topic) +
          "</li>";
      }).join("")
      : '<li class="topic-empty">No topics match this importance filter.</li>';

    var topicFilterOptions = TOPIC_FILTER_OPTIONS.map(function (option) {
      return '<option value="' + option.value + '"' + (topicFilter === option.value ? " selected" : "") + ">" + option.label + "</option>";
    }).join("");

    var taskPanels = ((chapter.build && chapter.build.length) || (chapter.gateItems && chapter.gateItems.length))
      ? '<section class="content-section"><h3>' + (chapter.gateItems && chapter.gateItems.length ? "Build and gate checklist" : "Build checklist") + '</h3><div class="task-grid">' +
        renderTaskPanel("Build", chapter.build || [], "build", false) +
        renderTaskPanel("Gate", chapter.gateItems || [], "gate", true) +
        "</div></section>"
      : "";

    var skipBox = chapter.skip && chapter.skip.length
      ? '<section class="content-section"><div class="skip-box"><h3>Skip</h3><ul>' + chapter.skip.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul></div></section>"
      : "";

    var footerNav = (prev || next)
      ? '<div class="chapter-footer-nav">' +
        (prev ? '<a class="button" href="#/chapter/' + esc(prev.chapter.id) + '"><span>Previous</span>' + esc(prev.chapter.code) + " " + esc(prev.chapter.title) + "</a>" : "<span></span>") +
        (next ? '<a class="button chapter-footer-btn-next" href="#/chapter/' + esc(next.chapter.id) + '"><span>Next</span>' + esc(next.chapter.code) + " " + esc(next.chapter.title) + "</a>" : "<span></span>") +
        "</div>"
      : "";

    return '<div class="chapter-view">' +
      '<div class="breadcrumb"><a href="#/dashboard">Dashboard</a><span>/</span><span>Phase ' + esc(phase.code) + "</span><span>/</span><span>" + esc(chapter.code) + "</span></div>" +
      '<div class="chapter-header">' +
        "<div>" +
          '<div class="chapter-title-row"><span class="chapter-number">' + esc(chapter.code) + "</span><h2>" + esc(chapter.title) + "</h2>" + scoreBadge(chapter.importance) + "</div>" +
          '<p class="chapter-summary">' + esc(chapter.summary) + "</p>" +
          (chapter.blogUrl ? '<div class="chapter-actions"><a class="button primary" href="' + esc(chapter.blogUrl) + '">Open Chapter Tutorials</a></div>' : "") +
        "</div>" +
        '<div class="chapter-progress"><strong>' + stats.percent + "%</strong><span>" + stats.done + " / " + stats.active + " done" + (stats.skipped ? " · " + stats.skipped + " skipped" : "") + "</span>" + progressBar(stats.percent) + "</div>" +
      "</div>" +
      '<div class="chapter-body">' +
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
        '<section class="content-section notes-panel"><label for="chapter-notes">Chapter notes</label><textarea id="chapter-notes" data-note-chapter="' + esc(chapter.id) + '" placeholder="What did you build? What failed? What would you change?">' + esc(Store.getNote(chapter.id)) + "</textarea></section>" +
      "</div>" +
      footerNav +
    "</div>";
  }

  function renderTracker(trackerFilter) {
    var filtered = Store.allChapters().map(function (entry) {
      return { phase: entry.phase, chapter: entry.chapter, stats: Store.chapterStats(entry.chapter) };
    }).filter(function (row) {
      if (trackerFilter === "complete") return row.stats.complete;
      if (trackerFilter === "inprogress") return !row.stats.complete && row.stats.done > 0;
      if (trackerFilter === "notstarted") return row.stats.done === 0;
      return true;
    });

    var filters = TRACKER_FILTER_OPTIONS.map(function (item) {
      return '<button class="button small" type="button" data-tracker-filter="' + item.value + '" aria-pressed="' + (trackerFilter === item.value ? "true" : "false") + '">' + item.label + "</button>";
    }).join("");

    var tableRows = filtered.map(function (row) {
      var stats = row.stats;
      return "<tr>" +
        '<td><div class="tracker-role">' + esc(row.chapter.code) + " " + esc(row.chapter.title) + "<small>Phase " + esc(row.phase.code) + " · " + esc(row.phase.shortTitle) + "</small></div></td>" +
        "<td>" + scoreBadge(row.chapter.importance) + "</td>" +
        '<td><div class="tracker-progress"><div class="tracker-progress-row"><span>' + stats.done + "/" + stats.active + " done</span><span>" + stats.percent + "%</span></div>" + progressBar(stats.percent) + "</div></td>" +
        '<td><span class="tracker-status"><span class="status-dot ' + Store.statusClass(stats) + '"></span>' + Store.statusLabel(stats) + "</span></td>" +
        '<td><a class="button small" href="#/chapter/' + esc(row.chapter.id) + '">Open</a></td>' +
        "</tr>";
    }).join("");

    return pageHead("Progress tracker", "Tracker", "Check off topics, build tasks, and gates. Skipped topics are excluded from progress.") +
      '<div class="tracker-toolbar"><div class="pill-row" role="group" aria-label="Filter chapters">' + filters + '</div><p class="page-lede tracker-note">Scores: 5 = do first, 4 = do after 5s, 3 = role-specific, 2 = optional, 1 = skip for now.</p></div>' +
      (filtered.length
        ? '<div class="table-wrap"><table class="tracker-table"><thead><tr><th scope="col">Chapter</th><th scope="col">Importance</th><th scope="col">Progress</th><th scope="col">Status</th><th scope="col">Action</th></tr></thead><tbody>' + tableRows + "</tbody></table></div>"
        : '<div class="panel empty-state">No chapters match this filter.</div>');
  }

  function renderCourses() {
    var groups = "";
    DATA.phases.forEach(function (phase) {
      phase.chapters.forEach(function (chapter) {
        if (!chapter.courses || !chapter.courses.length) return;
        groups += '<section class="course-group"><div class="course-group-title"><h2>' + esc(chapter.code) + " " + esc(chapter.title) + "</h2><span>" + esc(phase.shortTitle) + " · " + esc(chapter.importance) + '/5</span></div><div class="course-grid">' +
          chapter.courses.map(renderCourseCard).join("") + "</div></section>";
      });
    });
    return pageHead("Course catalog", "Courses", "Main courses by chapter, with the stated order, study focus, and skip guidance. Gap-fillers live inside each chapter.") +
      '<div class="courses-view">' + groups + "</div>";
  }

  global.RoadmapViews = {
    renderSidebar: renderSidebar,
    renderDashboard: renderDashboard,
    renderChapter: renderChapter,
    renderTracker: renderTracker,
    renderCourses: renderCourses
  };
}(window));
