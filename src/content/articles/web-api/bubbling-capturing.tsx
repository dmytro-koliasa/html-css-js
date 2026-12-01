import CodeBlock from "@/components/CodeBlock";
import Subsection, { Text } from "@/components/Subsection";
import { readAbout } from "@/content/readAbout";
import type { ArticleData } from "@/content/types";

function Body() {
  return (
    <>
      <Subsection>
        <Text>
          <strong>Погружение (capturing):</strong> событие идёт{" "}
          <strong>от корня документа вниз</strong> к целевому элементу.
        </Text>
        <Text>
          <strong>Всплытие (bubbling):</strong> затем идёт <strong>от цели вверх</strong> к корню,
          вызывая обработчики предков.
        </Text>
        <Text>
          <strong>По умолчанию</strong> обработчик срабатывает при <strong>всплытии</strong>. Чтобы
          перехватить событие на погружении, передают <strong>true</strong> или{" "}
          <strong>&#123; capture: true &#125;</strong> третьим аргументом.
        </Text>
      </Subsection>
      <Subsection title="Примеры:">
        <CodeBlock lang="html">{`<div id="outer"><div id="inner"><button id="btn">OK</button></div></div>`}</CodeBlock>
        <CodeBlock>{`const order = [];

for (const id of ["outer", "inner", "btn"]) {
   const el = document.getElementById(id);
   el.addEventListener("click", () => order.push(id + " capture"), true);
   el.addEventListener("click", () => order.push(id + " bubble"));
}

document.getElementById("btn").click();
console.log(order.join(", "));    // outer capture, inner capture, btn capture, btn bubble, inner bubble, outer bubble`}</CodeBlock>
      </Subsection>
    </>
  );
}

export const webApiBubblingCapturing: ArticleData = {
  id: "bubbling-capturing",
  title: "Всплытие и погружение",
  links: [
    readAbout(
      "всплытие и захват",
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling",
    ),
  ],
  Body,
};
