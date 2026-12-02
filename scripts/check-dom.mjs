// Запускает в Edge примеры JavaScript, которым нужен браузер, и сверяет вывод console.log:
//   node --experimental-websocket scripts/check-dom.mjs <черновик>
//
// Перед блоком ```js ставится блок ```html: он подставляется в body как заготовка.
// Вывод: строки без кавычек, остальное как JSON. Блоки с // skip пропускаются.
// Блоки без document, window, localStorage и т. п. проверяет check-js.mjs.
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const edge = process.env.BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const source = fs.readFileSync(process.argv[2], "utf8").replace(/\r\n/g, "\n");

// блоки в порядке появления; html перед js становится заготовкой
const cases = [];
let fixture = "";
let article = "";
const re = /^=== (.+?) \|.*$|```(\w+)\n([\s\S]*?)\n```/gm;
for (let m; (m = re.exec(source)); ) {
  if (m[1]) {
    article = m[1];
    fixture = "";
    continue;
  }
  const [, , lang, code] = m;
  if (lang === "html") fixture = code;
  if (!/^(js|javascript)$/.test(lang)) continue;
  if (/\/\/ skip/.test(code)) continue;
  if (!/\b(document|window|localStorage|sessionStorage|navigator|location|history|Worker|AudioContext|requestAnimationFrame|getComputedStyle|Image|DOMParser|CompressionStream|btoa|atob|crypto)\b/.test(code)) continue;
  const line = source.slice(0, m.index).split("\n").length;
  const expected = [];
  for (const l of code.split("\n")) {
    const hit = l.match(/console\.(?:log|warn|error)\(.*\);?\s*\/\/ (.*)$/);
    if (hit) expected.push(hit[1].trim());
  }
  cases.push({ article, line, code, fixture, expected });
}
if (!cases.length) {
  console.log("dom: no browser blocks");
  process.exit(0);
}

const server = http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<!doctype html><meta charset=utf-8><title>t</title><body></body>");
  })
  .listen(4611);

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "check-dom-"));
const browser = spawn(edge, ["--headless=new", "--disable-gpu", "--remote-debugging-port=9341", `--user-data-dir=${profile}`, "about:blank"]);
let target;
for (let i = 0; i < 100 && !target; i++) {
  await sleep(200);
  target = await fetch("http://127.0.0.1:9341/json").then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => null);
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const wait = new Map();
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) wait.get(m.id)(m);
};
const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true })).result.result;

await send("Page.enable");
let failed = 0;
for (const c of cases) {
  await send("Page.navigate", { url: "http://localhost:4611/" });
  await sleep(250);
  await evaluate(`document.body.innerHTML = ${JSON.stringify(c.fixture)};
    window.__out = [];
    const fmt = (a) => typeof a === "string" ? a : a === undefined ? "undefined" : JSON.stringify(a);
    const sink = (...args) => window.__out.push(args.map(fmt).join(" "));
    console.log = console.warn = console.error = sink;
    window.onerror = (m) => window.__out.push("ERROR: " + m);`);
  const run = await evaluate(`(() => { try { (function () { ${c.code}\n })(); return "ok"; } catch (e) { return "THROWN " + e.name + ": " + e.message; } })()`);
  await sleep(80);
  const actual = (await evaluate("window.__out")).value;
  const where = `${c.article} (line ${c.line})`;
  if (run.value !== "ok") {
    failed++;
    console.log(`FAIL ${where}: ${run.value}`);
  } else if (c.expected.length && JSON.stringify(c.expected) !== JSON.stringify(actual)) {
    failed++;
    console.log(`DIFF ${where}:\n  expected: ${JSON.stringify(c.expected)}\n  actual:   ${JSON.stringify(actual)}`);
  }
}
ws.close();
browser.kill();
server.close();
console.log(failed ? `${failed} problem(s)` : `dom OK (${cases.length} blocks run)`);
process.exit(failed ? 1 : 0);
