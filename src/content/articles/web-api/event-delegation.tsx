import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Делегирование:</strong> вместо обработчика на каждом элементе ставят{" "}
          <strong>один обработчик на общего предка</strong>, а нужный элемент определяют по{" "}
          <strong>event.target</strong>. Это работает благодаря <strong>всплытию</strong>.
        </Text>
        <Text>
          <strong>Плюсы:</strong> меньше обработчиков и памяти;{" "}
          <strong>элементы, добавленные позже, работают сразу</strong>, без повторной привязки.
        </Text>
        <Text>
          <strong>Минусы:</strong> не для событий, которые не всплывают; нужно отфильтровать цель;
          stopPropagation внутри ломает схему.
        </Text>
        <Text>
          <strong>Привязать к элементам, которых ещё нет:</strong> делегирование и есть основной
          способ.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<ul id="list">
   <li data-id="1">Один</li>
   <li data-id="2">Два</li>
</ul>`}</CodeBlock>
        <CodeBlock>{`const list = document.getElementById("list");
const clicked = [];

list.addEventListener("click", (event) => {
   const item = event.target.closest("li");
   if (!item || !list.contains(item)) return;
   clicked.push(item.dataset.id);
});

list.firstElementChild.click();

const added = document.createElement("li");   // появился позже
added.dataset.id = "3";
list.append(added);
added.click();

console.log(clicked);                          // ["1","3"]`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiEventDelegation: ArticleData = {
  id: "event-delegation",
  title: "Делегирование событий",
  links: [
    readAbout(
      "делегирование событий",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling#event_delegation",
    ),
  ],
  Body,
};
