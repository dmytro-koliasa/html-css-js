// Проверка меню-аккордеона в Edge (после `npm run build`):
//   node --experimental-websocket scripts/check-accordion.mjs
// При открытии раздела его заголовок должен встать к верхней границе видимой области меню,
// а при загрузке страницы меню само прокручиваться не должно.
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const edge = process.env.BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
// CHECK_URL=https://... проверяет опубликованный сайт вместо локальной сборки
const START_URL = process.env.CHECK_URL || "http://localhost:4612/";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const server = http
  .createServer((req, res) => {
    let p = decodeURIComponent(req.url.split("?")[0]);
    if (p.endsWith("/")) p += "index.html";
    fs.readFile(path.join("out", p), (e, data) => {
      res.writeHead(e ? 404 : 200, { "Content-Type": types[path.extname(p)] || "application/octet-stream" });
      res.end(e ? "" : data);
    });
  })
  .listen(4612);

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "check-accordion-"));
const browser = spawn(edge, ["--headless=new", "--disable-gpu", "--remote-debugging-port=9342", `--user-data-dir=${profile}`, "about:blank"]);
let target;
for (let i = 0; i < 100 && !target; i++) {
  await sleep(200);
  target = await fetch("http://127.0.0.1:9342/json").then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => null);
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
const js = async (expression) => {
  const { result } = await send("Runtime.evaluate", { expression, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
};
await send("Page.enable");

// положение заголовка раздела относительно верха прокручиваемого меню
const offsetOf = (title) =>
  `(() => { const s = document.querySelector('.sidebar'); const t = [...document.querySelectorAll('.accordion__title')].find(e => e.textContent === ${JSON.stringify(title)}); return Math.round(t.getBoundingClientRect().top - s.getBoundingClientRect().top) + 0; })()`;
const click = (title) =>
  js(`[...document.querySelectorAll('.accordion__title')].find(e => e.textContent === ${JSON.stringify(title)}).click()`);

const problems = [];
for (const [name, width, height, mobile] of [["десктоп", 1200, 800, false], ["телефон", 390, 700, true]]) {
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
  await send("Page.navigate", { url: "about:blank" });
  await send("Page.navigate", { url: START_URL });
  await sleep(1800);
  if (mobile) await js("document.querySelector('.menu-toggle').click()");
  await sleep(500);

  const initial = await js("document.querySelector('.sidebar').scrollTop");
  if (initial !== 0) problems.push(`${name}: меню прокручено при загрузке (${initial})`);

  // HTML открыт; листаем так, чтобы заголовок CSS оказался в середине меню
  await js(`(() => { const s = document.querySelector('.sidebar'); s.style.scrollBehavior = 'auto'; s.scrollTop += ${await js(offsetOf("CSS"))} - ${Math.round(height / 2)}; })()`);
  const before = await js(offsetOf("CSS"));

  await click("CSS");
  await sleep(900);
  const after = await js(offsetOf("CSS"));
  console.log(`${name}: заголовок CSS был на ${before}px от верха меню, стал на ${after}px`);
  if (typeof after !== "number" || Math.abs(after) > 2) problems.push(`${name}: заголовок CSS не у верха меню (${after}px)`);

  // второй раздел: открываем JavaScript Basics из прокрученного положения
  await click("JavaScript Basics");
  await sleep(900);
  const second = await js(offsetOf("JavaScript Basics"));
  console.log(`${name}: заголовок JavaScript Basics на ${second}px`);
  if (typeof second !== "number" || Math.abs(second) > 2) problems.push(`${name}: JavaScript Basics не у верха меню (${second}px)`);

  // закрытие раздела не должно прокручивать меню к нему
  const scrollBeforeClose = await js("document.querySelector('.sidebar').scrollTop");
  await click("JavaScript Basics");
  await sleep(900);
  const scrollAfterClose = await js("document.querySelector('.sidebar').scrollTop");
  console.log(`${name}: прокрутка при закрытии ${scrollBeforeClose} → ${scrollAfterClose}`);
  const headerAfterClose = await js(offsetOf("JavaScript Basics"));
  if (scrollAfterClose > scrollBeforeClose) problems.push(`${name}: при закрытии меню прокрутилось вниз`);
  void headerAfterClose;
}

ws.close();
browser.kill();
server.close();
console.log(problems.length ? "PROBLEMS:\n" + problems.join("\n") : "OK");
process.exit(problems.length ? 1 : 0);
