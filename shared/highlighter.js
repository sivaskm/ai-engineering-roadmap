(function (global) {
  "use strict";

  var esc = global.RoadmapCore.escapeHtml;

  var SVG_COPY = '<svg class="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="8" height="9" rx="1.2"/><path d="M3 11V3.5A1.5 1.5 0 0 1 4.5 2H11"/></svg>';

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
    "object": 1, "Exception": 1, "ValueError": 1, "TimeoutError": 1, "RuntimeError": 1,
    "ValidationError": 1, "RequestValidationError": 1, "CancelledError": 1,
    "APIStatusError": 1, "APITimeoutError": 1, "RateLimitError": 1,
    "BaseModel": 1, "BaseSettings": 1, "SettingsConfigDict": 1, "SecretStr": 1,
    "Field": 1, "Literal": 1, "Annotated": 1, "Discriminator": 1, "TypedDict": 1,
    "Generic": 1, "TypeVar": 1, "Self": 1, "Protocol": 1, "Any": 1, "Optional": 1,
    "FastAPI": 1, "APIRouter": 1, "Depends": 1, "HTTPException": 1, "Request": 1, "Response": 1,
    "JSONResponse": 1, "StreamingResponse": 1, "TestClient": 1, "ASGITransport": 1, "AsyncClient": 1,
    "dataclass": 1, "asynccontextmanager": 1, "contextvars": 1, "TaskGroup": 1,
    "asyncio": 1, "anyio": 1, "httpx": 1, "respx": 1, "pytest": 1, "asyncpg": 1,
    "slowapi": 1, "Limiter": 1, "structlog": 1, "uvicorn": 1, "logging": 1,
    "jiter": 1, "json": 1, "os": 1, "sys": 1, "OpenAI": 1, "AsyncOpenAI": 1,
    "Anthropic": 1, "AsyncAnthropic": 1, "genai": 1, "types": 1, "Counter": 1, "re": 1,
    "hashlib": 1, "time": 1, "random": 1, "math": 1
  };

  /** Single-pass Python/JSON/Dockerfile tokenizer using VS Code Dark+ token classes. */
  function highlightCode(source) {
    var tokenRe = /(#[^\n]*)|((?:f|r|b|fr|rf)?"""[\s\S]*?"""|(?:f|r|b|fr|rf)?'''[\s\S]*?''')|((?:f|r|b|fr|rf)?"(?:\\.|[^"\\\n])*"|(?:f|r|b|fr|rf)?'(?:\\.|[^'\\\n])*')|(@[A-Za-z_][A-Za-z0-9_\.]*)|\b(\d+(?:_\d+)*(?:\.\d+)?)\b|\b([A-Za-z_][A-Za-z0-9_]*)\b/g;
    var out = "";
    var last = 0;
    var match;

    while ((match = tokenRe.exec(source)) !== null) {
      if (match.index > last) out += esc(source.slice(last, match.index));
      var cmt = match[1], tri = match[2], str = match[3], dec = match[4], num = match[5], word = match[6];
      var nextChar = source.charAt(tokenRe.lastIndex);
      var rest = source.slice(tokenRe.lastIndex);

      if (cmt) out += '<span class="tok-cmt">' + esc(cmt) + "</span>";
      else if (tri) out += '<span class="tok-str">' + esc(tri) + "</span>";
      else if (str) out += '<span class="' + (/^\s*:/.test(rest) ? "tok-key" : "tok-str") + '">' + esc(str) + "</span>";
      else if (dec) out += '<span class="tok-dec">' + esc(dec) + "</span>";
      else if (num) out += '<span class="tok-num">' + esc(num) + "</span>";
      else if (word) {
        if (CTRL_WORDS[word]) out += '<span class="tok-ctrl">' + esc(word) + "</span>";
        else if (KW_WORDS[word]) out += '<span class="tok-kw">' + esc(word) + "</span>";
        else if (TYPE_WORDS[word] || /^[A-Z][A-Za-z0-9_]+$/.test(word)) out += '<span class="tok-type">' + esc(word) + "</span>";
        else if (nextChar === "(") out += '<span class="tok-fn">' + esc(word) + "</span>";
        else if (/^=[^=]/.test(rest) && last > 0 && /[(,\n]\s*$/.test(source.slice(Math.max(0, match.index - 12), match.index))) {
          out += '<span class="tok-key">' + esc(word) + "</span>";
        } else {
          out += esc(word);
        }
      }
      last = tokenRe.lastIndex;
    }
    if (last < source.length) out += esc(source.slice(last));
    return out;
  }

  function enhanceCodeBlocks(rootNode) {
    (rootNode || document).querySelectorAll("pre > code").forEach(function (codeEl) {
      if (codeEl.dataset.highlighted) return;
      codeEl.dataset.highlighted = "1";
      var rawText = codeEl.textContent || "";
      codeEl.innerHTML = highlightCode(rawText);

      var pre = codeEl.parentElement;
      var label = pre.previousElementSibling;
      if (!label || !label.classList.contains("code-label")) return;

      var spans = label.querySelectorAll("span");
      var titleText = spans[0] ? spans[0].textContent : "Python";
      var tagText = spans[1] ? spans[1].textContent : "";
      label.innerHTML =
        '<span class="code-label-left"><span class="vscode-dots" aria-hidden="true"><span></span><span></span><span></span></span><span>' + esc(titleText) + "</span></span>" +
        '<span class="code-label-right">' + (tagText ? '<span class="code-tag">' + esc(tagText) + "</span>" : "") +
        '<button type="button" class="copy-btn has-tooltip" data-tooltip="Copy snippet to clipboard">' + SVG_COPY + "<span>Copy</span></button></span>";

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
    });
  }

  global.enhanceCodeBlocks = enhanceCodeBlocks;
}(window));
