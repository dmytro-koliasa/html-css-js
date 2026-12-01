// Компилирует примеры SCSS из черновика, чтобы убедиться, что они верные:
//   node scripts/check-scss.mjs <черновик>
// Если после блока ```scss идёт блок ```css, то результат компиляции должен с ним совпасть.
import fs from "node:fs";
import * as sass from "sass";

const blocks = [];
const re = /```(\w+)\n([\s\S]*?)\n```/g;
const source = fs.readFileSync(process.argv[2], "utf8").replace(/\r\n/g, "\n");
for (let m; (m = re.exec(source)); ) blocks.push({ lang: m[1], code: m[2], at: m.index, end: m.index + m[0].length });

// подключаемые файлы в примерах вымышленные: подставляем заглушку
const stubImporter = {
  canonicalize: (url) => new URL("stub:" + url),
  load: () => ({ contents: "$primary: #2c87ce !default;", syntax: "scss" }),
};

const norm = (css) => css.replace(/\s+/g, " ").replace(/\s*([{};:,])\s*/g, "$1").replace(/;}/g, "}").trim();
let failed = 0;
blocks.forEach((b, i) => {
  if (b.lang !== "scss") return;
  const line = source.slice(0, b.at).split("\n").length;
  let css;
  try {
    css = sass.compileString(b.code, { logger: sass.Logger.silent, importers: [stubImporter] }).css;
  } catch (e) {
    failed++;
    console.log(`FAIL scss at line ${line}: ${e.message.split("\n")[0]}`);
    return;
  }
  const next = blocks[i + 1];
  if (next && next.lang === "css" && source.slice(b.end, next.at).trim() === "") {
    if (norm(css) !== norm(next.code)) {
      failed++;
      console.log(`DIFF at line ${line}:\n--- compiled:\n${css}\n--- article:\n${next.code}`);
    }
  }
});
console.log(failed ? `${failed} problem(s)` : "scss OK");
process.exit(failed ? 1 : 0);
