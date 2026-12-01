// Генератор статей из текстового черновика:
//   node scripts/gen-articles.mjs <slug раздела> <файл черновика>
//
// Формат черновика:
//   === id-статьи | Заголовок в меню
//   @ тема ссылки | https://адрес
//   ## Название раздела статьи
//   Абзац с **жирным** текстом (один абзац = одна или несколько строк подряд)
//   ```css
//   код
//   ```
import fs from "node:fs";
import path from "node:path";

const [slug, draftPath] = process.argv.slice(2);
if (!slug || !draftPath) throw new Error("usage: gen-articles.mjs <slug> <draft>");

const dir = path.join("src/content/articles", slug);
const indexPath = "src/content/articles/index.ts";
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());

const escapeText = (s) =>
  s.replace(/[&<>{}]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "{": "&#123;", "}": "&#125;" })[c]);
const richText = (s) =>
  s
    .split("**")
    .map((part, i) => (i % 2 ? `<strong>${escapeText(part)}</strong>` : escapeText(part)))
    .join("");

function parse(source) {
  const articles = [];
  let article, section, paragraph = [], code;

  const flush = () => {
    if (paragraph.length) section.blocks.push({ text: paragraph.join(" ") });
    paragraph = [];
  };

  for (const line of source.replace(/\r\n/g, "\n").split("\n")) {
    if (code) {
      if (line.trim() === "```") {
        section.blocks.push({ code: code.lines.join("\n"), lang: code.lang });
        code = null;
      } else code.lines.push(line);
    } else if (line.startsWith("=== ")) {
      if (article) flush();
      const [id, title] = line.slice(4).split(" | ").map((s) => s.trim());
      if (!title) throw new Error("no title: " + line);
      article = { id, title, links: [], sections: [] };
      articles.push(article);
      section = null;
    } else if (line.startsWith("@ ")) {
      const [topic, href] = line.slice(2).split(" | ").map((s) => s.trim());
      article.links.push({ topic, href });
    } else if (line.startsWith("## ")) {
      if (section) flush();
      section = { title: line.slice(3).trim(), blocks: [] };
      article.sections.push(section);
    } else if (line.startsWith("```")) {
      flush();
      code = { lang: line.slice(3).trim() || "js", lines: [] };
    } else if (!line.trim()) {
      if (section) flush();
    } else {
      if (!section) throw new Error(`text outside section in ${article?.id}: ${line}`);
      paragraph.push(line.trim());
    }
  }
  if (code) throw new Error("unclosed code block in " + article.id);
  flush();
  return articles;
}

function render({ id, title, links, sections }, name) {
  if (!links.length || !sections.length) throw new Error("empty article: " + id);
  let usesCode = false;
  const body = sections.map((s) => {
    const blocks = s.blocks.map((b) => {
      if (b.text !== undefined) {
        if ((b.text.split("**").length - 1) % 2) throw new Error("unpaired ** in " + id);
        return `<Text>${richText(b.text)}</Text>`;
      }
      usesCode = true;
      const code = b.code.replace(/[\\`]|\$\{/g, "\\$&");
      return `<CodeBlock${b.lang === "js" ? "" : ` lang="${b.lang}"`}>{\`${code}\`}</CodeBlock>`;
    });
    const attr = s.title === "Основная информация" ? "" : ` title=${JSON.stringify(s.title)}`;
    return `<Subsection${attr}>\n${blocks.join("\n")}\n</Subsection>`;
  });

  return `${usesCode ? 'import CodeBlock from "@/components/CodeBlock";\n' : ""}import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
${body.join("\n")}
    </>
  );
}

export const ${name}: ArticleData = {
  id: ${JSON.stringify(id)},
  title: ${JSON.stringify(title)},
  links: [
${links.map((l) => `    readAbout(${JSON.stringify(l.topic)}, ${JSON.stringify(l.href)}),`).join("\n")}
  ],
  Body,
};
`;
}

const articles = parse(fs.readFileSync(draftPath, "utf8"));
fs.mkdirSync(dir, { recursive: true });
let index = fs.readFileSync(indexPath, "utf8").replace(/\r\n/g, "\n");

for (const article of articles) {
  const name = camel(`${slug}-${article.id}`);
  const file = path.join(dir, article.id + ".tsx");
  if (fs.existsSync(file)) throw new Error("already exists: " + file);
  fs.writeFileSync(file, render(article, name));

  index = index.replace(
    'import type { Category } from "../types";',
    (m) => `import { ${name} } from "./${slug}/${article.id}";\n${m}`,
  );
  // дописываем в конец списка статей нужного раздела
  const start = index.indexOf(`slug: "${slug}"`);
  if (start < 0) throw new Error("no category " + slug);
  const open = index.indexOf("articles: [", start) + "articles: [".length;
  const close = index.indexOf("]", open);
  const list = index.slice(open, close).split(",").map((s) => s.trim()).filter(Boolean);
  list.push(name);
  index = index.slice(0, open) + list.join(", ") + index.slice(close);
}

fs.writeFileSync(indexPath, index);
console.log(`${slug}: +${articles.length} (${articles.map((a) => a.id).join(", ")})`);
