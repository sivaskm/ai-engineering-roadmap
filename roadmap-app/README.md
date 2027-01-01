# AI Engineering Roadmap App

A local, dependency-free web app for the chapter-based AI Engineering roadmap and progress tracker.

## Run locally

From the repository root (`ai-engineering-roadmap/`), so links to `chapter-1.2/` and `shared/` resolve cleanly:

```powershell
python -m http.server 8001
```

Then open:

```text
http://localhost:8001/roadmap-app/
```

You can also open `index.html` directly in a browser. Using the local server is recommended so browser storage behaves consistently.

## What it includes

- **Dashboard:** overall progress, phase progress, next incomplete chapter, importance legend.
- **Roadmap:** chapter-by-chapter view with:
  - Job-post evidence
  - Course sequence and completeness
  - Main courses with Study/Skip notes
  - Gap-fillers, shown only inside a disclosure panel
  - Topic/subtopic importance scores (1–5)
  - Per-topic study syllabus (subtopics), shown under each topic
  - Interview questions asked in companies, grouped per chapter
  - Build checklist and gate checklist
  - Skip list
  - Chapter notes
- **Tracker:** filterable list of chapters with progress, status, and quick open.
- **Courses:** all main courses grouped by chapter, with sequence, study, and skip notes.
- **Persistence:** progress and notes are saved in browser `localStorage`.
- **Backup:** Export/Import progress as JSON; Reset clears local progress.

## Notes

- Importance scores: 5 = must-have, 4 = strong differentiator, 3 = role-specific, 2 = optional, 1 = skip for now.
- Topics scored 1 are skipped by default. You can unskip them with the topic’s Skip button.
- “Skip 1-2 scores” in a chapter marks topics scored 1 or 2 as skipped.
- Skipped topics are excluded from the chapter’s progress denominator.
- External course and resource links open in a new tab.
