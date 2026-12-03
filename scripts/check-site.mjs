// Проверки собранного сайта (после `npm run build`):
//   node --experimental-websocket scripts/check-site.mjs [--links]
// Каждая страница на узком и широком экране в Edge: горизонтальное переполнение,
// повторяющиеся id, ошибки в консоли. С --links проверяет и внешние ссылки.
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

// --base /подпапка: сайт собран с BASE_PATH и лежит не в корне (как на GitHub Pages)
const baseArg = process.argv.indexOf("--base");
const base = baseArg > 0 ? process.argv[baseArg + 1] : "";
const edge = process.env.BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pages = fs
  .readdirSync("out", { withFileTypes: true })
  .filter((e) => e.isDirectory() && !e.name.startsWith("_") && e.name !== "404")
  .map((e) => `${base}/${e.name}/`);
pages.unshift(`${base}/`);

const server = http
  .createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]);
    if (base && !p.startsWith(base)) p = "/__outside__";
    else p = p.slice(base.length) || "/";
    if (p.endsWith("/")) p += "index.html";
    fs.readFile(path.join("out", p), (e, data) => {
      res.writeHead(e ? 404 : 200, { "Content-Type": types[path.extname(p)] || "application/octet-stream" });
      res.end(e ? "" : data);
    });
  })
  .listen(4610);

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "check-site-"));
const browser = spawn(edge, ["--headless=new", "--disable-gpu", "--remote-debugging-port=9340", `--user-data-dir=${profile}`, "about:blank"]);
let target;
for (let i = 0; i < 100 && !target; i++) {
  await sleep(200);
  target = await fetch("http://127.0.0.1:9340/json").then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => null);
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const wait = new Map();
const problems = [];
let current = "";
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) wait.get(m.id)(m);
  if (m.method === "Runtime.exceptionThrown") problems.push(`${current}: ${m.params.exceptionDetails.text}`);
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error")
    problems.push(`${current}: ${m.params.args.map((a) => a.value || a.description).join(" ")}`);
};
const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
await send("Runtime.enable");
await send("Page.enable");

const links = new Set();
for (const width of [320, 1200]) {
  await send("Emulation.setDeviceMetricsOverride", { width, height: 800, deviceScaleFactor: 1, mobile: width < 1024 });
  for (const page of pages) {
    current = `${page} @${width}`;
    await send("Page.navigate", { url: "http://localhost:4610" + page });
    await sleep(1200);
    const r = await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const c = document.querySelector('.content');
        const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
        return {
          articles: document.querySelectorAll('.article').length,
          overflow: c.scrollWidth - c.clientWidth,
          wideCode: [...document.querySelectorAll('.code-block')].filter(b => b.scrollWidth > b.clientWidth).map(b => b.closest('.article').id),
          duplicates: ids.filter((v, i) => ids.indexOf(v) !== i),
          links: [...document.querySelectorAll('.article__link')].map(a => a.href),
        };
      })()`,
    });
    const s = r.result.result.value;
    s.links.forEach((l) => links.add(l));
    if (s.overflow > 0) problems.push(`${current}: overflow ${s.overflow}px`);
    if (s.wideCode.length) problems.push(`${current}: wide code in ${s.wideCode}`);
    if (s.duplicates.length) problems.push(`${current}: duplicate ids ${s.duplicates}`);
    if (width === 1200 && s.articles) console.log(page, s.articles, "articles");
  }
}
ws.close();
browser.kill();
server.close();

if (process.argv.includes("--links")) {
  // системный curl использует хранилище сертификатов Windows
  const curl = process.platform === "win32" ? "C:/Windows/System32/curl.exe" : "curl";
  const status = (url) =>
    new Promise((resolve) => {
      const child = spawn(curl, ["-s", "-L", "-o", os.devNull, "-w", "%{http_code}", "--max-time", "45", "-A", "Mozilla/5.0 (link-check)", "-H", "Accept: text/html,*/*", url]);
      let out = "";
      child.stdout.on("data", (d) => (out += d));
      child.on("close", () => resolve(out || "no response"));
      child.on("error", () => resolve("no response"));
    });
  // сбои бывают временными (503, таймаут), поэтому до трёх попыток; проверяем параллельно
  const check = async (url) => {
    let result;
    for (let attempt = 0; attempt < 3 && result !== "200"; attempt++) {
      if (attempt) await sleep(3000);
      result = await status(url);
    }
    if (result !== "200") problems.push(`link ${result} ${url}`);
  };
  const queue = [...links];
  await Promise.all(Array.from({ length: 12 }, async () => { for (let url; (url = queue.pop()); ) await check(url); }));
  console.log(links.size, "links checked");
}

console.log(problems.length ? "PROBLEMS:\n" + problems.join("\n") : "OK");
process.exit(problems.length ? 1 : 0);
