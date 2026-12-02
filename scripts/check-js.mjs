// Запускает примеры JavaScript из черновика и сверяет вывод console.log с комментариями:
//   node scripts/check-js.mjs <черновик>
//
// console.log(x);  // ожидаемый вывод
//
// Строки выводятся без кавычек, остальное как в util.inspect в одну строку.
// Пропускаются блоки с document, window, fetch, require, а также с комментарием // skip.
import fs from "node:fs";
import vm from "node:vm";
import util from "node:util";

const source = fs.readFileSync(process.argv[2], "utf8").replace(/\r\n/g, "\n");
const re = /```(js|javascript)\n([\s\S]*?)\n```/g;
const show = (args) =>
  args.map((a) => (typeof a === "string" ? a : util.inspect(a, { breakLength: Infinity, compact: true, depth: 6 }))).join(" ");

let failed = 0;
let checked = 0;
for (let m; (m = re.exec(source)); ) {
  const code = m[2];
  const line = source.slice(0, m.index).split("\n").length;
  // конфиги и модули проверяет только их сборка: import, export, module.exports
  if (/^\s*(import|export)\b|module\.exports|\bexports\./m.test(code)) continue;
  if (/\b(document|window|fetch|require|XMLHttpRequest|localStorage|sessionStorage|navigator|Image|DOMParser|CompressionStream|btoa|atob|crypto|Worker|AudioContext)\b|\/\/ skip/.test(code)) continue;

  const expected = [];
  for (const l of code.split("\n")) {
    const hit = l.match(/console\.(?:log|warn|error)\(.*\);?\s*\/\/ (.*)$/);
    if (hit) expected.push(hit[1].trim());
  }
  const actual = [];
  const sink = (...args) => actual.push(show(args));
  const sandbox = { console: { log: sink, warn: sink, error: sink, info: sink }, structuredClone, setTimeout, queueMicrotask, URL, URLSearchParams, TextEncoder, TextDecoder };
  try {
    vm.runInNewContext(code, sandbox, { timeout: 2000 });
    await new Promise((resolve) => setTimeout(resolve, 20)); // дать выполниться промисам и таймерам
  } catch (e) {
    failed++;
    console.log(`FAIL js at line ${line}: ${e.name}: ${e.message}`);
    continue;
  }
  checked++;
  if (expected.length && JSON.stringify(expected) !== JSON.stringify(actual)) {
    failed++;
    console.log(`DIFF js at line ${line}:\n  expected: ${JSON.stringify(expected)}\n  actual:   ${JSON.stringify(actual)}`);
  }
}
console.log(failed ? `${failed} problem(s)` : `js OK (${checked} blocks run)`);
process.exit(failed ? 1 : 0);
