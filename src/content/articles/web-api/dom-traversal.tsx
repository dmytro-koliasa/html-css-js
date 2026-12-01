import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Обход (traversal)</strong> это перемещение по дереву от узла к его родителям,
          детям и соседям. Нужен, когда по одному найденному элементу надо добраться до связанных:
          ближайший контейнер, соседний пункт меню, все вложенные.
        </Text>
        <Text>
          <strong>Вверх:</strong> parentNode, parentElement, <strong>closest(селектор)</strong>.{" "}
          <strong>Вниз:</strong> childNodes (все узлы), <strong>children</strong> (только элементы),
          firstElementChild, lastElementChild. <strong>Вбок:</strong> nextElementSibling,
          previousElementSibling.
        </Text>
        <Text>
          <strong>Различие:</strong> варианты без Element (<strong>firstChild</strong>,{" "}
          <strong>nextSibling</strong>) возвращают и <strong>текстовые узлы</strong>, например
          пробелы между тегами.
        </Text>
        <Text>
          <strong>Полный обход:</strong> рекурсия, <strong>TreeWalker</strong>,{" "}
          <strong>NodeIterator</strong>.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<ul id="menu"><li>A</li> <li id="b">B</li><li>C</li></ul>`}</CodeBlock>
        <CodeBlock>{`const b = document.getElementById("b");

console.log(b.previousSibling.nodeType);              // 3
console.log(b.previousElementSibling.textContent);    // A
console.log(b.nextElementSibling.textContent);        // C
console.log(b.parentElement.id);                      // menu
console.log(b.closest("ul").children.length);         // 3
console.log(b.parentNode.childNodes.length);          // 4`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiDomTraversal: ArticleData = {
  id: "dom-traversal",
  title: "Обход DOM",
  links: [
    readAbout(
      "обход",
      "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Traversing_an_HTML_table_with_JavaScript_and_DOM_Interfaces",
    ),
  ],
  Body,
};
