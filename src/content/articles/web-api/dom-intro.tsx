import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>DOM (Document Object Model)</strong> это{" "}
          <strong>представление документа в виде дерева объектов</strong> и программный интерфейс к
          нему. Браузер разбирает HTML и строит дерево, а JavaScript читает его и меняет, а страница
          обновляется.
        </Text>
        <Text>
          <strong>Без DOM</strong> работать с документом пришлось бы <strong>как с текстом</strong>:
          искать и править разметку строками и регулярными выражениями (хрупко и опасно),
          пересоздавать страницу целиком на сервере и перезагружать, использовать потоковые
          разборщики вроде <strong>SAX</strong> (без дерева, только события).
        </Text>
        <Text>
          DOM даёт <strong>единый стандартный способ</strong>: выбрать элемент, изменить,
          подписаться на события.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const doc = new DOMParser().parseFromString("<ul><li>1</li><li>2</li></ul>", "text/html");
console.log(doc.querySelectorAll("li").length);      // 2

// то же без DOM: строка и регулярное выражение, ломается на вложенной разметке
console.log("<ul><li>1</li><li>2</li></ul>".match(/<li>/g).length);   // 2`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiDomIntro: ArticleData = {
  id: "dom-intro",
  title: "Что такое DOM",
  links: [
    readAbout(
      "DOM",
      "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction",
    ),
  ],
  Body,
};
