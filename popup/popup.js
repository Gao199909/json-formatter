const $ = (id) => document.getElementById(id);
const input = $("input");
const output = $("output").querySelector("code");

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Token-classify a pretty-printed JSON string for syntax highlighting.
function highlight(json) {
  return escapeHtml(json).replace(
    /("(\\.|[^"\\])*"(\s*:)?|\b(true|false)\b|\bnull\b|-?\d+(\.\d+)?([eE][+-]?\d+)?|[{}\[\],])/g,
    (m) => {
      let cls = "tok-num";
      if (/^"/.test(m)) cls = /:\s*$/.test(m) ? "tok-key" : "tok-str";
      else if (/true|false/.test(m)) cls = "tok-bool";
      else if (/null/.test(m)) cls = "tok-null";
      else if (/[{}\[\],]/.test(m)) cls = "tok-punc";
      return `<span class="${cls}">${m}</span>`;
    }
  );
}

function setStatus(text, ok) {
  const el = $("status");
  el.textContent = text;
  el.className = "status " + (ok ? "ok" : "err");
}

// Find line/column of a JSON.parse error for a friendlier message.
function locateError(text, err) {
  const m = /position (\d+)/.exec(err.message);
  if (!m) return err.message;
  const pos = +m[1];
  const before = text.slice(0, pos);
  const line = before.split("\n").length;
  const col = pos - before.lastIndexOf("\n");
  return `${err.message.split(" in JSON")[0]} (line ${line}, col ${col})`;
}

function process(pretty) {
  const text = input.value.trim();
  if (!text) {
    setStatus("Empty input", false);
    return;
  }
  try {
    const obj = JSON.parse(text);
    const out = pretty ? JSON.stringify(obj, null, 2) : JSON.stringify(obj);
    output.innerHTML = highlight(out);
    const keys = (out.match(/"[^"]*"\s*:/g) || []).length;
    setStatus("Valid JSON", true);
    $("stats").textContent = `${out.length} chars · ${keys} keys`;
    chrome.storage?.local.set({ lastInput: text });
  } catch (err) {
    output.textContent = "";
    setStatus("✗ " + locateError(text, err), false);
    $("stats").textContent = "";
  }
}

$("format").addEventListener("click", () => process(true));
$("minify").addEventListener("click", () => process(false));
$("clear").addEventListener("click", () => {
  input.value = "";
  output.textContent = "Formatted output appears here.";
  setStatus("Ready", true);
  $("stats").textContent = "";
});

// Restore last session.
chrome.storage?.local.get("lastInput", ({ lastInput }) => {
  if (lastInput) {
    input.value = lastInput;
    process(true);
  }
});
