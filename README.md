# AI Engineering Roadmap

Interactive AI Engineering career roadmap, progress tracker, byte-sized Chapter 1.1 & 1.2 tutorials, and runnable Google Colab notebooks.

Repository: `https://github.com/sivaskm/ai-engineering-roadmap`

## Structure

- `roadmap-app/` — Interactive Dashboard, Chapter checklists, Topic Importance, Tracker, and Course Catalog.
- `chapter-1.1/` — Production API & Backend Hardening tutorials (1.1.1–1.1.10), Notebook Viewer, and 5 Colab notebooks in `chapter-1.1/colabs/`.
- `chapter-1.2/` — LLM Application Fundamentals tutorials (1.2.1–1.2.9), Notebook Viewer, and 5 Colab notebooks in `chapter-1.2/colabs/`.
- `shared/` — Shared design tokens, theme/Colab helpers, VS Code code highlighter, chapter nav, and notebook viewer.
- `docs/` — Source roadmap markdown (`ai-engineering-roadmap.md`) and 2026 AI job market report (`ai-job-market-report-2026.html`).

## Run locally

```powershell
python -m http.server 8000
```

Then open:

- `http://localhost:8000/roadmap-app/index.html#/chapter/ch-1-2`
- `http://localhost:8000/chapter-1.2/index.html`

## Push to GitHub (required for direct Colab opening)

Every **Notebook** button links directly to `https://colab.research.google.com/github/sivaskm/ai-engineering-roadmap/blob/main/chapter-1.2/colabs/...`. Make sure this `ai-engineering-roadmap/` folder is pushed to branch `main` of `https://github.com/sivaskm/ai-engineering-roadmap`:

```powershell
cd c:\Users\sksiv\Workspace\Learnings\ai-engineering-roadmap
git init
git add .
git commit -m "Add AI Engineering Roadmap app, Chapter 1.2 blogs, and Colab notebooks"
git branch -M main
git remote add origin https://github.com/sivaskm/ai-engineering-roadmap.git
git push -u origin main
```
