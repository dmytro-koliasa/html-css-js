import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          Парсер <strong>сам создаёт элементы html, head и body</strong>, а в таблице ещё{" "}
          <strong>tbody</strong> и <strong>colgroup</strong>, когда встречает строку или col без
          них.
        </Text>
        <Text>
          <strong>Открывающий и закрывающий теги</strong> можно опустить у html, head, body, tbody и
          colgroup.
        </Text>
        <Text>
          <strong>Только закрывающий</strong> можно опустить у li, dt, dd, p, tr, td, th, thead,
          tfoot, option, optgroup, caption, rt, rp.
        </Text>
        <Text>
          Пропуск разрешён <strong>только при определённых условиях</strong>: например, p
          закрывается сам, если дальше идёт div, ul, table или другой p.
        </Text>
        <Text>
          <strong>Примечание:</strong> открывающий тег с атрибутами опускать нельзя, например{" "}
          <strong>{'<html lang="ru">'}</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <Text>Это валидный документ:</Text>
        <CodeBlock lang="html">{`<!DOCTYPE html>
<title>Пример</title>
<p>Первый абзац
<p>Второй абзац
<ul>
   <li>Один
   <li>Два
</ul>
<table>
   <tr><td>Ячейка
</table>`}</CodeBlock>
        <Text>Такую структуру построит браузер (упрощённо, без учёта пробелов):</Text>
        <CodeBlock lang="html">{`<html>
<head>
   <title>Пример</title>
</head>
<body>
   <p>Первый абзац</p>
   <p>Второй абзац</p>
   <ul>
      <li>Один</li>
      <li>Два</li>
   </ul>
   <table>
      <tbody>
         <tr><td>Ячейка</td></tr>
      </tbody>
   </table>
</body>
</html>`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const optionalTags: ArticleData = {
  id: "optional-tags",
  title: "Необязательные теги",
  links: [
    readAbout("теги", "https://developer.mozilla.org/ru/docs/Glossary/Tag"),
    readAbout("необязательные теги", "https://html.spec.whatwg.org/multipage/syntax.html"),
  ],
  Body,
};
