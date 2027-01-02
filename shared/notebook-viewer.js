(function (global) {
  "use strict";

  /** Render an interactive .ipynb preview and Google Colab launcher for any chapter. */
  function initNotebookViewer(cfg) {
    var Core = global.RoadmapCore;
    var esc = Core.escapeHtml;
    var GH_KEY = cfg.ghStorageKey || (cfg.chapterDir + "-github-prefix");
    var chapterPrefix = cfg.chapterDir + "/";
    var defaultNb = cfg.defaultNb;
    var nbBlogMap = cfg.nbBlogMap || {};

    var params = new URLSearchParams(window.location.search);
    var nbPath = params.get("nb") || defaultNb;
    if (!/^colabs\/[A-Za-z0-9_.-]+\.ipynb$/.test(nbPath)) {
      nbPath = defaultNb;
    }

    var titleEl = document.getElementById("nb-title");
    var cellsEl = document.getElementById("nb-cells");
    var dlBtn = document.getElementById("download-nb-btn");
    var launchBtn = document.getElementById("launch-colab-btn");
    var blogBtn = document.getElementById("back-blog-btn");
    var ghInput = document.getElementById("gh-repo-input");
    var saveGhBtn = document.getElementById("save-gh-btn");
    var clearGhBtn = document.getElementById("clear-gh-btn");
    var ghStatus = document.getElementById("gh-status-msg");

    dlBtn.href = nbPath;
    dlBtn.setAttribute("download", nbPath.split("/").pop());
    var blogTarget = params.get("blog") || nbBlogMap[nbPath];
    if (blogTarget && /^[0-9]{2}-[a-z0-9-]+\.html$/.test(blogTarget)) {
      blogBtn.href = blogTarget;
      blogBtn.style.display = "inline-flex";
    }

    function getSavedGh() {
      try {
        var v = (localStorage.getItem(GH_KEY) || "").trim().replace(/^\/+|\/+$/g, "");
        return v || Core.GITHUB_PREFIX;
      } catch (err) {
        return Core.GITHUB_PREFIX;
      }
    }

    function updateGhUI() {
      var gh = getSavedGh();
      ghInput.value = gh;
      if (gh) {
        var colabUrl = Core.colabUrlFor(chapterPrefix + nbPath, gh);
        ghStatus.innerHTML = 'Direct 1-click Colab URL active: <a href="' + colabUrl + '" target="_blank" rel="noopener">' + colabUrl + "</a>";
      } else {
        ghStatus.textContent = "Local mode active: clicking Open in Google Colab downloads the .ipynb and opens colab.research.google.com.";
      }
    }

    saveGhBtn.addEventListener("click", function () {
      var val = ghInput.value.trim().replace(/^https?:\/\/github\.com\//i, "").replace(/^\/+|\/+$/g, "");
      if (val && val.split("/").length === 2) val += "/blob/main";
      try { localStorage.setItem(GH_KEY, val); } catch (err) {}
      updateGhUI();
    });

    clearGhBtn.addEventListener("click", function () {
      try { localStorage.removeItem(GH_KEY); } catch (err) {}
      updateGhUI();
    });

    launchBtn.addEventListener("click", function () {
      var gh = getSavedGh();
      if (gh) {
        window.open(Core.colabUrlFor(chapterPrefix + nbPath, gh), "_blank", "noopener");
        return;
      }
      var a = document.createElement("a");
      a.href = nbPath;
      a.download = nbPath.split("/").pop();
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.open("https://colab.research.google.com/", "_blank", "noopener");
    });

    updateGhUI();

    function inlineMd(text) {
      return esc(text)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>");
    }

    function renderMarkdown(md) {
      var lines = md.split(/\r?\n/);
      var html = "";
      var inList = false;
      lines.forEach(function (line) {
        var t = line.trim();
        if (/^[-*]\s+/.test(t)) {
          if (!inList) { html += "<ul>"; inList = true; }
          html += "<li>" + inlineMd(t.replace(/^[-*]\s+/, "")) + "</li>";
          return;
        }
        if (inList) { html += "</ul>"; inList = false; }
        if (!t || t.startsWith("# ")) return;
        if (t.startsWith("### ")) html += "<h3>" + inlineMd(t.slice(4)) + "</h3>";
        else if (t.startsWith("## ")) html += "<h2>" + inlineMd(t.slice(3)) + "</h2>";
        else html += "<p>" + inlineMd(t) + "</p>";
      });
      if (inList) html += "</ul>";
      return html;
    }

    fetch(nbPath)
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(function (nb) {
        var cells = nb.cells || [];
        var firstMd = cells.find(function (c) { return c.cell_type === "markdown"; });
        if (firstMd) {
          var src = Array.isArray(firstMd.source) ? firstMd.source.join("") : String(firstMd.source || "");
          var h1 = src.match(/^#\s+(.+)$/m);
          titleEl.textContent = h1 ? h1[1] : nbPath.split("/").pop();
        } else {
          titleEl.textContent = nbPath.split("/").pop();
        }
        document.title = titleEl.textContent + " | Notebook Viewer";

        var codeIdx = 0;
        var tocItems = [];
        var html = "";
        cells.forEach(function (cell, idx) {
          var source = Array.isArray(cell.source) ? cell.source.join("") : String(cell.source || "");
          if (cell.cell_type === "markdown") {
            var h2m = source.match(/^##\s+(.+)$/m);
            var anchorAttr = "";
            if (h2m) {
              var secId = "cell-sec-" + idx;
              anchorAttr = ' id="' + secId + '"';
              tocItems.push({ id: secId, label: h2m[1] });
            }
            var rendered = renderMarkdown(source);
            if (rendered.trim()) {
              html += '<section class="nb-md-cell"' + anchorAttr + ">" + rendered + "</section>";
            }
          } else if (cell.cell_type === "code") {
            codeIdx += 1;
            html += '<div class="nb-code-cell">' +
              '<div class="code-label"><span>Python · In [' + codeIdx + ']</span><span>Runnable cell</span></div>' +
              "<pre><code>" + esc(source) + "</code></pre>" +
              "</div>";
          }
        });
        cellsEl.innerHTML = html;
        if (global.enhanceCodeBlocks) global.enhanceCodeBlocks(cellsEl);
        if (global.buildNotebookRail) global.buildNotebookRail(tocItems);
      })
      .catch(function (err) {
        titleEl.textContent = "Could not load notebook preview";
        cellsEl.innerHTML = '<div class="callout warn">Unable to fetch <code>' + esc(nbPath) + "</code> (" + esc(err.message) + "). Make sure you are serving from the repository root, or use the Download button above.</div>";
      });
  }

  global.RoadmapNotebookViewer = { init: initNotebookViewer };
}(window));
