import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Узел (node)</strong> любая часть дерева. Виды: <strong>элемент</strong> (nodeType
          1), <strong>текст</strong> (3), <strong>комментарий</strong> (8),{" "}
          <strong>документ</strong> (9), <strong>фрагмент</strong> (11).
        </Text>
        <Text>
          <strong>Корень:</strong> <strong>document</strong> это корень всего дерева, а{" "}
          <strong>document.documentElement</strong> (тег html) корневой элемент.
        </Text>
        <Text>
          <strong>Родитель (parent)</strong> узел сверху, <strong>потомки (children)</strong> снизу.{" "}
          <strong>Соседи (siblings)</strong> с общим родителем. <strong>Предки (ancestors)</strong>{" "}
          и <strong>потомки (descendants)</strong> на любой глубине. <strong>Лист (leaf)</strong>{" "}
          узел без детей. <strong>Поддерево</strong> узел вместе со всем, что в нём.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<p id="p">text</p>`}</CodeBlock>
        <CodeBlock>{`const p = document.getElementById("p");

console.log(document.documentElement.nodeName);      // HTML
console.log(document.nodeType, p.nodeType);          // 9 1
console.log(p.firstChild.nodeType);                  // 3
console.log(p.parentNode === document.body);         // true`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiDomTerms: ArticleData = {
  id: "dom-terms",
  title: "Основные термины DOM",
  links: [readAbout("Node", "https://developer.mozilla.org/en-US/docs/Web/API/Node")],
  Body,
};
