(function (global) {
  "use strict";

  var DATA = global.ROADMAP_DATA;
  var Core = global.RoadmapCore;
  var state = { items: {}, notes: {} };

  // Pre-indexed maps built once so lookups stay O(1) during renders.
  var orderedChapters = [];
  var chaptersById = Object.create(null);
  var topicsById = Object.create(null);
  var topicNamesById = Object.create(null);

  (DATA.phases || []).forEach(function (phase) {
    (phase.chapters || []).forEach(function (chapter) {
      var entry = { chapter: chapter, phase: phase };
      orderedChapters.push(entry);
      chaptersById[chapter.id] = entry;
      (chapter.topics || []).forEach(function (topic) {
        topicsById[topic.id] = { id: topic.id, type: "topic", score: topic.score };
        topicNamesById[topic.id] = topic.name;
      });
    });
  });

  function loadState() {
    var loaded = Core.loadProgress();
    state.items = loaded.items;
    state.notes = loaded.notes;
  }

  function saveState(onError) {
    if (!Core.saveProgress(state) && typeof onError === "function") {
      onError();
    }
  }

  function allChapters() {
    return orderedChapters;
  }

  function findChapter(chapterId) {
    return chaptersById[chapterId] || null;
  }

  function findTopicName(topicId) {
    return topicNamesById[topicId] || null;
  }

  function findChapterTopic(chapter, topicId) {
    var found = (chapter.topics || []).filter(function (topic) { return topic.id === topicId; })[0];
    return found ? { id: found.id, type: "topic", score: found.score } : null;
  }

  function findChapterTask(chapter, taskId) {
    var build = (chapter.build || []).filter(function (item) { return item.id === taskId; })[0];
    if (build) return { id: build.id, type: "build" };
    var gate = (chapter.gateItems || []).filter(function (item) { return item.id === taskId; })[0];
    return gate ? { id: gate.id, type: "gate" } : null;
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

  function setStatus(item, status, onError) {
    state.items[item.id] = status;
    saveState(onError);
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
    (phase.chapters || []).forEach(function (chapter) {
      items = items.concat(chapterItems(chapter));
    });
    return statsForItems(items);
  }

  function overallStats() {
    var allItems = [];
    orderedChapters.forEach(function (entry) {
      allItems = allItems.concat(chapterItems(entry.chapter));
    });
    var stats = statsForItems(allItems);
    var completeChapters = 0;
    var nextChapter = null;
    for (var i = 0; i < orderedChapters.length; i += 1) {
      var entry = orderedChapters[i];
      var done = chapterStats(entry.chapter).complete;
      if (done) {
        completeChapters += 1;
      } else if (!nextChapter) {
        nextChapter = entry;
      }
    }
    stats.chaptersComplete = completeChapters;
    stats.chaptersTotal = orderedChapters.length;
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

  function filterScore(score, filter) {
    if (filter === "5") return score === 5;
    if (filter === "4+") return score >= 4;
    if (filter === "3+") return score >= 3;
    return true;
  }

  function skipLowScoreTopics(chapterId, onError) {
    var entry = findChapter(chapterId);
    if (!entry) return false;
    (entry.chapter.topics || []).forEach(function (topic) {
      if (topic.score <= 2) state.items[topic.id] = "skipped";
    });
    saveState(onError);
    return true;
  }

  function resetChapter(chapterId, onError) {
    var entry = findChapter(chapterId);
    if (!entry) return false;
    chapterItems(entry.chapter).forEach(function (item) {
      delete state.items[item.id];
    });
    saveState(onError);
    return true;
  }

  function resetAll(onError) {
    state.items = {};
    state.notes = {};
    saveState(onError);
  }

  function setNote(chapterId, text, onError) {
    state.notes[chapterId] = text;
    saveState(onError);
  }

  function getNote(chapterId) {
    return state.notes[chapterId] || "";
  }

  function buildExportPayload() {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      items: state.items,
      notes: state.notes
    };
  }

  function importJsonText(jsonText, onError) {
    var parsed = JSON.parse(String(jsonText));
    if (!parsed || typeof parsed !== "object" || !parsed.items || typeof parsed.items !== "object") {
      throw new Error("Invalid format");
    }
    state.items = parsed.items;
    state.notes = parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {};
    saveState(onError);
  }

  global.RoadmapState = {
    loadState: loadState,
    allChapters: allChapters,
    findChapter: findChapter,
    findTopicName: findTopicName,
    findChapterTopic: findChapterTopic,
    findChapterTask: findChapterTask,
    chapterItems: chapterItems,
    getStatus: getStatus,
    setStatus: setStatus,
    statsForItems: statsForItems,
    chapterStats: chapterStats,
    phaseStats: phaseStats,
    overallStats: overallStats,
    statusLabel: statusLabel,
    statusClass: statusClass,
    filterScore: filterScore,
    skipLowScoreTopics: skipLowScoreTopics,
    resetChapter: resetChapter,
    resetAll: resetAll,
    setNote: setNote,
    getNote: getNote,
    buildExportPayload: buildExportPayload,
    importJsonText: importJsonText
  };
}(window));
