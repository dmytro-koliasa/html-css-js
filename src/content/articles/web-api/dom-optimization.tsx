import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>DocumentFragment</strong> это <strong>лёгкий контейнер вне документа</strong>. В
          него собирают узлы, а затем вставляют <strong>одной операцией</strong>: при вставке
          фрагмент опустошается, остаётся только его содержимое.
        </Text>
        <Text>
          <strong>Приёмы:</strong> собирать изменения и применять разом;{" "}
          <strong>переключать класс</strong>, а не менять много стилей;{" "}
          <strong>читать геометрию до записи</strong>; <strong>делегирование событий</strong>;{" "}
          <strong>виртуализация длинных списков</strong> (рисовать только видимое);{" "}
          <strong>content-visibility: auto</strong>; один вызов insertAdjacentHTML вместо многих
          append; анимации через transform.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock>{`const list = document.createElement("ul");
const fragment = document.createDocumentFragment();

for (let i = 0; i < 3; i++) {
   const li = document.createElement("li");
   li.textContent = i;
   fragment.append(li);
}

console.log(fragment.children.length);               // 3
list.append(fragment);                               // одна вставка
console.log(fragment.children.length, list.children.length);   // 0 3`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiDomOptimization: ArticleData = {
  id: "dom-optimization",
  title: "Оптимизация работы с DOM",
  links: [
    readAbout(
      "DocumentFragment",
      "https://developer.mozilla.org/en-US/docs/Web/API/DocumentFragment",
    ),
  ],
  Body,
};
