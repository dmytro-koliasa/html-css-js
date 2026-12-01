import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>getElementById</strong>, <strong>querySelector</strong> (первый) и{" "}
          <strong>querySelectorAll</strong> (все, <strong>статический</strong> NodeList),{" "}
          <strong>getElementsByClassName</strong> и <strong>getElementsByTagName</strong> (
          <strong>живые</strong> коллекции), <strong>closest</strong> и <strong>matches</strong>{" "}
          относительно элемента.
        </Text>
        <Text>
          <strong>Если элемента нет:</strong> getElementById и querySelector возвращают{" "}
          <strong>null</strong> (не undefined), а методы для списков возвращают{" "}
          <strong>пустую коллекцию</strong>.
        </Text>
        <Text>
          <strong>Комментарии</strong> выбрать селектором нельзя: нужен <strong>TreeWalker</strong>{" "}
          с <strong>NodeFilter.SHOW_COMMENT</strong> или обход childNodes с проверкой nodeType
          равного 8.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div id="root"><!--note--><p class="a">x</p></div>`}</CodeBlock>
        <CodeBlock>{`console.log(document.getElementById("nope"));           // null
console.log(document.querySelector(".nope"));           // null
console.log(document.querySelectorAll(".nope").length); // 0

const walker = document.createTreeWalker(
   document.getElementById("root"),
   NodeFilter.SHOW_COMMENT,
);
console.log(walker.nextNode().nodeValue);               // note`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiSelectNodes: ArticleData = {
  id: "select-nodes",
  title: "Выбор узлов документа",
  links: [
    readAbout(
      "выбор элементов",
      "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Locating_DOM_elements_using_selectors",
    ),
  ],
  Body,
};
