(function (global) {
  "use strict";

  global.ROADMAP_DATA = {
    meta: {
      "title": "AI Engineering Roadmap",
      "subtitle": "Chapter-based roadmap and tracker for Senior AI Engineer / LLM Engineer roles",
      "updated": "26 Dec 2026",
      "target": "Primary: Senior AI Engineer / LLM Engineer. Secondary: Forward Deployed Engineer / AI Solutions Engineer.",
      "legend": [
        {
          "score": 5,
          "label": "Must-have",
          "decision": "Do first. Required for interviews and phase gates."
        },
        {
          "score": 4,
          "label": "Strong differentiator",
          "decision": "Do after the 5s. Important for senior roles."
        },
        {
          "score": 3,
          "label": "Useful, role-specific",
          "decision": "Do if targeting that role family or a JD asks."
        },
        {
          "score": 2,
          "label": "Optional",
          "decision": "Do after 5s and 4s, or if a specific JD asks."
        },
        {
          "score": 1,
          "label": "Skip for now",
          "decision": "Not relevant to current target roles."
        }
      ]
    },
    phases: []
  };

  /** Register a roadmap phase module into global ROADMAP_DATA. */
  global.registerRoadmapPhase = function (phase) {
    global.ROADMAP_DATA.phases.push(phase);
  };
}(window));
